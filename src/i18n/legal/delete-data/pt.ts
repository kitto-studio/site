/**
 * @file Brazilian Portuguese «Excluir seus dados», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated. Menu labels are
 * the ones Android and iOS show in Brazilian Portuguese. The mail subject stays «Delete my data», the
 * same as `deleteData.mailSubject` in `locales/pt.ts`; «Copy of my data» stays English the same way.
 * The address slot is `{email:support}`.
 */
import type { LegalDocument } from "../../types";

/** The Brazilian Portuguese «Delete your data» document. */
export const deleteDataPt: LegalDocument = {
  intro: "Esta página explica como excluir seus dados dos jogos feitos pelo Kitto Studio.",
  inShort: [
    "Não há contas, então não há nenhuma conta para excluir.",
    "Seu progresso e suas configurações ficam apenas no seu dispositivo. Você pode excluí-los por conta própria com poucos toques.",
    "As análises do jogo ficam armazenadas no nosso servidor sob um ID de jogador aleatório. Para excluí-las, toque em “Excluir meus dados” nas configurações do jogo ou envie o ID para nós por e-mail.",
    "Pelo jogo, nós as excluímos em até 7 dias. Por e-mail, nós as excluímos em até 30 dias e enviamos uma confirmação."
  ],
  sections: [
    {
      id: "what",
      heading: "O que temos e o que não temos",
      blocks: [
        {
          kind: "paragraph",
          html: "Nossos jogos não têm contas. Seu progresso e suas configurações ficam salvos apenas no seu dispositivo."
        },
        {
          kind: "paragraph",
          html: 'No nosso servidor, temos as análises que o jogo enviou: estatísticas de jogo, compras e relatórios de erros sob o seu ID de jogador aleatório. O que é isso está explicado na nossa <a href="{route:privacy}">Política de Privacidade</a>.'
        }
      ]
    },
    {
      id: "analytics",
      heading: "Excluir os dados de análise",
      blocks: [
        { kind: "paragraph", html: "<b>No jogo</b>" },
        {
          kind: "steps",
          items: [
            "Abra o jogo e depois as configurações.",
            "Toque em <b>Excluir meus dados</b> e depois em <b>Excluir</b>."
          ]
        },
        {
          kind: "list",
          items: [
            "O jogo envia o pedido ao nosso servidor na próxima vez que estiver online. Excluímos os registros do seu ID de jogador em até 7 dias após recebê-lo.",
            "As análises são desativadas. Seu progresso no jogo continua.",
            "O jogo não envia confirmação. Se você quiser uma, use o e-mail."
          ]
        },
        { kind: "paragraph", html: "<b>Por e-mail</b>" },
        {
          kind: "steps",
          items: [
            "Abra o jogo e depois as configurações. Encontre seu <b>ID de jogador</b> e copie.",
            "Se você não quiser que novos dados sejam coletados, desative as análises no mesmo lugar.",
            "Escreva para {email:support} com o assunto “Delete my data” e cole o ID de jogador.",
            "Excluímos os registros desse ID em até 30 dias e enviamos uma confirmação."
          ]
        },
        {
          kind: "list",
          items: [
            "Envie o ID antes de excluir o jogo. O ID fica nos dados salvos do jogo. Sem ele, não conseguimos encontrar seus registros. Nesse caso, eles são excluídos nos seus próprios prazos, como diz a Política de Privacidade.",
            "Se as análises continuarem ativadas, o jogo continua enviando dados depois da exclusão.",
            "Você pode pedir uma cópia dos seus dados do mesmo jeito. Escreva “Copy of my data” no assunto."
          ]
        }
      ]
    },
    {
      id: "android",
      heading: "Excluir dados do jogo no Android",
      blocks: [
        {
          kind: "steps",
          items: [
            "Abra as <b>Configurações</b> do celular.",
            "Toque em <b>Apps</b>.",
            "Encontre o jogo e toque nele, por exemplo <b>A Memory Missing: Merge Game</b>.",
            "Toque em <b>Armazenamento</b>.",
            "Toque em <b>Limpar armazenamento</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Ou desinstale o jogo: isso remove todos os dados dele do seu celular. Os nomes dos menus podem variar um pouco de um celular para outro."
        }
      ]
    },
    {
      id: "iphone",
      heading: "Excluir dados do jogo no iPhone",
      blocks: [
        {
          kind: "steps",
          items: [
            "Toque e mantenha pressionado o ícone do jogo na Tela de Início.",
            "Toque em <b>Remover App</b>.",
            "Toque em <b>Apagar App</b> e depois em <b>Apagar</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Apagar o app remove todos os dados dele do seu iPhone."
        }
      ]
    },
    {
      id: "email",
      heading: "Se você escreveu para nós",
      blocks: [
        {
          kind: "paragraph",
          html: "Se você nos enviou um e-mail, temos seu endereço de e-mail e suas mensagens. Para que sejam excluídos:"
        },
        {
          kind: "steps",
          items: [
            "Escreva para {email:support} usando o mesmo endereço que você usou antes.",
            "Use o assunto “Delete my data”.",
            "Excluímos suas mensagens em até 30 dias e enviamos uma confirmação."
          ]
        }
      ]
    },
    {
      id: "kept",
      heading: "O que é excluído e o que é mantido",
      blocks: [
        {
          kind: "list",
          items: [
            "Os registros armazenados sob o seu ID de jogador no nosso servidor: eventos, compras, relatórios de erros, atividade por dia. Nós os excluímos quando você pedir, no jogo ou por e-mail.",
            "Seus e-mails e seu endereço de e-mail. Nós os excluímos quando você pedir.",
            "O progresso e as configurações dos seus jogos. Você os exclui no seu dispositivo."
          ]
        }
      ]
    },
    {
      id: "questions",
      heading: "Dúvidas",
      blocks: [
        {
          kind: "paragraph",
          html: 'Escreva para {email:support}. Como tratamos os dados está explicado na nossa <a href="{route:privacy}">Política de Privacidade</a>.'
        }
      ]
    }
  ]
};
