/**
 * @file Italian «Elimina i tuoi dati», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated. Menu labels are
 * the ones Android and iOS show in Italian. The mail subjects stay in English: «Delete my data», the
 * same as `deleteData.mailSubject` in `locales/it.ts`, and «Copy of my data».
 */
import type { LegalDocument } from "../../types";

/** The Italian «Delete your data» document. */
export const deleteDataIt: LegalDocument = {
  intro: "Questa pagina spiega come eliminare i tuoi dati dai giochi creati da Kitto Studio.",
  inShort: [
    "Non ci sono account, quindi non c’è nessun account da eliminare.",
    "I tuoi progressi e le tue impostazioni si trovano solo sul tuo dispositivo. Puoi eliminarli in autonomia con pochi tocchi.",
    "I dati di analisi del gioco sono conservati sul nostro server sotto un ID giocatore casuale. Per eliminarli, tocca «Elimina i miei dati» nelle impostazioni del gioco oppure inviaci l’ID via email.",
    "Dal gioco, li eliminiamo entro 7 giorni. Via email, li eliminiamo entro 30 giorni e ti inviamo una conferma."
  ],
  sections: [
    {
      id: "what",
      heading: "Cosa abbiamo e cosa non abbiamo",
      blocks: [
        {
          kind: "paragraph",
          html: "I nostri giochi non hanno account. Progressi e impostazioni vengono salvati solo sul tuo dispositivo."
        },
        {
          kind: "paragraph",
          html: 'Sul nostro server abbiamo i dati di analisi inviati dal gioco: statistiche di gioco, acquisti e segnalazioni di errore sotto il tuo ID giocatore casuale. Di cosa si tratta è spiegato nella nostra <a href="{route:privacy}">Informativa sulla privacy</a>.'
        }
      ]
    },
    {
      id: "analytics",
      heading: "Eliminare i dati di analisi",
      blocks: [
        { kind: "paragraph", html: "<b>Nel gioco</b>" },
        {
          kind: "steps",
          items: [
            "Apri il gioco, poi le impostazioni.",
            "Tocca <b>Elimina i miei dati</b>, poi <b>Elimina</b>."
          ]
        },
        {
          kind: "list",
          items: [
            "Il gioco invia la richiesta al nostro server la prossima volta che è online. Eliminiamo le registrazioni del tuo ID giocatore entro 7 giorni dal suo ricevimento.",
            "L’analisi viene disattivata. I tuoi progressi di gioco restano.",
            "Il gioco non invia una conferma. Se ne vuoi una, usa l’email."
          ]
        },
        { kind: "paragraph", html: "<b>Via email</b>" },
        {
          kind: "steps",
          items: [
            "Apri il gioco, poi le impostazioni. Trova il tuo <b>ID giocatore</b> e copialo.",
            "Se non vuoi che vengano raccolti nuovi dati, disattiva l’analisi nello stesso punto.",
            "Scrivi a {email:support} con l’oggetto «Delete my data» e incolla l’ID giocatore.",
            "Eliminiamo le registrazioni di questo ID entro 30 giorni e ti inviamo una conferma."
          ]
        },
        {
          kind: "list",
          items: [
            "Invia l’ID prima di eliminare il gioco. L’ID si trova nel salvataggio del gioco. Senza di esso non possiamo trovare le tue registrazioni. In quel caso vengono eliminate secondo le loro scadenze, come indicato nell’Informativa sulla privacy.",
            "Se l’analisi resta attiva, il gioco continua a inviare dati dopo l’eliminazione.",
            "Puoi chiedere una copia dei tuoi dati allo stesso modo. Scrivi «Copy of my data» nell’oggetto."
          ]
        }
      ]
    },
    {
      id: "android",
      heading: "Eliminare i dati di gioco su Android",
      blocks: [
        {
          kind: "steps",
          items: [
            "Apri <b>Impostazioni</b> sul telefono.",
            "Tocca <b>App</b>.",
            "Trova il gioco e toccalo, ad esempio <b>A Memory Missing: Merge Game</b>.",
            "Tocca <b>Spazio di archiviazione</b>.",
            "Tocca <b>Cancella spazio di archiviazione</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Oppure disinstalla il gioco: in questo modo tutti i suoi dati vengono rimossi dal telefono. I nomi dei menu possono variare leggermente da un telefono all’altro."
        }
      ]
    },
    {
      id: "iphone",
      heading: "Eliminare i dati di gioco su iPhone",
      blocks: [
        {
          kind: "steps",
          items: [
            "Tocca e tieni premuta l’icona del gioco nella schermata Home.",
            "Tocca <b>Rimuovi app</b>.",
            "Tocca <b>Elimina app</b>, poi <b>Elimina</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Se elimini l’app, tutti i suoi dati vengono rimossi dall’iPhone."
        }
      ]
    },
    {
      id: "email",
      heading: "Se ci hai scritto",
      blocks: [
        {
          kind: "paragraph",
          html: "Se ci hai inviato un’email, abbiamo il tuo indirizzo email e i tuoi messaggi. Per farli eliminare:"
        },
        {
          kind: "steps",
          items: [
            "Scrivi a {email:support} dallo stesso indirizzo che hai usato in precedenza.",
            "Usa l’oggetto «Delete my data».",
            "Eliminiamo i tuoi messaggi entro 30 giorni e ti inviamo una conferma."
          ]
        }
      ]
    },
    {
      id: "kept",
      heading: "Cosa viene eliminato e cosa viene conservato",
      blocks: [
        {
          kind: "list",
          items: [
            "Le registrazioni conservate sotto il tuo ID giocatore sul nostro server: eventi, acquisti, segnalazioni di errore, attività giorno per giorno. Le eliminiamo quando ce lo chiedi, nel gioco o via email.",
            "Le tue email e il tuo indirizzo email. Li eliminiamo quando ce lo chiedi.",
            "I progressi e le impostazioni di gioco. Li elimini tu sul tuo dispositivo."
          ]
        }
      ]
    },
    {
      id: "questions",
      heading: "Domande",
      blocks: [
        {
          kind: "paragraph",
          html: 'Scrivi a {email:support}. Come trattiamo i dati è spiegato nella nostra <a href="{route:privacy}">Informativa sulla privacy</a>.'
        }
      ]
    }
  ]
};
