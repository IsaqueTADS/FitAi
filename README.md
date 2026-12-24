<div align="center">
  <img src="assets/images/icon.png" alt="Ícone do FitAi Pro" width="120" />
  <h1>FitAi Pro</h1>
  <p>Aplicativo de treinos com um personal trainer por IA.</p>
</div>

## Sobre o projeto

No FitAi Pro, você conversa com um Coach de IA e ele monta seu plano de treino semanal. Depois, o app mostra o treino de cada dia, registra o que foi feito e acompanha sua evolução.

Este repositório tem o aplicativo mobile, feito com Expo e React Native. Ele usa a mesma API do site:

| Projeto | Repositório |
|---|---|
| Aplicativo mobile | este repositório |
| API | [treinos-api](https://github.com/IsaqueTADS/treinos-api) |
| Site | [treinos-frontend](https://github.com/IsaqueTADS/treinos-frontend) |

## Funcionalidades

- **Coach de IA:** cria e troca planos de treino e tira dúvidas pelo chat, com respostas em tempo real.
- **Primeiro acesso guiado:** quem ainda não tem treino começa pela conversa com a IA.
- **Treino do dia:** exercícios, séries, repetições e descanso, com início e conclusão do treino.
- **Plano semanal:** todos os dias de treino e de descanso.
- **Evolução:** sequência de dias, treinos feitos, taxa de conclusão e tempo total.
- **Perfil:** dados físicos e lista de planos.
- **Login com Google.**

## Tecnologias

- [Expo SDK 58](https://expo.dev) e Expo Router
- React Native 0.88, React 19 e TypeScript
- Tailwind CSS 4 com Uniwind
- TanStack Query
- Better Auth
- AI SDK

## Como rodar

### Pré-requisitos

- Node.js 24
- Android Studio, com um emulador ou um aparelho conectado
- A [API](https://github.com/IsaqueTADS/treinos-api) rodando, na porta 3333

O app tem código nativo próprio, por isso **não funciona no Expo Go**.

### Passo a passo

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo de ambiente:

   ```bash
   cp .env.example .env.development
   ```

3. Com o emulador aberto, libere o acesso dele à API do computador:

   ```bash
   npm run android:api
   ```

4. Gere e instale o app:

   ```bash
   npm run android
   ```

Nas próximas vezes, basta `npm start`. Repita o passo 3 se reiniciar o emulador e o passo 4 se instalar uma biblioteca nativa.

### Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `EXPO_PUBLIC_API_URL` | endereço da API, sem barra no final |

Use `.env.development` no desenvolvimento e `.env.production` em builds locais de produção. Os dois ficam fora do Git. Variáveis `EXPO_PUBLIC_` são incluídas no app e podem ser lidas por qualquer pessoa, então não guarde segredos nelas.

O login só funciona se o `MOBILE_APP_ORIGIN` da API for `fitaipro://`, o mesmo `scheme` do `app.json`.

## Scripts

| Comando | O que faz |
|---|---|
| `npm start` | inicia o servidor de desenvolvimento |
| `npm run android` | gera e instala o app no Android |
| `npm run android:api` | liga a porta 3333 do emulador à do computador |
| `npm run ios` | gera e instala o app no iPhone; exige macOS |
| `npm run lint` | roda o ESLint |
| `npx tsc --noEmit` | verifica os tipos |

## Build para testar no celular

```bash
npx eas-cli build -p android -e preview
```

O EAS gera um APK ligado à API de produção, com um link para instalar no Android. É preciso ter acesso ao projeto no Expo.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `src/app` | rotas do Expo Router |
| `src/components/ui` | componentes base do design system |
| `src/components` | componentes compostos do app |
| `src/global.css` | design tokens |
| `src/hooks` | dados da API e estado das telas |
| `src/lib` | cliente da API, autenticação, chat e formatação |
| `plugins` | ajustes do projeto nativo |
| `docs` | guia da API e decisões sobre o app |

## Telas

| Rota | Tela |
|---|---|
| `/login` | login com Google |
| `/onboarding` | primeira conversa com a IA, para quem ainda não tem treino |
| `/` | início, com o treino do dia e a consistência da semana |
| `/plan` | plano de treino ativo |
| `/stats` | evolução |
| `/profile` | perfil |
| `/chat` | chat com a IA, aberto pelo botão central |
| `/train-data` | edição dos dados físicos |
| `/workout-plans` | todos os planos |
| `/workout-plans/[workoutPlanId]` | um plano |
| `/workout-plans/[workoutPlanId]/days/[workoutDayId]` | treino de um dia |
