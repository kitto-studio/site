/**
 * @file Brazilian Portuguese «Política de Privacidade», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated.
 * Since 2026-12-12 it names the country the server works out from the request's IP address (country only, the IP not stored).
 */
import type { LegalDocument } from "../../types";

/** The Brazilian Portuguese «Privacy Policy» document. */
export const privacyPt: LegalDocument = {
  intro:
    "Esta política explica o que acontece com suas informações quando você joga os jogos do Kitto Studio, visita kitto.studio ou escreve para nós. Resumindo: seu progresso fica no seu dispositivo. O jogo nos envia estatísticas sobre como ele é jogado e relatórios de erros sob um ID de jogador aleatório. Você pode desativar isso nas configurações do jogo.",
  inShort: [
    "Nossos jogos salvam o progresso e as configurações apenas no seu dispositivo.",
    "O jogo nos envia estatísticas de jogo e relatórios de erros sob um ID de jogador aleatório. Ele não é seu nome, seu e-mail nem seu dispositivo.",
    "Você pode desativar as análises nas configurações do jogo a qualquer momento.",
    "Sem contas, sem publicidade, sem rastreamento entre apps. Não vendemos nem compartilhamos seus dados.",
    "Se você nos enviar um e-mail, usamos seu endereço apenas para responder."
  ],
  sections: [
    {
      id: "who",
      heading: "Quem somos",
      blocks: [
        {
          kind: "paragraph",
          html: "O Kitto Studio é um pequeno estúdio familiar. Fazemos jogos de quebra-cabeça para celular. O Kitto Studio é administrado por uma pessoa física, Hanna Kucherenko, Calle Ventura Selva González 9, Bungalow 28, 03130 Gran Alacant, Santa Pola (Alicante), Espanha, que é a responsável pelo tratamento das informações descritas nesta política e a controladora desses dados. Você pode entrar em contato conosco pelo {email:support}."
        }
      ]
    },
    {
      id: "scope",
      heading: "O que esta política abrange",
      blocks: [
        { kind: "paragraph", html: "Esta política se aplica a:" },
        {
          kind: "list",
          items: [
            'Nossos jogos. Os IDs dos apps começam com studio.kitto, por exemplo <span translate="no">studio.kitto.memorymissing</span>. Nosso primeiro jogo é A Memory Missing: Merge Game. Ele ainda não foi lançado.',
            "Nosso site, kitto.studio.",
            "E-mails que você envia para {email:support}."
          ]
        }
      ]
    },
    {
      id: "games",
      heading: "O que fica no seu dispositivo",
      blocks: [
        {
          kind: "paragraph",
          html: "Nossos jogos salvam seu progresso e suas configurações apenas no seu dispositivo. Eles não enviam esses dados para nós nem para ninguém."
        },
        {
          kind: "list",
          items: [
            "<strong>Sem contas.</strong> Você nunca precisa se cadastrar nem fazer login.",
            "<strong>Sem publicidade.</strong> Nossos jogos não exibem anúncios e não usam seu ID de publicidade.",
            "<strong>Sem rastreamento.</strong> Não acompanhamos você em outros apps, jogos ou sites.",
            "<strong>Sem SDKs que coletam dados.</strong> Não usamos SDKs de terceiros que coletam dados pessoais. As análises são nossas e rodam no nosso próprio servidor."
          ]
        }
      ]
    },
    {
      id: "analytics",
      heading: "O que o jogo nos envia",
      blocks: [
        {
          kind: "paragraph",
          html: 'Nossos jogos usam o Moku Analytics, nossa própria ferramenta. Ela envia o seguinte para o nosso servidor em <span translate="no">analytics.kitto.studio</span>:'
        },
        {
          kind: "list",
          items: [
            "<strong>Um ID de jogador aleatório.</strong> Veja a próxima seção.",
            "<strong>Como o jogo é jogado.</strong> Quando uma sessão começa e termina, quais etapas do jogo você inicia, conclui ou não consegue concluir, a moeda do jogo que você ganha e gasta, as ofertas que você vê e abre.",
            "<strong>Compras.</strong> Que uma compra foi iniciada, concluída, falhou ou foi cancelada e qual era o produto. Sem preço e sem dados de pagamento.",
            "<strong>Dados técnicos.</strong> A versão do jogo, iOS ou Android e a versão dele, o modelo do dispositivo quando o jogo consegue lê-lo, a quantidade de memória, o idioma do jogo, a região definida nas configurações do seu dispositivo, a taxa de quadros e o uso de memória.",
            "<strong>Seu país.</strong> Quando o jogo envia estatísticas, nosso servidor descobre seu país a partir do endereço IP do pedido. Apenas o país, nada mais preciso: sem cidade, sem área, sem coordenadas. Se você usa uma VPN, é o país da VPN.",
            "<strong>Relatórios de erros.</strong> O tipo de erro, a mensagem de erro e o lugar no nosso código, a tela em que você estava e os últimos eventos do jogo antes do erro."
          ]
        },
        { kind: "paragraph", html: "O que não coletamos:" },
        {
          kind: "list",
          items: [
            "Seu endereço IP não é armazenado. Nós o usamos apenas para descobrir seu país e para limitar quantos pedidos vêm de um mesmo endereço. Não coletamos sua localização precisa: sem GPS, sem cidade, sem endereço residencial.",
            "Nenhum nome, e-mail, número de telefone, contatos ou fotos.",
            "Nenhum ID de publicidade e nenhum ID de dispositivo.",
            "Nenhum texto que você digita. O jogo não tem chat."
          ]
        }
      ]
    },
    {
      id: "player-id",
      heading: "Seu ID de jogador",
      blocks: [
        {
          kind: "list",
          items: [
            "O jogo cria um ID de jogador aleatório na primeira vez que envia análises. Ele tem 22 caracteres aleatórios.",
            "Ele fica nos dados salvos do jogo, no seu dispositivo. Você pode vê-lo nas configurações do jogo.",
            "Ele é feito para um único jogo. Outro jogo do Kitto Studio tem um ID diferente, e não ligamos um ao outro.",
            "Ele não está ligado ao seu dispositivo, ao seu nome, ao seu e-mail nem ao seu ID de publicidade.",
            "O jogo o substitui por um novo ID aleatório a cada 13 meses. Depois disso, vemos você como um novo jogador.",
            "Se você excluir seus dados nas configurações do jogo, esse ID é apagado. Se depois você ativar as análises de novo, o jogo cria um novo ID aleatório."
          ]
        },
        {
          kind: "paragraph",
          html: "O ID não nos diz quem você é. Mas ele marca os registros de um jogador, por isso a lei trata esses registros como dados pessoais."
        }
      ]
    },
    {
      id: "purposes",
      heading: "Por que usamos esses dados",
      blocks: [
        { kind: "paragraph", html: "Usamos os dados para três coisas:" },
        {
          kind: "list",
          items: [
            "ver como o jogo é jogado, em forma de estatísticas, para poder melhorá-lo;",
            "encontrar e corrigir erros e telas lentas;",
            "ver quais produtos são comprados."
          ]
        },
        {
          kind: "paragraph",
          html: "Nossa base legal é o nosso interesse legítimo em fazer um jogo que funcione bem (artigo 6(1)(f) do GDPR). A medição é limitada: só para este jogo, só para nós, e o resultado são estatísticas sobre todos os jogadores em conjunto."
        },
        {
          kind: "paragraph",
          html: "Separadamente, verificamos as compras para impedir fraudes e marcamos uma compra que parece falsa. Isso não faz parte das estatísticas. Nossa base legal é o nosso interesse legítimo em prevenir fraudes (artigo 6(1)(f) do GDPR)."
        },
        {
          kind: "paragraph",
          html: "Não usamos os dados para publicidade. Não criamos um perfil seu. Não tomamos decisões automatizadas sobre você. Não combinamos os dados com dados de outras fontes."
        },
        {
          kind: "paragraph",
          html: "Abrimos os registros de um jogador em um único caso: esse jogador escreveu para o suporte e nos enviou seu ID de jogador. Fazemos isso porque o jogador pediu."
        },
        {
          kind: "paragraph",
          html: "Você não precisa nos fornecer esses dados. O jogo funciona do mesmo jeito com as análises desativadas."
        }
      ]
    },
    {
      id: "opt-out",
      heading: "Como desativar as análises",
      blocks: [
        {
          kind: "paragraph",
          html: "Abra as configurações do jogo e desative as análises."
        },
        {
          kind: "list",
          items: [
            "Enquanto elas estão desativadas, o jogo não envia nenhuma análise: nem eventos, nem compras, nem relatórios de erros.",
            "Você pode ativá-las de novo a qualquer momento. O jogo então usa o mesmo ID de jogador de antes. A exceção: se você excluiu seus dados no jogo, o ID é novo.",
            "O jogo ainda pode pedir a hora atual ao nosso servidor. Esse pedido não leva nenhum ID de jogador, e nada é armazenado.",
            "Depois de uma compra, o jogo ainda a verifica com o nosso servidor (veja “Compras”). Essa verificação não leva nenhum ID de jogador."
          ]
        },
        {
          kind: "paragraph",
          html: "É com essa opção que você se opõe às análises. Você não precisa escrever para nós nem dar um motivo."
        }
      ]
    },
    {
      id: "retention",
      heading: "Por quanto tempo guardamos os dados",
      blocks: [
        {
          kind: "list",
          items: [
            "Registros detalhados, os eventos e os relatórios de erros como o jogo os enviou: até 30 dias.",
            "Sua atividade por dia: 32 dias.",
            "Uma linha para o seu ID de jogador (primeiro dia, último mês, versão do jogo, plataforma, país): até que se passem 13 meses desde o último mês em que você jogou com esse ID. Ela nunca fica guardada por mais de 25 meses desde o seu primeiro dia com esse ID.",
            "O registro da verificação de uma compra é excluído 30 dias depois da compra.",
            "As estatísticas sobre todos os jogadores em conjunto não contêm seu ID de jogador. Nós as guardamos sem limite de tempo."
          ]
        }
      ]
    },
    {
      id: "recipients",
      heading: "Quem recebe os dados",
      blocks: [
        {
          kind: "paragraph",
          html: 'Nosso servidor e o banco de dados dele rodam na Cloudflare, na nossa própria conta. A Cloudflare trata os dados para nós e de acordo com nossas instruções. O banco de dados fica armazenado na União Europeia. Os pedidos passam pela rede da Cloudflare, que funciona no mundo todo. Para transferências para fora da UE, a Cloudflare se baseia no EU-U.S. Data Privacy Framework e em cláusulas contratuais padrão. As cláusulas fazem parte do <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noopener">Cloudflare Data Processing Addendum</a>. Leia a <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Política de Privacidade da Cloudflare</a>.'
        },
        {
          kind: "paragraph",
          html: "Ninguém mais recebe os dados. Nem redes de publicidade, nem empresas de análise, nem corretores de dados. Não vendemos seus dados e não os compartilhamos."
        }
      ]
    },
    {
      id: "purchases",
      heading: "Compras",
      blocks: [
        {
          kind: "paragraph",
          html: "Se um jogo oferecer compras, elas são processadas pela App Store da Apple ou pelo Google Play, de acordo com os termos deles. Nunca recebemos seus dados de pagamento."
        },
        {
          kind: "paragraph",
          html: "Depois de uma compra, o jogo envia ao nosso servidor a confirmação de compra que recebeu da loja. Nosso servidor a verifica com a Apple ou o Google, para identificar compras falsas. Essa verificação não leva nenhum ID de jogador. Guardamos uma forma embaralhada do número da compra, o produto, o resultado da verificação e o dia. Esse registro não está ligado ao seu ID de jogador, por isso uma exclusão pelo ID de jogador não o remove. Não guardamos a confirmação em si e não guardamos nenhum dado da conta da loja."
        },
        {
          kind: "paragraph",
          html: 'Para saber como a Apple e o Google tratam seus dados, leia a <a href="https://www.apple.com/legal/privacy/" rel="noopener">Política de Privacidade da Apple</a> e a <a href="https://policies.google.com/privacy" rel="noopener">Política de Privacidade do Google</a>.'
        }
      ]
    },
    {
      id: "email",
      heading: "Quando você escreve para nós",
      blocks: [
        {
          kind: "paragraph",
          html: "Se você enviar um e-mail para {email:support}, recebemos seu endereço de e-mail e sua mensagem. Usamos esses dados apenas para responder a você. Nossa base legal é o nosso interesse legítimo em responder às pessoas que nos escrevem (artigo 6(1)(f) do GDPR)."
        },
        {
          kind: "paragraph",
          html: "Guardamos esses dados apenas pelo tempo necessário para ajudar você. Nós os excluímos quando você pedir."
        },
        {
          kind: "paragraph",
          html: "Se você nos enviar seu ID de jogador, nós o usamos apenas para encontrar seus registros e fazer o que você pediu. Seu e-mail fica então vinculado a esse ID na nossa caixa de e-mail até que o e-mail seja excluído."
        }
      ]
    },
    {
      id: "website",
      heading: "Nosso site",
      blocks: [
        {
          kind: "paragraph",
          html: "kitto.studio é um site estático. Ele não usa cookies nem ferramentas de análise."
        },
        {
          kind: "paragraph",
          html: "Ele lembra o tema e o idioma que você escolheu no armazenamento local do seu navegador. Essa informação fica no seu navegador, e nós não conseguimos vê-la. Você pode apagá-la a qualquer momento nas configurações do navegador."
        },
        {
          kind: "paragraph",
          html: 'Nosso provedor de hospedagem, a Cloudflare, pode tratar dados técnicos, como endereços IP, em registros do servidor, para manter o site seguro e entregá-lo a você. Leia a <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Política de Privacidade da Cloudflare</a>.'
        }
      ]
    },
    {
      id: "children",
      heading: "Crianças",
      blocks: [
        {
          kind: "paragraph",
          html: "Nossos jogos são destinados a jogadores a partir de 13 anos. Eles não são direcionados a crianças menores de 13 anos, e não coletamos intencionalmente dados pessoais de crianças."
        }
      ]
    },
    {
      id: "rights",
      heading: "Seus direitos",
      blocks: [
        {
          kind: "paragraph",
          html: "Dependendo de onde você mora, por exemplo, pelo GDPR, pelo UK GDPR ou pela CCPA, você tem o direito de:"
        },
        {
          kind: "list",
          items: [
            "acessar os dados pessoais que mantemos sobre você e obter uma cópia;",
            "corrigi-los;",
            "pedir a exclusão deles;",
            "receber seus dados em um formato portátil, quando a lei der esse direito;",
            "se opor à forma como os usamos ou pedir que limitemos esse uso;",
            'apresentar reclamação a uma autoridade supervisora de proteção de dados. Na Espanha, é a Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).'
          ]
        },
        { kind: "paragraph", html: "Como exercê-los:" },
        {
          kind: "list",
          items: [
            "<strong>Para se opor:</strong> desative as análises nas configurações do jogo.",
            "<strong>Para excluir:</strong> abra as configurações do jogo e toque em “Excluir meus dados”. O jogo envia o pedido ao nosso servidor na próxima vez que estiver online e desativa as análises. Excluímos os registros do seu ID de jogador em até 7 dias após recebermos o pedido. O jogo não envia confirmação. Se você quiser uma, escreva para nós em vez disso.",
            '<strong>Para obter uma cópia ou excluir por e-mail:</strong> escreva para {email:support} e inclua seu ID de jogador. Você o encontra nas configurações do jogo. Respondemos em até 30 dias. O passo a passo está em <a href="{route:deleteData}">Excluir seus dados</a>.',
            "Só conseguimos encontrar seus registros do jogo pelo ID de jogador. Sem ele, não temos como saber quais registros são seus.",
            "Não pedimos mais nada: nem formulário, nem conta, nem documentos."
          ]
        }
      ]
    },
    {
      id: "changes",
      heading: "Alterações nesta política",
      blocks: [
        {
          kind: "paragraph",
          html: "Se alterarmos esta política, atualizaremos esta página e a data de “Última atualização” no topo."
        }
      ]
    },
    {
      id: "contact",
      heading: "Contato",
      blocks: [
        { kind: "paragraph", html: "Dúvidas sobre privacidade? Escreva para {email:support}." }
      ]
    }
  ]
};
