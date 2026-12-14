import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

import {
  dayDate,
  daysUntil,
  isValidDateKey,
  startDateFor,
  type DateKey,
} from '@/lib/dates';

const STORAGE_KEY = '@consagracao-sao-jose/plano-v1';

export type Plan = {
  version: 1;
  consecrationDate: DateKey;
  startDate: DateKey;
  completedDays: number[];
  createdAt: string;
  consecratedAt: string | null;
};

type StoredPlan = Partial<Plan>;

type PlanContextValue = {
  plan: Plan | null;
  hydrated: boolean;
  createPlan: (consecrationDate: DateKey) => void;
  completeDay: (day: number) => void;
  uncompleteDay: (day: number) => void;
  markConsecrated: () => void;
  resetPlan: () => void;
};

const PlanContext = createContext<PlanContextValue | null>(null);

function normalizePlan(value: StoredPlan | null): Plan | null {
  if (!value) return null;
  const consecrationDate = value.consecrationDate;
  if (!isValidDateKey(consecrationDate)) return null;
  const completedDays = Array.from(
    new Set(
      (Array.isArray(value.completedDays) ? value.completedDays : [])
        .map(Number)
        .filter((day) => Number.isInteger(day) && day >= 1 && day <= 33),
    ),
  ).sort((a, b) => a - b);

  return {
    version: 1,
    consecrationDate,
    startDate: startDateFor(consecrationDate),
    completedDays,
    createdAt: value.createdAt ?? new Date().toISOString(),
    consecratedAt:
      completedDays.includes(33) && typeof value.consecratedAt === 'string'
        ? value.consecratedAt
        : completedDays.includes(33)
          ? new Date().toISOString()
          : null,
  };
}

export function PlanProvider({ children }: PropsWithChildren) {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (alive && raw) {
          const parsed = JSON.parse(raw) as StoredPlan;
          setPlan(normalizePlan(parsed));
        }
      } catch (error) {
        console.warn('Não foi possível ler o progresso salvo.', error);
      } finally {
        if (alive) setHydrated(true);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const persist = async () => {
      try {
        if (plan) {
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
        } else {
          await AsyncStorage.removeItem(STORAGE_KEY);
        }
      } catch (error) {
        console.warn('Não foi possível salvar o progresso.', error);
      }
    };
    persist();
  }, [plan, hydrated]);

  const createPlan = useCallback((consecrationDate: DateKey) => {
    if (!isValidDateKey(consecrationDate)) return;
    setPlan((current) => ({
      version: 1,
      consecrationDate,
      startDate: startDateFor(consecrationDate),
      completedDays: current?.completedDays ?? [],
      createdAt: current?.createdAt ?? new Date().toISOString(),
      consecratedAt: current?.consecratedAt ?? null,
    }));
  }, []);

  const completeDay = useCallback((day: number) => {
    if (!Number.isInteger(day) || day < 1 || day > 33) return;
    setPlan((current) => {
      if (!current) return current;
      if (current.completedDays.includes(day)) return current;
      const completedDays = [...current.completedDays, day].sort((a, b) => a - b);
      return {
        ...current,
        completedDays,
        consecratedAt:
          day === 33 ? new Date().toISOString() : current.consecratedAt,
      };
    });
  }, []);

  const uncompleteDay = useCallback((day: number) => {
    setPlan((current) => {
      if (!current) return current;
      const completedDays = current.completedDays.filter((item) => item !== day);
      return {
        ...current,
        completedDays,
        consecratedAt: completedDays.includes(33) ? current.consecratedAt : null,
      };
    });
  }, []);

  const markConsecrated = useCallback(() => {
    completeDay(33);
  }, [completeDay]);

  const resetPlan = useCallback(() => {
    setPlan(null);
  }, []);

  const value = useMemo(
    () => ({
      plan,
      hydrated,
      createPlan,
      completeDay,
      uncompleteDay,
      markConsecrated,
      resetPlan,
    }),
    [plan, hydrated, createPlan, completeDay, uncompleteDay, markConsecrated, resetPlan],
  );

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error('usePlan precisa ser usado dentro de PlanProvider.');
  }
  return context;
}

export type PlanStatus = {
  completedCount: number;
  nextDay: number | null;
  isComplete: boolean;
  isConsecrated: boolean;
  daysToConsecration: number | null;
  todayDay: number | null;
  consecrationDate: DateKey | null;
  startDate: DateKey | null;
};

export function getPlanStatus(plan: Plan | null): PlanStatus {
  if (!plan) {
    return {
      completedCount: 0,
      nextDay: null,
      isComplete: false,
      isConsecrated: false,
      daysToConsecration: null,
      todayDay: null,
      consecrationDate: null,
      startDate: null,
    };
  }

  const completed = new Set(plan.completedDays);
  const nextDay = Array.from({ length: 33 }, (_, index) => index + 1).find(
    (day) => !completed.has(day),
  );
  const daysToConsecration = daysUntil(plan.consecrationDate);
  const rawTodayDay = 33 - daysToConsecration;
  const todayDay = rawTodayDay >= 1 && rawTodayDay <= 33 ? rawTodayDay : null;

  return {
    completedCount: plan.completedDays.length,
    nextDay: nextDay ?? null,
    isComplete: plan.completedDays.length === 33,
    isConsecrated: completed.has(33),
    daysToConsecration,
    todayDay,
    consecrationDate: plan.consecrationDate,
    startDate: plan.startDate,
  };
}

export function planDateForDay(plan: Plan, day: number): DateKey {
  return dayDate(plan.startDate, day);
}
