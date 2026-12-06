/**
 * @file French «Supprimer vos données», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated. Menu labels are
 * the ones Android and iOS show in French. The mail subjects stay in English: «Delete my data»,
 * the same as `deleteData.mailSubject` in `locales/fr.ts`, and «Copy of my data». The address slot
 * is `{email:support}`.
 */
import type { LegalDocument } from "../../types";

/** The French «Delete your data» document. */
export const deleteDataFr: LegalDocument = {
  intro: "Cette page explique comment supprimer vos données des jeux créés par Kitto Studio.",
  inShort: [
    "Il n’y a pas de compte, donc aucun compte à supprimer.",
    "Votre progression et vos réglages se trouvent uniquement sur votre appareil. Vous pouvez les supprimer vous-même en quelques gestes.",
    "Les données de mesure d’audience du jeu sont stockées sur notre serveur sous un identifiant de joueur aléatoire. Pour les supprimer, touchez « Supprimer mes données » dans les réglages du jeu, ou envoyez-nous cet identifiant par e-mail.",
    "Depuis le jeu, nous les supprimons dans un délai de 7 jours. Par e-mail, nous les supprimons dans un délai de 30 jours et vous envoyons une confirmation."
  ],
  sections: [
    {
      id: "what",
      heading: "Ce que nous avons et ce que nous n’avons pas",
      blocks: [
        {
          kind: "paragraph",
          html: "Nos jeux n’ont pas de compte. Votre progression et vos réglages sont enregistrés uniquement sur votre appareil."
        },
        {
          kind: "paragraph",
          html: 'Sur notre serveur, nous avons les données de mesure d’audience envoyées par le jeu : des statistiques de jeu, des achats et des rapports d’erreur, sous votre identifiant de joueur aléatoire. Notre <a href="{route:privacy}">Politique de confidentialité</a> explique de quoi il s’agit.'
        }
      ]
    },
    {
      id: "analytics",
      heading: "Supprimer les données de mesure d’audience",
      blocks: [
        { kind: "paragraph", html: "<b>Dans le jeu</b>" },
        {
          kind: "steps",
          items: [
            "Ouvrez le jeu, puis les réglages.",
            "Touchez <b>Supprimer mes données</b>, puis <b>Supprimer</b>."
          ]
        },
        {
          kind: "list",
          items: [
            "Le jeu envoie la demande à notre serveur la prochaine fois qu’il est en ligne. Nous supprimons les enregistrements de votre identifiant de joueur dans un délai de 7 jours à compter de sa réception.",
            "La mesure d’audience est désactivée. Votre progression dans le jeu est conservée.",
            "Le jeu n’envoie pas de confirmation. Si vous en voulez une, passez par l’e-mail."
          ]
        },
        { kind: "paragraph", html: "<b>Par e-mail</b>" },
        {
          kind: "steps",
          items: [
            "Ouvrez le jeu, puis les réglages. Trouvez votre <b>identifiant de joueur</b> et copiez-le.",
            "Si vous ne voulez pas que de nouvelles données soient collectées, désactivez la mesure d’audience au même endroit.",
            "Écrivez à {email:support} avec l’objet « Delete my data » et collez l’identifiant de joueur.",
            "Nous supprimons les enregistrements de cet identifiant dans un délai de 30 jours et vous envoyons une confirmation."
          ]
        },
        {
          kind: "list",
          items: [
            "Envoyez l’identifiant avant de supprimer le jeu. L’identifiant se trouve dans la sauvegarde du jeu. Sans lui, nous ne pouvons pas retrouver vos enregistrements. Ils sont alors supprimés selon leur propre calendrier, comme l’indique la Politique de confidentialité.",
            "Si la mesure d’audience reste activée, le jeu continue d’envoyer des données après la suppression.",
            "Vous pouvez demander une copie de vos données de la même manière. Indiquez « Copy of my data » en objet."
          ]
        }
      ]
    },
    {
      id: "android",
      heading: "Supprimer les données du jeu sur Android",
      blocks: [
        {
          kind: "steps",
          items: [
            "Ouvrez les <b>Paramètres</b> de votre téléphone.",
            "Appuyez sur <b>Applications</b>.",
            "Recherchez le jeu et appuyez dessus, par exemple <b>A Memory Missing: Merge Game</b>.",
            "Appuyez sur <b>Stockage</b>.",
            "Appuyez sur <b>Vider l’espace de stockage</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Vous pouvez aussi désinstaller le jeu : toutes ses données sont alors supprimées de votre téléphone. Le nom des menus peut varier légèrement d’un téléphone à l’autre."
        }
      ]
    },
    {
      id: "iphone",
      heading: "Supprimer les données du jeu sur iPhone",
      blocks: [
        {
          kind: "steps",
          items: [
            "Maintenez le doigt sur l’icône du jeu sur l’écran d’accueil.",
            "Touchez <b>Supprimer l’app</b>.",
            "Dans la fenêtre qui s’affiche, touchez <b>Supprimer l’app</b>, puis <b>Supprimer</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Supprimer l’app efface toutes ses données de votre iPhone."
        }
      ]
    },
    {
      id: "email",
      heading: "Si vous nous avez écrit",
      blocks: [
        {
          kind: "paragraph",
          html: "Si vous nous avez envoyé un e-mail, nous disposons de votre adresse e-mail et de vos messages. Pour les faire supprimer :"
        },
        {
          kind: "steps",
          items: [
            "Écrivez à {email:support} depuis l’adresse que vous aviez utilisée.",
            "Indiquez l’objet « Delete my data ».",
            "Nous supprimons vos messages dans un délai de 30 jours et vous envoyons une confirmation."
          ]
        }
      ]
    },
    {
      id: "kept",
      heading: "Ce qui est supprimé et ce qui est conservé",
      blocks: [
        {
          kind: "list",
          items: [
            "Les enregistrements stockés sous votre identifiant de joueur sur notre serveur : événements, achats, rapports d’erreur, activité par jour. Nous les supprimons à votre demande, dans le jeu ou par e-mail.",
            "Vos e-mails et votre adresse e-mail. Nous les supprimons à votre demande.",
            "Votre progression et vos réglages de jeu. Vous les supprimez sur votre appareil."
          ]
        }
      ]
    },
    {
      id: "questions",
      heading: "Questions",
      blocks: [
        {
          kind: "paragraph",
          html: 'Écrivez à {email:support}. La manière dont nous traitons les données est expliquée dans notre <a href="{route:privacy}">Politique de confidentialité</a>.'
        }
      ]
    }
  ]
};
