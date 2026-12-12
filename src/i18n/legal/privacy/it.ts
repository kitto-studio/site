/**
 * @file Italian «Informativa sulla privacy», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated.
 * Since 2026-12-12 it names the country the server works out from the request's IP address (country only, the IP not stored).
 */
import type { LegalDocument } from "../../types";

/** The Italian «Privacy Policy» document. */
export const privacyIt: LegalDocument = {
  intro:
    "Questa informativa spiega cosa succede alle tue informazioni quando giochi ai giochi Kitto, visiti kitto.studio o ci scrivi. In breve: i tuoi progressi restano sul tuo dispositivo. Il gioco ci invia statistiche su come viene giocato e segnalazioni di errore associate a un ID giocatore casuale. Puoi disattivare questo invio nelle impostazioni del gioco.",
  inShort: [
    "I nostri giochi salvano progressi e impostazioni solo sul tuo dispositivo.",
    "Il gioco ci invia statistiche di gioco e segnalazioni di errore associate a un ID giocatore casuale. Non è il tuo nome, la tua email o il tuo dispositivo.",
    "Puoi disattivare l’analisi nelle impostazioni del gioco in qualsiasi momento.",
    "Niente account, niente pubblicità, niente tracciamento tra app. Non vendiamo né condividiamo i tuoi dati.",
    "Se ci scrivi, usiamo il tuo indirizzo solo per risponderti."
  ],
  sections: [
    {
      id: "who",
      heading: "Chi siamo",
      blocks: [
        {
          kind: "paragraph",
          html: "Kitto Studio è un piccolo studio di famiglia. Creiamo giochi rompicapo per smartphone. Kitto Studio è gestito da una persona fisica, Hanna Kucherenko, Calle Ventura Selva González 9, Bungalow 28, 03130 Gran Alacant, Santa Pola (Alicante), Spagna, che è responsabile delle informazioni descritte in questa informativa ed è titolare del trattamento di questi dati. Puoi contattarci all’indirizzo {email:support}."
        }
      ]
    },
    {
      id: "scope",
      heading: "A cosa si applica questa informativa",
      blocks: [
        { kind: "paragraph", html: "Questa informativa si applica a:" },
        {
          kind: "list",
          items: [
            'I nostri giochi. I loro ID app iniziano con studio.kitto, ad esempio <span translate="no">studio.kitto.memorymissing</span>. Il nostro primo gioco è A Memory Missing: Merge Game. Non è ancora uscito.',
            "Il nostro sito web, kitto.studio.",
            "Le email che invii a {email:support}."
          ]
        }
      ]
    },
    {
      id: "games",
      heading: "Cosa resta sul tuo dispositivo",
      blocks: [
        {
          kind: "paragraph",
          html: "I nostri giochi salvano progressi e impostazioni solo sul tuo dispositivo. Non li inviano né a noi né a nessun altro."
        },
        {
          kind: "list",
          items: [
            "<strong>Niente account.</strong> Non devi mai registrarti né accedere.",
            "<strong>Niente pubblicità.</strong> I nostri giochi non mostrano annunci e non usano il tuo ID pubblicitario.",
            "<strong>Niente tracciamento.</strong> Non ti seguiamo tra app, giochi o siti web.",
            "<strong>Niente SDK che raccolgono dati.</strong> Non usiamo SDK di terze parti che raccolgono dati personali. L’analisi è nostra e funziona sul nostro server."
          ]
        }
      ]
    },
    {
      id: "analytics",
      heading: "Cosa ci invia il gioco",
      blocks: [
        {
          kind: "paragraph",
          html: 'I nostri giochi usano Moku Analytics, un nostro strumento. Invia al nostro server, all’indirizzo <span translate="no">analytics.kitto.studio</span>, quanto segue:'
        },
        {
          kind: "list",
          items: [
            "<strong>Un ID giocatore casuale.</strong> Vedi la sezione successiva.",
            "<strong>Come viene giocato il gioco.</strong> Quando una sessione inizia e finisce, quali passaggi del gioco inizi, completi o fallisci, la valuta di gioco che guadagni e spendi, le offerte che vedi e apri.",
            "<strong>Acquisti.</strong> Che un acquisto è stato avviato, completato, non riuscito o annullato e di quale prodotto si trattava. Nessun prezzo e nessun dato di pagamento.",
            "<strong>Dati tecnici.</strong> La versione del gioco, iOS o Android e la relativa versione, il modello del dispositivo quando il gioco può leggerlo, la quantità di memoria, la lingua del gioco, la regione impostata nelle impostazioni del dispositivo, la frequenza dei fotogrammi e l’uso della memoria.",
            "<strong>Il tuo paese.</strong> Quando il gioco invia statistiche, il nostro server ricava il tuo paese dall’indirizzo IP della richiesta. Solo il paese, niente di più preciso: nessuna città, nessuna zona, nessuna coordinata. Se usi una VPN, è il paese della VPN.",
            "<strong>Segnalazioni di errore.</strong> Il tipo di errore, il messaggio di errore e il punto nel nostro codice, la schermata in cui ti trovavi e gli ultimi eventi di gioco prima dell’errore."
          ]
        },
        { kind: "paragraph", html: "Cosa non raccogliamo:" },
        {
          kind: "list",
          items: [
            "Il tuo indirizzo IP non viene memorizzato. Lo usiamo solo per ricavare il tuo paese e per limitare quante richieste arrivano da un solo indirizzo. Non raccogliamo la tua posizione precisa: niente GPS, nessuna città, nessun indirizzo di casa.",
            "Niente nome, email, numero di telefono, contatti o foto.",
            "Niente ID pubblicitario e niente ID del dispositivo.",
            "Nessun testo che scrivi. Il gioco non ha una chat."
          ]
        }
      ]
    },
    {
      id: "player-id",
      heading: "Il tuo ID giocatore",
      blocks: [
        {
          kind: "list",
          items: [
            "Il gioco crea un ID giocatore casuale la prima volta che invia dati di analisi. È composto da 22 caratteri casuali.",
            "È conservato nel salvataggio del gioco sul tuo dispositivo. Puoi vederlo nelle impostazioni del gioco.",
            "È creato per un solo gioco. Un altro gioco Kitto ha un ID diverso e non li colleghiamo.",
            "Non è legato al tuo dispositivo, al tuo nome, alla tua email o al tuo ID pubblicitario.",
            "Il gioco lo sostituisce con un nuovo ID casuale ogni 13 mesi. Da quel momento ti vediamo come un nuovo giocatore.",
            "Se elimini i tuoi dati nelle impostazioni del gioco, questo ID viene cancellato. Se in seguito riattivi l’analisi, il gioco crea un nuovo ID casuale."
          ]
        },
        {
          kind: "paragraph",
          html: "L’ID non ci dice chi sei. Però contrassegna le registrazioni di un singolo giocatore, quindi la legge considera queste registrazioni dati personali."
        }
      ]
    },
    {
      id: "purposes",
      heading: "Perché usiamo questi dati",
      blocks: [
        { kind: "paragraph", html: "Usiamo i dati per tre cose:" },
        {
          kind: "list",
          items: [
            "vedere come viene giocato il gioco, sotto forma di statistiche, per poterlo migliorare;",
            "trovare e correggere errori e schermate lente;",
            "vedere quali prodotti vengono acquistati."
          ]
        },
        {
          kind: "paragraph",
          html: "La nostra base giuridica è il nostro legittimo interesse a realizzare un gioco che funzioni bene (articolo 6, paragrafo 1, lettera f), del GDPR). La misurazione è limitata: solo per questo gioco, solo per noi, e il risultato sono statistiche su tutti i giocatori insieme."
        },
        {
          kind: "paragraph",
          html: "Separatamente, verifichiamo gli acquisti per fermare le frodi e contrassegniamo un acquisto che sembra falso. Questo non fa parte delle statistiche. La nostra base giuridica è il nostro legittimo interesse a prevenire le frodi (articolo 6, paragrafo 1, lettera f), del GDPR)."
        },
        {
          kind: "paragraph",
          html: "Non usiamo i dati per la pubblicità. Non creiamo un tuo profilo. Non prendiamo decisioni automatizzate su di te. Non combiniamo i dati con dati provenienti da altre fonti."
        },
        {
          kind: "paragraph",
          html: "Apriamo le registrazioni di un singolo giocatore in un solo caso: quel giocatore ha scritto all’assistenza e ci ha inviato il suo ID giocatore. Lo facciamo perché il giocatore lo ha chiesto."
        },
        {
          kind: "paragraph",
          html: "Non hai l’obbligo di fornirci questi dati. Il gioco funziona allo stesso modo con l’analisi disattivata."
        }
      ]
    },
    {
      id: "opt-out",
      heading: "Come disattivare l’analisi",
      blocks: [
        {
          kind: "paragraph",
          html: "Apri le impostazioni del gioco e disattiva l’analisi."
        },
        {
          kind: "list",
          items: [
            "Finché è disattivata, il gioco non invia dati di analisi: niente eventi, niente acquisti, niente segnalazioni di errore.",
            "Puoi riattivarla in qualsiasi momento. Il gioco usa allora lo stesso ID giocatore di prima. L’eccezione: se hai eliminato i tuoi dati nel gioco, l’ID è nuovo.",
            "Il gioco può comunque chiedere l’ora attuale al nostro server. Questa richiesta non contiene alcun ID giocatore e non viene memorizzato nulla.",
            "Dopo un acquisto, il gioco lo verifica comunque con il nostro server (vedi «Acquisti»). Questa verifica non contiene alcun ID giocatore."
          ]
        },
        {
          kind: "paragraph",
          html: "Questo interruttore è il modo in cui ti opponi all’analisi. Non devi scriverci né indicare un motivo."
        }
      ]
    },
    {
      id: "retention",
      heading: "Per quanto tempo li conserviamo",
      blocks: [
        {
          kind: "list",
          items: [
            "Registrazioni dettagliate, cioè gli eventi e le segnalazioni di errore così come li ha inviati il gioco: fino a 30 giorni.",
            "La tua attività giorno per giorno: 32 giorni.",
            "Una riga per il tuo ID giocatore (primo giorno, ultimo mese, versione del gioco, piattaforma, paese): per 13 mesi dopo l’ultimo mese in cui hai giocato con quell’ID. Non viene mai conservata per più di 25 mesi dal tuo primo giorno con quell’ID.",
            "La registrazione della verifica di un acquisto viene eliminata 30 giorni dopo l’acquisto.",
            "Le statistiche su tutti i giocatori insieme non contengono il tuo ID giocatore. Le conserviamo senza limiti di tempo."
          ]
        }
      ]
    },
    {
      id: "recipients",
      heading: "Chi riceve i dati",
      blocks: [
        {
          kind: "paragraph",
          html: 'Il nostro server e il suo database funzionano su Cloudflare, con un nostro account. Cloudflare tratta i dati per nostro conto e secondo le nostre istruzioni. Il database è conservato nell’Unione europea. Le richieste passano attraverso la rete di Cloudflare, che opera in tutto il mondo. Per i trasferimenti fuori dall’UE, Cloudflare si basa sull’EU-U.S. Data Privacy Framework (quadro UE-USA per la protezione dei dati personali) e sulle clausole contrattuali tipo. Le clausole fanno parte del <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noopener">Cloudflare Data Processing Addendum</a>. Leggi l’<a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Informativa sulla privacy di Cloudflare</a>.'
        },
        {
          kind: "paragraph",
          html: "Nessun altro riceve i dati. Niente reti pubblicitarie, niente società di analisi, niente broker di dati. Non vendiamo i tuoi dati e non li condividiamo."
        }
      ]
    },
    {
      id: "purchases",
      heading: "Acquisti",
      blocks: [
        {
          kind: "paragraph",
          html: "Se un gioco offre acquisti, questi vengono elaborati dall’App Store di Apple o da Google Play secondo i rispettivi termini. Non riceviamo mai i tuoi dati di pagamento."
        },
        {
          kind: "paragraph",
          html: "Dopo un acquisto, il gioco invia al nostro server la conferma d’acquisto ricevuta dallo store. Il nostro server la verifica con Apple o Google, per individuare gli acquisti falsi. Questa verifica non contiene alcun ID giocatore. Memorizziamo una forma offuscata del numero d’acquisto, il prodotto, il risultato della verifica e il giorno. Questa registrazione non è collegata al tuo ID giocatore, quindi un’eliminazione tramite ID giocatore non la rimuove. Non memorizziamo la conferma stessa e non memorizziamo alcun dato dell’account dello store."
        },
        {
          kind: "paragraph",
          html: 'Per sapere come Apple e Google trattano i tuoi dati, leggi l’<a href="https://www.apple.com/legal/privacy/" rel="noopener">Informativa sulla privacy di Apple</a> e le <a href="https://policies.google.com/privacy" rel="noopener">Norme sulla privacy di Google</a>.'
        }
      ]
    },
    {
      id: "email",
      heading: "Quando ci scrivi",
      blocks: [
        {
          kind: "paragraph",
          html: "Se scrivi a {email:support}, riceviamo il tuo indirizzo email e il tuo messaggio. Li usiamo solo per risponderti. La nostra base giuridica è il nostro legittimo interesse a rispondere alle persone che ci scrivono (articolo 6, paragrafo 1, lettera f), del GDPR)."
        },
        {
          kind: "paragraph",
          html: "Li conserviamo solo per il tempo necessario ad aiutarti. Li eliminiamo quando ce lo chiedi."
        },
        {
          kind: "paragraph",
          html: "Se ci invii il tuo ID giocatore, lo usiamo solo per trovare le tue registrazioni e per fare ciò che hai chiesto. La tua email è quindi collegata a quell’ID nella nostra casella di posta finché l’email non viene eliminata."
        }
      ]
    },
    {
      id: "website",
      heading: "Il nostro sito web",
      blocks: [
        {
          kind: "paragraph",
          html: "kitto.studio è un sito web statico. Non usa cookie né strumenti di analisi."
        },
        {
          kind: "paragraph",
          html: "Ricorda il tema e la lingua che scegli nella memoria locale (local storage) del tuo browser. Questa informazione resta nel tuo browser e noi non possiamo vederla. Puoi cancellarla in qualsiasi momento dalle impostazioni del browser."
        },
        {
          kind: "paragraph",
          html: 'Il nostro fornitore di hosting, Cloudflare, può trattare dati tecnici, come gli indirizzi IP, nei log del server, per mantenere il sito sicuro e fartelo arrivare. Leggi l’<a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Informativa sulla privacy di Cloudflare</a>.'
        }
      ]
    },
    {
      id: "children",
      heading: "Minori",
      blocks: [
        {
          kind: "paragraph",
          html: "I nostri giochi sono pensati per giocatori dai 13 anni in su. Non sono rivolti a minori di 13 anni e non raccogliamo consapevolmente dati personali di minori."
        }
      ]
    },
    {
      id: "rights",
      heading: "I tuoi diritti",
      blocks: [
        {
          kind: "paragraph",
          html: "A seconda di dove vivi, ad esempio ai sensi del GDPR, dello UK GDPR o del CCPA, hai il diritto di:"
        },
        {
          kind: "list",
          items: [
            "accedere ai dati personali che conserviamo su di te e ottenerne una copia;",
            "rettificarli;",
            "ottenerne la cancellazione;",
            "ricevere i tuoi dati in un formato portabile, dove la legge dà questo diritto;",
            "opporti al modo in cui li usiamo o chiederci di limitarlo;",
            'proporre reclamo a un’autorità di controllo per la protezione dei dati. In Spagna è l’Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).'
          ]
        },
        { kind: "paragraph", html: "Come esercitarli:" },
        {
          kind: "list",
          items: [
            "<strong>Per opporti:</strong> disattiva l’analisi nelle impostazioni del gioco.",
            "<strong>Per eliminare i dati:</strong> apri le impostazioni del gioco e tocca «Elimina i miei dati». Il gioco invia la richiesta al nostro server la prossima volta che è online e disattiva l’analisi. Eliminiamo le registrazioni del tuo ID giocatore entro 7 giorni dal ricevimento della richiesta. Il gioco non invia una conferma. Se ne vuoi una, in alternativa scrivici.",
            '<strong>Per ottenere una copia o per eliminare i dati via email:</strong> scrivi a {email:support} e indica il tuo ID giocatore. Lo trovi nelle impostazioni del gioco. Rispondiamo entro 30 giorni. I passaggi sono nella pagina <a href="{route:deleteData}">Elimina i tuoi dati</a>.',
            "Possiamo trovare le tue registrazioni di gioco solo tramite l’ID giocatore. Senza di esso non possiamo sapere quali registrazioni sono tue.",
            "Non chiediamo nient’altro: nessun modulo, nessun account, nessun documento."
          ]
        }
      ]
    },
    {
      id: "changes",
      heading: "Modifiche a questa informativa",
      blocks: [
        {
          kind: "paragraph",
          html: "Se modifichiamo questa informativa, aggiorniamo questa pagina e la data di «Ultimo aggiornamento» in alto."
        }
      ]
    },
    {
      id: "contact",
      heading: "Contatti",
      blocks: [{ kind: "paragraph", html: "Domande sulla privacy? Scrivi a {email:support}." }]
    }
  ]
};
