# Dúvidas revisadas

Decisões que tomei enquanto criava as telas, em 23/12/2026. Cada item diz como estava e o que foi respondido no mesmo dia.

## 1. Corrigir os bugs da API antes de divulgar o app?

São problemas do `treinos-api`, descritos em `docs/problemas-conhecidos.md` daquele projeto. O app não tem como contorná-los.

- **Bug 1, grave:** quando alguém cria um plano, a API pode desativar o plano de **outra pessoa**. No app, essa pessoa volta para o chat inicial, como se nunca tivesse tido um treino.
- **Bug 2:** cada dia do plano só pode ser iniciado uma vez. Na segunda semana, os treinos já feitos continuam como "Concluído!" e não dá para iniciá-los de novo.
- **Bug 4:** o sábado nunca aparece como treinado na tela inicial.

**Minha sugestão:** corrigir os três antes de liberar o app. No bug 2 falta você definir a regra: sugiro permitir um início por dia do calendário.

**Resposta:** não mexer agora. Os bugs continuam na API; corrigir antes de abrir o app para outras pessoas.

## 2. Depois da primeira conversa, ir para o perfil ou para a tela inicial?

**Hoje:** quando a IA termina de criar o treino, aparece o aviso "Seu treino está pronto!" com um botão, e o app vai sozinho para o **perfil** depois de 5 segundos, como você pediu.

**Pergunta:** mantém o perfil ou prefere a tela inicial, que já mostra o treino do dia? E os 5 segundos estão bons?

**Resposta:** manter o perfil, em 5 segundos.

## 3. Login só com Google?

**Hoje:** a tela de login só tem o botão do Google. A API também aceita e-mail e senha, mas não tem recuperação de senha, porque não envia e-mails.

**Pergunta:** quer adicionar login e cadastro com e-mail e senha? Se for publicar para iPhone, a Apple costuma exigir uma alternativa ao login do Google, como o "Iniciar sessão com a Apple".

**Resposta:** só Google por enquanto.

## 4. "Plano Básico" no perfil

**Hoje:** o texto é fixo, igual ao site. Não existe assinatura na API.

**Pergunta:** vai haver planos pagos? Se não, sugiro trocar por algo útil, como o nome do treino ativo.

**Resposta:** mostrar o nome do treino ativo. **Feito.**

## 5. Conversa guardada no celular

**Hoje:** a API não guarda a conversa, então o app a salva no aparelho. Ela é apagada ao sair da conta ou ao tocar em "Nova conversa".

**Pergunta:** tudo bem assim? Para ver a mesma conversa no site e no app, a API precisaria salvá-la.

**Resposta:** deixar como está.

## 6. Textos de sugestão do chat

**Hoje:** com o chat vazio aparecem "Monte meu plano de treino", "Quero trocar meu plano" e "Dicas para hoje". O site só tem a primeira.

**Pergunta:** quer mudar alguma?

**Resposta:** deixar como está.

## 7. Nome definitivo do app

**Hoje:** o scheme é `treinos` e o pacote Android é `br.dev.isaque.treinos`. O pacote **não pode mudar** depois de publicado na Play Store.

**Pergunta:** quais serão os definitivos? O scheme precisa ser igual ao `MOBILE_APP_ORIGIN` da API.

**Resposta:** FitAi Pro, com pacote `br.dev.isaque.fitaipro` e scheme `fitaipro://`. **Feito** no app e na API; a produção já aceita o scheme novo.

## 8. Lembretes e cronômetro de descanso?

**Hoje:** não existem no app nem no site, então não criei.

**Pergunta:** quer algum dos dois? O lembrete por notificação exige uma biblioteca nativa e, portanto, **outro build**. O cronômetro simples, só com o app aberto, não exige.

**Resposta:** nenhum por enquanto.

## O que falta você testar

- **Login com Google:** testei com uma usuária de teste por e-mail, então esse botão ainda precisa ser validado por você.
- **iPhone:** só testei no Android.
- **API de produção:** todos os testes foram com a API local e um banco temporário, porque o bug 1 poderia desativar o plano de alguém.
- **Resposta curta da IA:** uma vez ela respondeu só "Prontinho". Repeti a leitura 120 vezes sem perder texto, então a resposta provavelmente veio assim do Gemini. Se acontecer com frequência, me avise.
