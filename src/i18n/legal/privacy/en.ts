/**
 * @file English «Privacy Policy», the approved prototype text.
 *
 * Rewritten on 2026-12-05 for the game's own analytics (Moku Analytics): what the game sends, the
 * player ID, the switch, retention, Cloudflare. Since 2026-12-06 it also names the deletion from the
 * game settings: within 7 days of the request reaching our server, no confirmation, a new player ID
 * after it. Since 2026-12-12 it names the country the server works out from the request's IP address
 * (country only, the IP not stored).
 *
 * Slots the page fills (see `src/lib/legal.ts`): `{email:support}` becomes the support address link,
 * `{route:deleteData}` the URL of that page in the same locale. The owner's address is final, so
 * the text has no placeholders. A translation keeps every slot exactly as written here.
 */
import type { LegalDocument } from "../../types";

/** The English «Privacy Policy» document. */
export const privacyEn: LegalDocument = {
  intro:
    "This policy explains what happens to your information when you play Kitto games, visit kitto.studio or write to us. The short answer: your progress stays on your device. The game sends us statistics about how it is played and error reports under a random player ID. You can switch this off in the game settings.",
  inShort: [
    "Our games save progress and settings only on your device.",
    "The game sends us gameplay statistics and error reports under a random player ID. It is not your name, your email or your device.",
    "You can switch analytics off in the game settings at any time.",
    "No accounts, no advertising, no tracking across apps. We do not sell or share your data.",
    "If you email us, we use your address only to reply."
  ],
  sections: [
    {
      id: "who",
      heading: "Who we are",
      blocks: [
        {
          kind: "paragraph",
          html: "Kitto Studio is a small family studio. We make puzzle games for phones. Kitto Studio is run by a private individual, Hanna Kucherenko, Calle Ventura Selva González 9, Bungalow 28, 03130 Gran Alacant, Santa Pola (Alicante), Spain. It is responsible for the information described in this policy and is the controller of this data. You can reach us at {email:support}."
        }
      ]
    },
    {
      id: "scope",
      heading: "What this policy covers",
      blocks: [
        { kind: "paragraph", html: "This policy applies to:" },
        {
          kind: "list",
          items: [
            'Our games. Their app IDs start with studio.kitto, for example <span translate="no">studio.kitto.memorymissing</span>. Our first game is A Memory Missing: Merge Game. It is not released yet.',
            "Our website, kitto.studio.",
            "Emails you send to {email:support}."
          ]
        }
      ]
    },
    {
      id: "games",
      heading: "What stays on your device",
      blocks: [
        {
          kind: "paragraph",
          html: "Our games save your progress and settings only on your device. They do not send them to us or to anyone else."
        },
        {
          kind: "list",
          items: [
            "<strong>No accounts.</strong> You never sign up or log in.",
            "<strong>No advertising.</strong> Our games show no ads and do not use your advertising ID.",
            "<strong>No tracking.</strong> We do not follow you across apps, games or websites.",
            "<strong>No data-collecting SDKs.</strong> We do not use third-party SDKs that collect personal data. The analytics is our own and runs on our own server."
          ]
        }
      ]
    },
    {
      id: "analytics",
      heading: "What the game sends us",
      blocks: [
        {
          kind: "paragraph",
          html: 'Our games use Moku Analytics, our own tool. It sends the following to our server at <span translate="no">analytics.kitto.studio</span>:'
        },
        {
          kind: "list",
          items: [
            "<strong>A random player ID.</strong> See the next section.",
            "<strong>How the game is played.</strong> When a session starts and ends, which steps of the game you start, finish or fail, in-game currency you earn and spend, offers you see and open.",
            "<strong>Purchases.</strong> That a purchase was started, completed, failed or cancelled, and which product it was. No price and no payment details.",
            "<strong>Technical data.</strong> The game version, iOS or Android and its version, the device model when the game can read it, the amount of memory, the language of the game, the region set in your device settings, frame rate and memory use.",
            "<strong>Your country.</strong> When the game sends statistics, our server works out your country from the IP address of the request. Only the country, nothing more precise: no city, no area, no coordinates. If you use a VPN, it is the VPN’s country.",
            "<strong>Error reports.</strong> The error type, the error message and the place in our code, the screen you were on, and the last game events before the error."
          ]
        },
        { kind: "paragraph", html: "What we do not collect:" },
        {
          kind: "list",
          items: [
            "Your IP address is not stored. We use it only to work out your country and to limit how many requests come from one address. We do not collect your precise location: no GPS, no city, no street address.",
            "No name, email, phone number, contacts or photos.",
            "No advertising ID and no device ID.",
            "No text that you type. The game has no chat."
          ]
        }
      ]
    },
    {
      id: "player-id",
      heading: "Your player ID",
      blocks: [
        {
          kind: "list",
          items: [
            "The game creates a random player ID the first time it sends analytics. It is 22 random characters.",
            "It is kept in the game’s save on your device. You can see it in the game settings.",
            "It is made for one game only. Another Kitto game has a different ID, and we do not link them.",
            "It is not tied to your device, your name, your email or your advertising ID.",
            "The game replaces it with a new random ID every 13 months. After that we see you as a new player.",
            "If you delete your data in the game settings, this ID is erased. If you later switch analytics on again, the game makes a new random ID."
          ]
        },
        {
          kind: "paragraph",
          html: "The ID does not tell us who you are. But it marks the records of one player, so the law treats these records as personal data."
        }
      ]
    },
    {
      id: "purposes",
      heading: "Why we use this data",
      blocks: [
        { kind: "paragraph", html: "We use the data for three things:" },
        {
          kind: "list",
          items: [
            "to see how the game is played, as statistics, so we can make it better;",
            "to find and fix errors and slow screens;",
            "to see which products are bought."
          ]
        },
        {
          kind: "paragraph",
          html: "Our legal basis is our legitimate interest in making a game that works well (Article 6(1)(f) GDPR). The measurement is limited: only for this game, only for us, and the result is statistics about all players together."
        },
        {
          kind: "paragraph",
          html: "Separately, we check purchases to stop fraud, and we mark a purchase that looks fake. This is not part of the statistics. Our legal basis is our legitimate interest in preventing fraud (Article 6(1)(f) GDPR)."
        },
        {
          kind: "paragraph",
          html: "We do not use the data for advertising. We do not build a profile of you. We do not make automated decisions about you. We do not combine the data with data from other sources."
        },
        {
          kind: "paragraph",
          html: "We open the records of one player only in one case: that player wrote to support and sent us their player ID. We do it because the player asked."
        },
        {
          kind: "paragraph",
          html: "You do not have to give us this data. The game works the same with analytics switched off."
        }
      ]
    },
    {
      id: "opt-out",
      heading: "How to switch analytics off",
      blocks: [
        {
          kind: "paragraph",
          html: "Open the game settings and switch analytics off."
        },
        {
          kind: "list",
          items: [
            "While it is off, the game sends no analytics: no events, no purchases, no error reports.",
            "You can switch it on again at any time. The game then uses the same player ID as before. The exception: if you deleted your data in the game, the ID is new.",
            "The game may still ask our server for the current time. This request carries no player ID, and nothing is stored.",
            "After a purchase, the game still checks it with our server (see “Purchases”). This check carries no player ID."
          ]
        },
        {
          kind: "paragraph",
          html: "This switch is how you object to the analytics. You do not need to write to us or give a reason."
        }
      ]
    },
    {
      id: "retention",
      heading: "How long we keep it",
      blocks: [
        {
          kind: "list",
          items: [
            "Detailed records, the events and error reports as the game sent them: up to 30 days.",
            "Your activity by day: 32 days.",
            "One line for your player ID (first day, last month, game version, platform, country): until 13 months after the last month you played with that ID. It is never kept longer than 25 months after your first day with that ID.",
            "A record of a purchase check is deleted 30 days after the purchase.",
            "Statistics about all players together do not contain your player ID. We keep them without a time limit."
          ]
        }
      ]
    },
    {
      id: "recipients",
      heading: "Who receives the data",
      blocks: [
        {
          kind: "paragraph",
          html: 'Our server and its database run on Cloudflare, on our own account. Cloudflare processes the data for us and on our instructions. The database is stored in the European Union. Requests travel through Cloudflare’s network, which works worldwide. For transfers outside the EU, Cloudflare relies on the EU-U.S. Data Privacy Framework and standard contractual clauses. The clauses are part of the <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noopener">Cloudflare Data Processing Addendum</a>. Read the <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare Privacy Policy</a>.'
        },
        {
          kind: "paragraph",
          html: "Nobody else receives the data. No advertising networks, no analytics companies, no data brokers. We do not sell your data and do not share it."
        }
      ]
    },
    {
      id: "purchases",
      heading: "Purchases",
      blocks: [
        {
          kind: "paragraph",
          html: "If a game offers purchases, the Apple App Store or Google Play processes them under their own terms. We never receive your payment details."
        },
        {
          kind: "paragraph",
          html: "After a purchase, the game sends the purchase confirmation it got from the store to our server. Our server checks it with Apple or Google, to spot fake purchases. This check carries no player ID. We store a scrambled form of the purchase number, the product, the result of the check and the day. This record is not linked to your player ID, so a deletion by player ID does not remove it. We do not store the confirmation itself, and we do not store any store account data."
        },
        {
          kind: "paragraph",
          html: 'To learn how Apple and Google handle your data, read the <a href="https://www.apple.com/legal/privacy/" rel="noopener">Apple Privacy Policy</a> and the <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>.'
        }
      ]
    },
    {
      id: "email",
      heading: "When you write to us",
      blocks: [
        {
          kind: "paragraph",
          html: "If you email {email:support}, we receive your email address and your message. We use them only to reply to you. Our legal basis is our legitimate interest in answering people who write to us (Article 6(1)(f) GDPR)."
        },
        {
          kind: "paragraph",
          html: "We keep them only as long as we need to help you. We delete them when you ask."
        },
        {
          kind: "paragraph",
          html: "If you send us your player ID, we use it only to find your records and to do what you asked. Your email is then linked to that ID in our mailbox until the email is deleted."
        }
      ]
    },
    {
      id: "website",
      heading: "Our website",
      blocks: [
        {
          kind: "paragraph",
          html: "kitto.studio is a static website. It uses no cookies and no analytics."
        },
        {
          kind: "paragraph",
          html: "It remembers your theme and language choice in your browser’s local storage. This stays in your browser, and we cannot see it. You can clear it at any time in your browser settings."
        },
        {
          kind: "paragraph",
          html: 'Our hosting provider, Cloudflare, may process technical data such as IP addresses in server logs, to keep the site secure and deliver it to you. Read the <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare Privacy Policy</a>.'
        }
      ]
    },
    {
      id: "children",
      heading: "Children",
      blocks: [
        {
          kind: "paragraph",
          html: "Our games are meant for players aged 13 and over. They are not directed at children under 13, and we do not knowingly collect personal data from children."
        }
      ]
    },
    {
      id: "rights",
      heading: "Your rights",
      blocks: [
        {
          kind: "paragraph",
          html: "Depending on where you live, for example under the GDPR, the UK GDPR or the CCPA, you have the right to:"
        },
        {
          kind: "list",
          items: [
            "access the personal data we hold about you and get a copy;",
            "correct it;",
            "have it deleted;",
            "receive your data in a portable format, where the law gives this right;",
            "object to how we use it, or ask us to limit it;",
            'complain to a data protection supervisory authority. In Spain this is the Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).'
          ]
        },
        { kind: "paragraph", html: "How to use them:" },
        {
          kind: "list",
          items: [
            "<strong>To object:</strong> switch analytics off in the game settings.",
            "<strong>To delete:</strong> open the game settings and tap “Delete my data”. The game sends the request to our server the next time it is online and switches analytics off. We delete the records of your player ID within 7 days of receiving the request. The game does not send a confirmation. If you want one, write to us instead.",
            '<strong>To get a copy, or to delete by email:</strong> write to {email:support} and include your player ID. You find it in the game settings. We answer within 30 days. The steps are on <a href="{route:deleteData}">Delete your data</a>.',
            "We can find your game records only by the player ID. Without it we cannot tell which records are yours.",
            "We ask for nothing else: no form, no account, no documents."
          ]
        }
      ]
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      blocks: [
        {
          kind: "paragraph",
          html: "If we change this policy, we update this page and the “Last updated” date at the top."
        }
      ]
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [{ kind: "paragraph", html: "Questions about privacy? Write to {email:support}." }]
    }
  ]
};
