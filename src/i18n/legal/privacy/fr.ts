/**
 * @file French «Politique de confidentialité», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated. Spaces before
 * `; : ! ?` and inside « » are plain: `src/lib/typography.ts` makes them narrow no-break spaces.
 * Since 2026-12-12 it names the country the server works out from the request's IP address
 * (country only, the IP not stored).
 */
import type { LegalDocument } from "../../types";

/** The French «Privacy Policy» document. */
export const privacyFr: LegalDocument = {
  intro:
    "Cette politique explique ce que deviennent vos informations lorsque vous jouez aux jeux Kitto, visitez kitto.studio ou nous écrivez. En bref : votre progression reste sur votre appareil. Le jeu nous envoie des statistiques sur la façon dont on y joue et des rapports d’erreur, sous un identifiant de joueur aléatoire. Vous pouvez désactiver cet envoi dans les réglages du jeu.",
  inShort: [
    "Nos jeux enregistrent la progression et les réglages uniquement sur votre appareil.",
    "Le jeu nous envoie des statistiques de jeu et des rapports d’erreur sous un identifiant de joueur aléatoire. Ce n’est ni votre nom, ni votre adresse e-mail, ni votre appareil.",
    "Vous pouvez désactiver la mesure d’audience à tout moment dans les réglages du jeu.",
    "Pas de compte, pas de publicité, pas de suivi d’une application à l’autre. Nous ne vendons pas vos données et ne les partageons pas.",
    "Si vous nous écrivez, nous utilisons votre adresse uniquement pour vous répondre."
  ],
  sections: [
    {
      id: "who",
      heading: "Qui sommes-nous ?",
      blocks: [
        {
          kind: "paragraph",
          html: "Kitto Studio est un petit studio familial. Nous créons des jeux de réflexion pour téléphone. Kitto Studio est exploité par une personne physique, Hanna Kucherenko, Calle Ventura Selva González 9, Bungalow 28, 03130 Gran Alacant, Santa Pola (Alicante), Espagne, qui est responsable des informations décrites dans la présente politique et responsable du traitement de ces données. Vous pouvez nous contacter à l’adresse {email:support}."
        }
      ]
    },
    {
      id: "scope",
      heading: "Ce que couvre cette politique",
      blocks: [
        { kind: "paragraph", html: "Cette politique couvre :" },
        {
          kind: "list",
          items: [
            'Nos jeux. Leurs identifiants d’application commencent par studio.kitto, par exemple <span translate="no">studio.kitto.memorymissing</span>. Notre premier jeu est A Memory Missing: Merge Game. Il n’est pas encore sorti.',
            "Notre site web, kitto.studio.",
            "Les e-mails que vous envoyez à {email:support}."
          ]
        }
      ]
    },
    {
      id: "games",
      heading: "Ce qui reste sur votre appareil",
      blocks: [
        {
          kind: "paragraph",
          html: "Nos jeux enregistrent votre progression et vos réglages uniquement sur votre appareil. Ils ne les envoient ni à nous ni à personne d’autre."
        },
        {
          kind: "list",
          items: [
            "<strong>Pas de compte.</strong> Vous n’avez jamais à vous inscrire ni à vous connecter.",
            "<strong>Pas de publicité.</strong> Nos jeux n’affichent aucune publicité et n’utilisent pas votre identifiant publicitaire.",
            "<strong>Pas de suivi.</strong> Nous ne vous suivons pas d’une application, d’un jeu ou d’un site web à l’autre.",
            "<strong>Pas de SDK de collecte de données.</strong> Nous n’utilisons aucun SDK tiers qui collecte des données personnelles. La mesure d’audience est la nôtre et fonctionne sur notre propre serveur."
          ]
        }
      ]
    },
    {
      id: "analytics",
      heading: "Ce que le jeu nous envoie",
      blocks: [
        {
          kind: "paragraph",
          html: 'Nos jeux utilisent Moku Analytics, notre propre outil. Il envoie les éléments suivants à notre serveur, à l’adresse <span translate="no">analytics.kitto.studio</span> :'
        },
        {
          kind: "list",
          items: [
            "<strong>Un identifiant de joueur aléatoire.</strong> Voir la section suivante.",
            "<strong>La façon dont on joue.</strong> Le début et la fin d’une session, les étapes du jeu que vous commencez, terminez ou ratez, la monnaie du jeu que vous gagnez et dépensez, les offres que vous voyez et ouvrez.",
            "<strong>Les achats.</strong> Le fait qu’un achat a été commencé, terminé, a échoué ou a été annulé, et le produit concerné. Ni le prix ni les informations de paiement.",
            "<strong>Des données techniques.</strong> La version du jeu, iOS ou Android et sa version, le modèle de l’appareil quand le jeu peut le lire, la quantité de mémoire, la langue du jeu, la région définie dans les réglages de votre appareil, la fréquence d’images et l’utilisation de la mémoire.",
            "<strong>Votre pays.</strong> Lorsque le jeu envoie des statistiques, notre serveur détermine votre pays à partir de l’adresse IP de la requête. Uniquement le pays, rien de plus précis : ni ville, ni zone, ni coordonnées. Si vous utilisez un VPN, il s’agit du pays du VPN.",
            "<strong>Des rapports d’erreur.</strong> Le type d’erreur, le message d’erreur et l’endroit dans notre code, l’écran où vous étiez et les derniers événements du jeu avant l’erreur."
          ]
        },
        { kind: "paragraph", html: "Ce que nous ne collectons pas :" },
        {
          kind: "list",
          items: [
            "Votre adresse IP n’est pas enregistrée. Nous l’utilisons uniquement pour déterminer votre pays et pour limiter le nombre de requêtes provenant d’une même adresse. Nous ne collectons pas votre position précise : ni GPS, ni ville, ni adresse postale.",
            "Ni nom, ni adresse e-mail, ni numéro de téléphone, ni contacts, ni photos.",
            "Ni identifiant publicitaire ni identifiant d’appareil.",
            "Aucun texte que vous saisissez. Le jeu n’a pas de chat."
          ]
        }
      ]
    },
    {
      id: "player-id",
      heading: "Votre identifiant de joueur",
      blocks: [
        {
          kind: "list",
          items: [
            "Le jeu crée un identifiant de joueur aléatoire la première fois qu’il envoie des données de mesure d’audience. Il se compose de 22 caractères aléatoires.",
            "Il est conservé dans la sauvegarde du jeu, sur votre appareil. Vous pouvez le voir dans les réglages du jeu.",
            "Il est créé pour un seul jeu. Un autre jeu Kitto a un identifiant différent, et nous ne les relions pas.",
            "Il n’est lié ni à votre appareil, ni à votre nom, ni à votre adresse e-mail, ni à votre identifiant publicitaire.",
            "Le jeu le remplace par un nouvel identifiant aléatoire tous les 13 mois. Après cela, nous vous voyons comme un nouveau joueur.",
            "Si vous supprimez vos données dans les réglages du jeu, cet identifiant est effacé. Si vous réactivez ensuite la mesure d’audience, le jeu crée un nouvel identifiant aléatoire."
          ]
        },
        {
          kind: "paragraph",
          html: "L’identifiant ne nous dit pas qui vous êtes. Mais il marque les enregistrements d’un même joueur : la loi considère donc ces enregistrements comme des données personnelles."
        }
      ]
    },
    {
      id: "purposes",
      heading: "Pourquoi nous utilisons ces données",
      blocks: [
        { kind: "paragraph", html: "Nous utilisons ces données pour trois choses :" },
        {
          kind: "list",
          items: [
            "voir comment on joue au jeu, sous forme de statistiques, afin de l’améliorer ;",
            "trouver et corriger les erreurs et les écrans lents ;",
            "voir quels produits sont achetés."
          ]
        },
        {
          kind: "paragraph",
          html: "Notre base légale est notre intérêt légitime à créer un jeu qui fonctionne bien (article 6, paragraphe 1, point f, du RGPD). La mesure est limitée : uniquement pour ce jeu, uniquement pour nous, et le résultat est une statistique sur l’ensemble des joueurs."
        },
        {
          kind: "paragraph",
          html: "Séparément, nous vérifions les achats pour empêcher la fraude, et nous marquons un achat qui semble faux. Cela ne fait pas partie des statistiques. Notre base légale est notre intérêt légitime à prévenir la fraude (article 6, paragraphe 1, point f, du RGPD)."
        },
        {
          kind: "paragraph",
          html: "Nous n’utilisons pas ces données pour la publicité. Nous ne créons pas de profil vous concernant. Nous ne prenons aucune décision automatisée à votre sujet. Nous ne combinons pas ces données avec des données provenant d’autres sources."
        },
        {
          kind: "paragraph",
          html: "Nous n’ouvrons les enregistrements d’un joueur que dans un seul cas : ce joueur a écrit à l’assistance et nous a envoyé son identifiant de joueur. Nous le faisons parce que le joueur l’a demandé."
        },
        {
          kind: "paragraph",
          html: "Vous n’êtes pas obligé de nous fournir ces données. Le jeu fonctionne de la même façon lorsque la mesure d’audience est désactivée."
        }
      ]
    },
    {
      id: "opt-out",
      heading: "Comment désactiver la mesure d’audience",
      blocks: [
        {
          kind: "paragraph",
          html: "Ouvrez les réglages du jeu et désactivez la mesure d’audience."
        },
        {
          kind: "list",
          items: [
            "Tant qu’elle est désactivée, le jeu n’envoie aucune donnée de mesure d’audience : ni événements, ni achats, ni rapports d’erreur.",
            "Vous pouvez la réactiver à tout moment. Le jeu utilise alors le même identifiant de joueur qu’avant. Exception : si vous avez supprimé vos données dans le jeu, l’identifiant est nouveau.",
            "Le jeu peut tout de même demander l’heure actuelle à notre serveur. Cette requête ne contient aucun identifiant de joueur, et rien n’est enregistré.",
            "Après un achat, le jeu le vérifie tout de même auprès de notre serveur (voir « Achats »). Cette vérification ne contient aucun identifiant de joueur."
          ]
        },
        {
          kind: "paragraph",
          html: "Cet interrupteur est votre moyen de vous opposer à la mesure d’audience. Vous n’avez pas besoin de nous écrire ni de donner de raison."
        }
      ]
    },
    {
      id: "retention",
      heading: "Combien de temps nous les conservons",
      blocks: [
        {
          kind: "list",
          items: [
            "Les enregistrements détaillés, c’est-à-dire les événements et les rapports d’erreur tels que le jeu les a envoyés : jusqu’à 30 jours.",
            "Votre activité par jour : 32 jours.",
            "Une ligne pour votre identifiant de joueur (premier jour, dernier mois, version du jeu, plateforme, pays) : pendant 13 mois après le dernier mois où vous avez joué avec cet identifiant. Elle n’est jamais conservée plus de 25 mois après votre premier jour avec cet identifiant.",
            "L’enregistrement de la vérification d’un achat est supprimé 30 jours après l’achat.",
            "Les statistiques sur l’ensemble des joueurs ne contiennent pas votre identifiant de joueur. Nous les conservons sans limite de durée."
          ]
        }
      ]
    },
    {
      id: "recipients",
      heading: "Qui reçoit les données",
      blocks: [
        {
          kind: "paragraph",
          html: 'Notre serveur et sa base de données fonctionnent chez Cloudflare, sur notre propre compte. Cloudflare traite les données pour nous et selon nos instructions. La base de données est stockée dans l’Union européenne. Les requêtes passent par le réseau de Cloudflare, qui fonctionne dans le monde entier. Pour les transferts hors de l’UE, Cloudflare s’appuie sur l’EU-U.S. Data Privacy Framework (cadre de protection des données UE-États-Unis) et sur les clauses contractuelles types. Ces clauses font partie du <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noopener">Cloudflare Data Processing Addendum</a>. Consultez la <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Politique de confidentialité de Cloudflare</a>.'
        },
        {
          kind: "paragraph",
          html: "Personne d’autre ne reçoit les données. Ni réseaux publicitaires, ni sociétés de mesure d’audience, ni courtiers en données. Nous ne vendons pas vos données et ne les partageons pas."
        }
      ]
    },
    {
      id: "purchases",
      heading: "Achats",
      blocks: [
        {
          kind: "paragraph",
          html: "Si un jeu propose des achats, ils sont traités par l’App Store d’Apple ou par Google Play, selon leurs propres conditions. Nous ne recevons jamais vos informations de paiement."
        },
        {
          kind: "paragraph",
          html: "Après un achat, le jeu envoie à notre serveur la confirmation d’achat qu’il a reçue de la boutique. Notre serveur la vérifie auprès d’Apple ou de Google, afin de repérer les faux achats. Cette vérification ne contient aucun identifiant de joueur. Nous enregistrons une forme brouillée du numéro d’achat, le produit, le résultat de la vérification et le jour. Cet enregistrement n’est pas lié à votre identifiant de joueur : une suppression par identifiant de joueur ne l’efface donc pas. Nous n’enregistrons pas la confirmation elle-même, ni aucune donnée de votre compte de boutique."
        },
        {
          kind: "paragraph",
          html: 'Pour savoir comment Apple et Google traitent vos données, consultez la <a href="https://www.apple.com/legal/privacy/" rel="noopener">Politique de confidentialité d’Apple</a> et les <a href="https://policies.google.com/privacy" rel="noopener">Règles de confidentialité de Google</a>.'
        }
      ]
    },
    {
      id: "email",
      heading: "Lorsque vous nous écrivez",
      blocks: [
        {
          kind: "paragraph",
          html: "Si vous écrivez à {email:support}, nous recevons votre adresse e-mail et votre message. Nous les utilisons uniquement pour vous répondre. Notre base légale est notre intérêt légitime à répondre aux personnes qui nous écrivent (article 6, paragraphe 1, point f, du RGPD)."
        },
        {
          kind: "paragraph",
          html: "Nous les conservons seulement le temps nécessaire pour vous aider. Nous les supprimons à votre demande."
        },
        {
          kind: "paragraph",
          html: "Si vous nous envoyez votre identifiant de joueur, nous l’utilisons uniquement pour retrouver vos enregistrements et faire ce que vous avez demandé. Votre e-mail est alors lié à cet identifiant dans notre messagerie, jusqu’à ce que l’e-mail soit supprimé."
        }
      ]
    },
    {
      id: "website",
      heading: "Notre site web",
      blocks: [
        {
          kind: "paragraph",
          html: "kitto.studio est un site web statique. Il n’utilise ni cookies ni outils de mesure d’audience."
        },
        {
          kind: "paragraph",
          html: "Il mémorise votre choix de thème et de langue dans le stockage local de votre navigateur. Ces informations restent dans votre navigateur, et nous ne pouvons pas les voir. Vous pouvez les effacer à tout moment dans les réglages de votre navigateur."
        },
        {
          kind: "paragraph",
          html: 'Notre hébergeur, Cloudflare, peut traiter des données techniques, comme les adresses IP, dans les journaux du serveur, afin d’assurer la sécurité du site et de vous le fournir. Consultez la <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Politique de confidentialité de Cloudflare</a>.'
        }
      ]
    },
    {
      id: "children",
      heading: "Enfants",
      blocks: [
        {
          kind: "paragraph",
          html: "Nos jeux sont destinés aux joueurs âgés de 13 ans et plus. Ils ne s’adressent pas aux enfants de moins de 13 ans, et nous ne collectons pas sciemment de données personnelles auprès d’enfants."
        }
      ]
    },
    {
      id: "rights",
      heading: "Vos droits",
      blocks: [
        {
          kind: "paragraph",
          html: "Selon l’endroit où vous vivez, par exemple en vertu du RGPD, du RGPD britannique (UK GDPR) ou du CCPA, vous avez le droit :"
        },
        {
          kind: "list",
          items: [
            "d’accéder aux données personnelles que nous détenons à votre sujet et d’en obtenir une copie ;",
            "de les faire rectifier ;",
            "de les faire effacer ;",
            "de recevoir vos données dans un format portable, lorsque la loi donne ce droit ;",
            "de vous opposer à la manière dont nous les utilisons, ou de nous demander d’en limiter l’utilisation ;",
            'd’introduire une réclamation auprès d’une autorité de contrôle de la protection des données. En Espagne, il s’agit de l’Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).'
          ]
        },
        { kind: "paragraph", html: "Comment les exercer :" },
        {
          kind: "list",
          items: [
            "<strong>Pour vous opposer :</strong> désactivez la mesure d’audience dans les réglages du jeu.",
            "<strong>Pour supprimer vos données :</strong> ouvrez les réglages du jeu et touchez « Supprimer mes données ». Le jeu envoie la demande à notre serveur la prochaine fois qu’il est en ligne et désactive la mesure d’audience. Nous supprimons les enregistrements de votre identifiant de joueur dans un délai de 7 jours à compter de la réception de la demande. Le jeu n’envoie pas de confirmation. Si vous en voulez une, écrivez-nous plutôt.",
            '<strong>Pour obtenir une copie ou faire supprimer vos données par e-mail :</strong> écrivez à {email:support} en indiquant votre identifiant de joueur. Vous le trouverez dans les réglages du jeu. Nous répondons dans un délai de 30 jours. Les étapes sont décrites sur la page <a href="{route:deleteData}">Supprimer vos données</a>.',
            "Nous ne pouvons retrouver vos enregistrements de jeu que grâce à l’identifiant de joueur. Sans lui, nous ne pouvons pas savoir quels enregistrements sont les vôtres.",
            "Nous ne demandons rien d’autre : ni formulaire, ni compte, ni documents."
          ]
        }
      ]
    },
    {
      id: "changes",
      heading: "Modifications de cette politique",
      blocks: [
        {
          kind: "paragraph",
          html: "Si nous modifions cette politique, nous mettons à jour cette page ainsi que la date de « Dernière mise à jour » indiquée en haut."
        }
      ]
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [
        {
          kind: "paragraph",
          html: "Des questions sur la confidentialité ? Écrivez à {email:support}."
        }
      ]
    }
  ]
};
