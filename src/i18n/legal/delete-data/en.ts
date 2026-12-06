/**
 * @file English «Delete your data», the approved prototype text.
 *
 * Slots the page fills (see `src/lib/legal.ts`): `{email:support}` becomes the support address link,
 * `{route:privacy}` the URL of that page in the same locale. The `analytics` section has two paths,
 * each under a bold one-line paragraph: in the game (within 7 days, no confirmation) and by email
 * (within 30 days, with a confirmation). The list of the `kept` section is the
 * «Deleted» column of the deleted-and-kept ledger the page draws there. A translation keeps every
 * slot, section id and block exactly as written here.
 */
import type { LegalDocument } from "../../types";

/** The English «Delete your data» document. */
export const deleteDataEn: LegalDocument = {
  intro: "This page explains how to delete your data from games made by Kitto Studio.",
  inShort: [
    "There is no account, so there is no account to delete.",
    "Your progress and settings live only on your device. You can delete them yourself in a few taps.",
    "The game’s analytics is stored on our server under a random player ID. To delete it, tap “Delete my data” in the game settings, or email us the ID.",
    "From the game, we delete it within 7 days. By email, we delete it within 30 days and send you a confirmation."
  ],
  sections: [
    {
      id: "what",
      heading: "What we have and what we do not have",
      blocks: [
        {
          kind: "paragraph",
          html: "Our games have no accounts. Your progress and settings are saved only on your device."
        },
        {
          kind: "paragraph",
          html: 'On our server we have the analytics the game sent: gameplay statistics, purchases and error reports under your random player ID. What this is, is explained in our <a href="{route:privacy}">Privacy Policy</a>.'
        }
      ]
    },
    {
      id: "analytics",
      heading: "Delete the analytics data",
      blocks: [
        { kind: "paragraph", html: "<b>In the game</b>" },
        {
          kind: "steps",
          items: [
            "Open the game, then the settings.",
            "Tap <b>Delete my data</b>, then <b>Delete</b>."
          ]
        },
        {
          kind: "list",
          items: [
            "The game sends the request to our server the next time it is online. We delete the records of your player ID within 7 days of receiving it.",
            "Analytics is switched off. Your game progress stays.",
            "The game does not send a confirmation. If you want one, use email."
          ]
        },
        { kind: "paragraph", html: "<b>By email</b>" },
        {
          kind: "steps",
          items: [
            "Open the game, then the settings. Find your <b>player ID</b> and copy it.",
            "If you do not want new data to be collected, switch analytics off in the same place.",
            "Write to {email:support} with the subject “Delete my data” and paste the player ID.",
            "We delete the records of this ID within 30 days and send you a confirmation."
          ]
        },
        {
          kind: "list",
          items: [
            "Send the ID before you delete the game. The ID lives in the game’s save. Without it we cannot find your records. They are then deleted on their own schedule, as the Privacy Policy says.",
            "If analytics stays on, the game keeps sending data after the deletion.",
            "You can ask for a copy of your data the same way. Write “Copy of my data” in the subject."
          ]
        }
      ]
    },
    {
      id: "android",
      heading: "Delete game data on Android",
      blocks: [
        {
          kind: "steps",
          items: [
            "Open <b>Settings</b> on your phone.",
            "Tap <b>Apps</b>.",
            "Find and tap the game, for example <b>A Memory Missing: Merge Game</b>.",
            "Tap <b>Storage</b>.",
            "Tap <b>Clear storage</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Or uninstall the game: this removes all of its data from your phone. Menu names can differ a little between phones."
        }
      ]
    },
    {
      id: "iphone",
      heading: "Delete game data on iPhone",
      blocks: [
        {
          kind: "steps",
          items: [
            "Touch and hold the game’s icon on the Home Screen.",
            "Tap <b>Remove App</b>.",
            "Tap <b>Delete App</b>, then <b>Delete</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Deleting the app removes all of its data from your iPhone."
        }
      ]
    },
    {
      id: "email",
      heading: "If you wrote to us",
      blocks: [
        {
          kind: "paragraph",
          html: "If you emailed us, we have your email address and your messages. To have them deleted:"
        },
        {
          kind: "steps",
          items: [
            "Write to {email:support} from the address you used before.",
            "Use the subject “Delete my data”.",
            "We delete your messages within 30 days and send you a confirmation."
          ]
        }
      ]
    },
    {
      id: "kept",
      heading: "What is deleted and what is kept",
      blocks: [
        {
          kind: "list",
          items: [
            "The records stored under your player ID on our server: events, purchases, error reports, activity by day. We delete them when you ask, in the game or by email.",
            "Your emails and email address. We delete them when you ask.",
            "Your game progress and settings. You delete them on your device."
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
          html: 'Write to {email:support}. How we handle data is explained in our <a href="{route:privacy}">Privacy Policy</a>.'
        }
      ]
    }
  ]
};
