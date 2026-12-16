# iOS e TestFlight

O aplicativo já está preparado para iOS no código (Expo/React Native), com o identificador:

```text
com.consagracaosaojose.app
```

> **Importante:** gerar um aplicativo instalável no iPhone e enviá-lo ao TestFlight exige uma conta **Apple Developer Program** ativa (US$ 99/ano) e credenciais de assinatura da Apple. Sem esses dados, é possível apenas compilar e validar o app no simulador do macOS; não é possível produzir um `.ipa` instalável ou enviar ao TestFlight.

## O que já foi preparado

- Projeto compatível com iOS (Expo SDK 58).
- Workflow `.github/workflows/ios-simulator.yml` que compila o app no macOS do GitHub Actions e salva o app de simulador como artefato.
- **Compilação iOS validada com sucesso em 14/12/2026** no runner `macos-26-intel` (app de simulador gerado em 46 minutos).
- Perfil `ios-simulator` no `eas.json` para builds de simulador via EAS.
- Configuração de assinatura e envio a ser feita na sua conta Apple.

## O que você precisa fazer uma única vez

### 1. Conta Apple Developer

1. Entre em <https://developer.apple.com/programs/>.
2. Crie ou renove a inscrição no **Apple Developer Program**.
3. Aceite os contratos no **App Store Connect**.

### 2. Criar o App ID e o app no App Store Connect

No Apple Developer:

1. Acesse **Certificates, Identifiers & Profiles**.
2. Crie um **App ID** com o identificador:
   ```text
   com.consagracaosaojose.app
   ```
3. Ative as capabilities necessárias para o app.

No App Store Connect:

1. Crie um novo app iOS.
2. Use o mesmo bundle ID.
3. Preencha nome, idioma principal, categoria, política de privacidade e contato.

### 3. Configurar o EAS

No computador, dentro do projeto:

```bash
npx eas-cli@latest login
npx eas-cli@latest build:configure
```

O `build:configure` cria/atualiza o projeto no Expo e adiciona o `projectId`.

### 4. Gerar o build de distribuição

```bash
npx eas-cli@latest build --platform ios --profile production
```

Na primeira execução:

- escolha **Let EAS manage credentials**;
- entre com o Apple ID;
- autorize a criação do certificado e do provisioning profile.

O EAS assina o app e gera o arquivo `.ipa` na nuvem.

### 5. Enviar ao TestFlight

```bash
npx eas-cli@latest submit --platform ios --profile production
```

Selecione o app criado no App Store Connect. Depois do processamento, o build aparece em **TestFlight**.

### 6. Adicionar testadores

No App Store Connect, em **TestFlight**:

- **Internal testers:** até 100 membros da equipe.
- **External testers:** exigem uma revisão beta da Apple e um link público de TestFlight.

## Build automático no GitHub Actions

O workflow atual `ios-simulator.yml` **não envia ao TestFlight**, porque isso exigiria guardar credenciais da Apple no repositório. Ele serve para verificar se o projeto iOS compila no macOS.

Para automatizar o TestFlight com segurança, o caminho recomendado é:

1. Configurar o EAS e as credenciais iOS na sua conta Expo/Apple.
2. Criar o secret `EXPO_TOKEN` no GitHub.
3. Adicionar um workflow manual usando `eas build --platform ios --profile production --non-interactive` e `eas submit --platform ios --profile production --non-interactive`.
4. Nunca colocar senhas, certificados `.p12` ou chaves privadas no repositório.

## Alternativa sem Apple Developer

Se o objetivo for apenas acesso no iPhone sem a taxa anual da Apple, a alternativa é publicar a versão web/PWA do aplicativo e abrir pelo Safari, adicionando à tela inicial. Isso não passa pela App Store nem pelo TestFlight.

## Custos e prazos

- Apple Developer Program: **US$ 99 por ano**.
- EAS Build: possui plano gratuito limitado; confirme os limites atuais no painel do Expo.
- Revisão beta externa do TestFlight: prazo variável, normalmente alguns dias.
- Revisão da App Store para publicação definitiva: prazo variável.

## Observações

- O bundle ID atual é `com.consagracaosaojose.app`; se for alterado, atualize no Apple Developer, no App Store Connect e no `app.json`.
- Mantenha a política de privacidade pública; o app não coleta dados, mas as lojas exigem o documento.
- A revisão editorial e eclesial do conteúdo é recomendada antes da publicação oficial.
