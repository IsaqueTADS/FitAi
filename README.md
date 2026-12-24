# FIT.AI Mobile

Aplicativo mobile do FIT.AI, com planos de treino semanais e um personal trainer por IA. Usa a mesma API do site em Next.js.

## Tecnologias

- Expo SDK 58 com Expo Router
- React Native 0.88 e React 19.3
- TypeScript
- Tailwind CSS 4 com Uniwind

## Como rodar

```bash
npm install
npm start
```

## Build para testar no celular

```bash
npx eas-cli build -p android -e preview
```

Gera um APK no EAS, ligado à API de produção, com link para instalar no Android.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `src/app` | rotas do Expo Router |
| `src/components/ui` | componentes base do design system |
| `src/components` | componentes compostos do app |
| `src/global.css` | design tokens |
| `src/hooks` | dados da API e estado das telas |
| `src/lib` | cliente da API, autenticação, chat e formatação |
| `docs` | documentação da API e decisões sobre o app |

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
