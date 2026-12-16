# iOS — projeto e build no GitHub

O projeto iOS está disponível no repositório apenas como **código-fonte e build de simulador**. O envio ao TestFlight e à App Store foi **cancelado** e não faz parte do escopo atual.

## O que está pronto

- Projeto compatível com iOS (Expo SDK 58).
- Bundle ID configurado em `app.json`:
  ```text
  com.consagracaosaojose.app
  ```
- Workflow `.github/workflows/ios-simulator.yml`, que:
  - gera o projeto iOS com `expo prebuild`;
  - instala os CocoaPods;
  - compila o app para o simulador de iPhone;
  - salva o app de simulador como artefato no GitHub Actions.
- Compilação validada com sucesso em 14/12/2026, no runner `macos-26-intel`:
  **https://github.com/paloma3315/consagracao-sao-jose/actions/runs/49409200182**

O artefato gerado é um app de **simulador** para macOS/Xcode. Ele não é um `.ipa` assinado e não pode ser instalado em um iPhone comum.

## Rodar localmente no macOS

Em um Mac com Xcode e CocoaPods:

```bash
npm ci
npx expo prebuild --platform ios
cd ios
pod install
cd ..
npx expo run:ios
```

Também é possível abrir `ios/*.xcworkspace` no Xcode e executar em um simulador.

## TestFlight e App Store

Não há build para TestFlight nem publicação na App Store. Caso isso seja retomado no futuro, será necessário:

1. Conta Apple Developer Program ativa.
2. App ID e app no App Store Connect.
3. Certificado de distribuição e provisioning profile.
4. Build assinado e envio via EAS ou Xcode.

Esses passos não estão configurados no momento.
