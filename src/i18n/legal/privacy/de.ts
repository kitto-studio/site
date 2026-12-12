/**
 * @file German «Datenschutzerklärung», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated. The text says
 * «du», the same as the rest of the German site. Since 2026-12-12 it names the country the server
 * works out from the request's IP address (country only, the IP not stored).
 */
import type { LegalDocument } from "../../types";

/** The German «Privacy Policy» document. */
export const privacyDe: LegalDocument = {
  intro:
    "Diese Erklärung beschreibt, was mit deinen Informationen passiert, wenn du Spiele von Kitto spielst, kitto.studio besuchst oder uns schreibst. Kurz gesagt: Dein Fortschritt bleibt auf deinem Gerät. Das Spiel sendet uns Statistiken darüber, wie es gespielt wird, und Fehlerberichte unter einer zufälligen Spieler-ID. Du kannst das in den Einstellungen des Spiels ausschalten.",
  inShort: [
    "Unsere Spiele speichern Fortschritt und Einstellungen nur auf deinem Gerät.",
    "Das Spiel sendet uns Spielstatistiken und Fehlerberichte unter einer zufälligen Spieler-ID. Sie ist nicht dein Name, nicht deine E-Mail-Adresse und nicht dein Gerät.",
    "Du kannst die Analyse jederzeit in den Einstellungen des Spiels ausschalten.",
    "Keine Konten, keine Werbung, kein Tracking über Apps hinweg. Wir verkaufen deine Daten nicht und geben sie nicht weiter.",
    "Wenn du uns schreibst, nutzen wir deine Adresse nur, um dir zu antworten."
  ],
  sections: [
    {
      id: "who",
      heading: "Wer wir sind",
      blocks: [
        {
          kind: "paragraph",
          html: "Kitto Studio ist ein kleines Familienstudio. Wir machen Puzzlespiele fürs Handy. Kitto Studio wird von einer Privatperson betrieben: Hanna Kucherenko, Calle Ventura Selva González 9, Bungalow 28, 03130 Gran Alacant, Santa Pola (Alicante), Spanien. Sie ist für die in dieser Erklärung beschriebenen Informationen verantwortlich und ist die Verantwortliche für die Verarbeitung dieser Daten. Du erreichst uns unter {email:support}."
        }
      ]
    },
    {
      id: "scope",
      heading: "Wofür diese Erklärung gilt",
      blocks: [
        { kind: "paragraph", html: "Diese Erklärung gilt für:" },
        {
          kind: "list",
          items: [
            'Unsere Spiele. Ihre App-IDs beginnen mit studio.kitto, zum Beispiel <span translate="no">studio.kitto.memorymissing</span>. Unser erstes Spiel ist A Memory Missing: Merge Game. Es ist noch nicht erschienen.',
            "Unsere Website, kitto.studio.",
            "E-Mails, die du an {email:support} schickst."
          ]
        }
      ]
    },
    {
      id: "games",
      heading: "Was auf deinem Gerät bleibt",
      blocks: [
        {
          kind: "paragraph",
          html: "Unsere Spiele speichern deinen Fortschritt und deine Einstellungen nur auf deinem Gerät. Sie senden sie weder an uns noch an andere."
        },
        {
          kind: "list",
          items: [
            "<strong>Keine Konten.</strong> Du musst dich nie registrieren oder anmelden.",
            "<strong>Keine Werbung.</strong> Unsere Spiele zeigen keine Anzeigen und nutzen deine Werbe-ID nicht.",
            "<strong>Kein Tracking.</strong> Wir verfolgen dich nicht über Apps, Spiele oder Websites hinweg.",
            "<strong>Keine datensammelnden SDKs.</strong> Wir nutzen keine SDKs von Drittanbietern, die personenbezogene Daten erheben. Die Analyse ist unsere eigene und läuft auf unserem eigenen Server."
          ]
        }
      ]
    },
    {
      id: "analytics",
      heading: "Was das Spiel uns sendet",
      blocks: [
        {
          kind: "paragraph",
          html: 'Unsere Spiele nutzen Moku Analytics, unser eigenes Werkzeug. Es sendet Folgendes an unseren Server unter <span translate="no">analytics.kitto.studio</span>:'
        },
        {
          kind: "list",
          items: [
            "<strong>Eine zufällige Spieler-ID.</strong> Siehe den nächsten Abschnitt.",
            "<strong>Wie das Spiel gespielt wird.</strong> Wann eine Sitzung beginnt und endet, welche Schritte des Spiels du beginnst, abschließt oder nicht schaffst, Spielwährung, die du verdienst und ausgibst, Angebote, die du siehst und öffnest.",
            "<strong>Käufe.</strong> Dass ein Kauf begonnen, abgeschlossen oder abgebrochen wurde oder fehlgeschlagen ist und welches Produkt es war. Kein Preis und keine Zahlungsdaten.",
            "<strong>Technische Daten.</strong> Die Version des Spiels, iOS oder Android und dessen Version, das Gerätemodell, wenn das Spiel es auslesen kann, die Größe des Arbeitsspeichers, die Sprache des Spiels, die Region aus den Einstellungen deines Geräts, Bildrate und Speichernutzung.",
            "<strong>Dein Land.</strong> Wenn das Spiel Statistiken sendet, ermittelt unser Server dein Land anhand der IP-Adresse der Anfrage. Nur das Land, nichts Genaueres: keine Stadt, kein Gebiet, keine Koordinaten. Wenn du ein VPN nutzt, ist es das Land des VPN.",
            "<strong>Fehlerberichte.</strong> Die Art des Fehlers, die Fehlermeldung und die Stelle in unserem Code, der Bildschirm, auf dem du warst, und die letzten Spielereignisse vor dem Fehler."
          ]
        },
        { kind: "paragraph", html: "Was wir nicht erheben:" },
        {
          kind: "list",
          items: [
            "Deine IP-Adresse wird nicht gespeichert. Wir nutzen sie nur, um dein Land zu ermitteln und um zu begrenzen, wie viele Anfragen von einer Adresse kommen. Wir erheben deinen genauen Standort nicht: kein GPS, keine Stadt, keine Straßenadresse.",
            "Kein Name, keine E-Mail-Adresse, keine Telefonnummer, keine Kontakte, keine Fotos.",
            "Keine Werbe-ID und keine Geräte-ID.",
            "Kein Text, den du eintippst. Das Spiel hat keinen Chat."
          ]
        }
      ]
    },
    {
      id: "player-id",
      heading: "Deine Spieler-ID",
      blocks: [
        {
          kind: "list",
          items: [
            "Das Spiel erzeugt eine zufällige Spieler-ID, wenn es zum ersten Mal Analysedaten sendet. Sie besteht aus 22 zufälligen Zeichen.",
            "Sie liegt im Spielstand auf deinem Gerät. Du kannst sie in den Einstellungen des Spiels sehen.",
            "Sie gilt nur für ein Spiel. Ein anderes Spiel von Kitto hat eine andere ID, und wir verknüpfen die beiden nicht.",
            "Sie ist nicht an dein Gerät, deinen Namen, deine E-Mail-Adresse oder deine Werbe-ID gebunden.",
            "Das Spiel ersetzt sie alle 13 Monate durch eine neue zufällige ID. Danach sehen wir dich als neue Spielerin oder neuen Spieler.",
            "Wenn du deine Daten in den Einstellungen des Spiels löschst, wird diese ID gelöscht. Wenn du die Analyse später wieder einschaltest, erzeugt das Spiel eine neue zufällige ID."
          ]
        },
        {
          kind: "paragraph",
          html: "Die ID sagt uns nicht, wer du bist. Aber sie kennzeichnet die Datensätze einer einzelnen Spielerin oder eines einzelnen Spielers. Deshalb behandelt das Gesetz diese Datensätze als personenbezogene Daten."
        }
      ]
    },
    {
      id: "purposes",
      heading: "Warum wir diese Daten nutzen",
      blocks: [
        { kind: "paragraph", html: "Wir nutzen die Daten für drei Dinge:" },
        {
          kind: "list",
          items: [
            "um als Statistik zu sehen, wie das Spiel gespielt wird, damit wir es besser machen können;",
            "um Fehler und langsame Bildschirme zu finden und zu beheben;",
            "um zu sehen, welche Produkte gekauft werden."
          ]
        },
        {
          kind: "paragraph",
          html: "Unsere Rechtsgrundlage ist unser berechtigtes Interesse daran, ein Spiel zu machen, das gut funktioniert (Art. 6 Abs. 1 Buchst. f DSGVO). Die Messung ist begrenzt: nur für dieses Spiel, nur für uns, und das Ergebnis sind Statistiken über alle Spielerinnen und Spieler zusammen."
        },
        {
          kind: "paragraph",
          html: "Getrennt davon prüfen wir Käufe, um Betrug zu stoppen, und wir markieren einen Kauf, der gefälscht aussieht. Das ist nicht Teil der Statistik. Unsere Rechtsgrundlage ist unser berechtigtes Interesse daran, Betrug zu verhindern (Art. 6 Abs. 1 Buchst. f DSGVO)."
        },
        {
          kind: "paragraph",
          html: "Wir nutzen die Daten nicht für Werbung. Wir erstellen kein Profil von dir. Wir treffen keine automatisierten Entscheidungen über dich. Wir führen die Daten nicht mit Daten aus anderen Quellen zusammen."
        },
        {
          kind: "paragraph",
          html: "Wir öffnen die Datensätze einer einzelnen Spielerin oder eines einzelnen Spielers nur in einem Fall: Diese Person hat an den Support geschrieben und uns ihre Spieler-ID geschickt. Wir tun das, weil die Person darum gebeten hat."
        },
        {
          kind: "paragraph",
          html: "Du musst uns diese Daten nicht geben. Das Spiel funktioniert mit ausgeschalteter Analyse genauso."
        }
      ]
    },
    {
      id: "opt-out",
      heading: "So schaltest du die Analyse aus",
      blocks: [
        {
          kind: "paragraph",
          html: "Öffne die Einstellungen des Spiels und schalte die Analyse aus."
        },
        {
          kind: "list",
          items: [
            "Solange sie aus ist, sendet das Spiel keine Analysedaten: keine Ereignisse, keine Käufe, keine Fehlerberichte.",
            "Du kannst sie jederzeit wieder einschalten. Das Spiel nutzt dann dieselbe Spieler-ID wie vorher. Die Ausnahme: Wenn du deine Daten im Spiel gelöscht hast, ist die ID neu.",
            "Das Spiel kann unseren Server weiterhin nach der aktuellen Uhrzeit fragen. Diese Anfrage enthält keine Spieler-ID, und es wird nichts gespeichert.",
            "Nach einem Kauf prüft das Spiel ihn weiterhin bei unserem Server (siehe „Käufe“). Diese Prüfung enthält keine Spieler-ID."
          ]
        },
        {
          kind: "paragraph",
          html: "Mit diesem Schalter widersprichst du der Analyse. Du musst uns nicht schreiben und keinen Grund nennen."
        }
      ]
    },
    {
      id: "retention",
      heading: "Wie lange wir sie aufbewahren",
      blocks: [
        {
          kind: "list",
          items: [
            "Detaillierte Datensätze, also die Ereignisse und Fehlerberichte, wie das Spiel sie gesendet hat: bis zu 30 Tage.",
            "Deine Aktivität nach Tagen: 32 Tage.",
            "Eine Zeile für deine Spieler-ID (erster Tag, letzter Monat, Version des Spiels, Plattform, Land): bis 13 Monate nach dem letzten Monat, in dem du mit dieser ID gespielt hast. Sie wird nie länger als 25 Monate nach deinem ersten Tag mit dieser ID aufbewahrt.",
            "Der Datensatz über die Prüfung eines Kaufs wird 30 Tage nach dem Kauf gelöscht.",
            "Statistiken über alle Spielerinnen und Spieler zusammen enthalten deine Spieler-ID nicht. Wir bewahren sie ohne zeitliche Begrenzung auf."
          ]
        }
      ]
    },
    {
      id: "recipients",
      heading: "Wer die Daten erhält",
      blocks: [
        {
          kind: "paragraph",
          html: 'Unser Server und seine Datenbank laufen bei Cloudflare, in unserem eigenen Konto. Cloudflare verarbeitet die Daten für uns und nach unseren Weisungen. Die Datenbank wird in der Europäischen Union gespeichert. Anfragen laufen über das Netzwerk von Cloudflare, das weltweit arbeitet. Für Übermittlungen außerhalb der EU stützt sich Cloudflare auf das EU-U.S. Data Privacy Framework und auf Standardvertragsklauseln. Die Klauseln sind Teil des <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noopener">Cloudflare Data Processing Addendum</a>. Lies dazu die <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Datenschutzrichtlinie von Cloudflare</a>.'
        },
        {
          kind: "paragraph",
          html: "Niemand sonst erhält die Daten. Keine Werbenetzwerke, keine Analysefirmen, keine Datenhändler. Wir verkaufen deine Daten nicht und geben sie nicht weiter."
        }
      ]
    },
    {
      id: "purchases",
      heading: "Käufe",
      blocks: [
        {
          kind: "paragraph",
          html: "Wenn ein Spiel Käufe anbietet, wickelt der Apple App Store oder Google Play sie nach eigenen Bedingungen ab. Wir erhalten nie deine Zahlungsdaten."
        },
        {
          kind: "paragraph",
          html: "Nach einem Kauf sendet das Spiel die Kaufbestätigung, die es vom Store bekommen hat, an unseren Server. Unser Server prüft sie bei Apple oder Google, um gefälschte Käufe zu erkennen. Diese Prüfung enthält keine Spieler-ID. Wir speichern eine unkenntlich gemachte Form der Kaufnummer, das Produkt, das Ergebnis der Prüfung und den Tag. Dieser Datensatz ist nicht mit deiner Spieler-ID verknüpft, deshalb entfernt eine Löschung über die Spieler-ID ihn nicht. Die Bestätigung selbst speichern wir nicht, und wir speichern keine Daten deines Store-Kontos."
        },
        {
          kind: "paragraph",
          html: 'Wie Apple und Google mit deinen Daten umgehen, erfährst du in der <a href="https://www.apple.com/legal/privacy/" rel="noopener">Datenschutzrichtlinie von Apple</a> und der <a href="https://policies.google.com/privacy" rel="noopener">Datenschutzerklärung von Google</a>.'
        }
      ]
    },
    {
      id: "email",
      heading: "Wenn du uns schreibst",
      blocks: [
        {
          kind: "paragraph",
          html: "Wenn du an {email:support} schreibst, erhalten wir deine E-Mail-Adresse und deine Nachricht. Wir nutzen sie nur, um dir zu antworten. Unsere Rechtsgrundlage ist unser berechtigtes Interesse daran, Menschen zu antworten, die uns schreiben (Art. 6 Abs. 1 Buchst. f DSGVO)."
        },
        {
          kind: "paragraph",
          html: "Wir bewahren sie nur so lange auf, wie wir sie brauchen, um dir zu helfen. Auf deinen Wunsch löschen wir sie."
        },
        {
          kind: "paragraph",
          html: "Wenn du uns deine Spieler-ID schickst, nutzen wir sie nur, um deine Datensätze zu finden und das zu tun, worum du gebeten hast. Deine E-Mail ist dann in unserem Postfach mit dieser ID verknüpft, bis die E-Mail gelöscht wird."
        }
      ]
    },
    {
      id: "website",
      heading: "Unsere Website",
      blocks: [
        {
          kind: "paragraph",
          html: "kitto.studio ist eine statische Website. Sie verwendet keine Cookies und keine Analyse-Tools."
        },
        {
          kind: "paragraph",
          html: "Sie merkt sich dein gewähltes Design und deine Sprache im lokalen Speicher deines Browsers. Diese Angaben bleiben in deinem Browser, und wir können sie nicht sehen. Du kannst sie jederzeit in den Einstellungen deines Browsers löschen."
        },
        {
          kind: "paragraph",
          html: 'Unser Hosting-Anbieter Cloudflare kann technische Daten wie IP-Adressen in Server-Logs verarbeiten, um die Website sicher zu halten und sie an dich auszuliefern. Lies dazu die <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Datenschutzrichtlinie von Cloudflare</a>.'
        }
      ]
    },
    {
      id: "children",
      heading: "Kinder",
      blocks: [
        {
          kind: "paragraph",
          html: "Unsere Spiele richten sich an Spielerinnen und Spieler ab 13 Jahren. Sie sind nicht für Kinder unter 13 Jahren bestimmt, und wir erheben nicht wissentlich personenbezogene Daten von Kindern."
        }
      ]
    },
    {
      id: "rights",
      heading: "Deine Rechte",
      blocks: [
        {
          kind: "paragraph",
          html: "Je nachdem, wo du lebst, zum Beispiel nach der DSGVO, der UK GDPR oder dem CCPA, hast du das Recht:"
        },
        {
          kind: "list",
          items: [
            "Auskunft über die personenbezogenen Daten zu erhalten, die wir über dich gespeichert haben, und eine Kopie zu bekommen;",
            "sie berichtigen zu lassen;",
            "sie löschen zu lassen;",
            "deine Daten in einem übertragbaren Format zu erhalten, soweit das Gesetz dieses Recht gibt;",
            "der Art, wie wir sie nutzen, zu widersprechen oder von uns zu verlangen, die Nutzung einzuschränken;",
            'dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. In Spanien ist das die Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).'
          ]
        },
        { kind: "paragraph", html: "So nutzt du sie:" },
        {
          kind: "list",
          items: [
            "<strong>Widersprechen:</strong> Schalte die Analyse in den Einstellungen des Spiels aus.",
            "<strong>Löschen:</strong> Öffne die Einstellungen des Spiels und tippe auf „Meine Daten löschen“. Das Spiel sendet die Anfrage an unseren Server, sobald es das nächste Mal online ist, und schaltet die Analyse aus. Wir löschen die Datensätze deiner Spieler-ID innerhalb von 7 Tagen, nachdem wir die Anfrage erhalten haben. Das Spiel schickt keine Bestätigung. Wenn du eine möchtest, schreib uns stattdessen.",
            '<strong>Eine Kopie bekommen oder per E-Mail löschen lassen:</strong> Schreib an {email:support} und gib deine Spieler-ID an. Du findest sie in den Einstellungen des Spiels. Wir antworten innerhalb von 30 Tagen. Die Schritte stehen auf der Seite <a href="{route:deleteData}">Daten löschen</a>.',
            "Wir können deine Spieldatensätze nur über die Spieler-ID finden. Ohne sie können wir nicht erkennen, welche Datensätze deine sind.",
            "Mehr verlangen wir nicht: kein Formular, kein Konto, keine Dokumente."
          ]
        }
      ]
    },
    {
      id: "changes",
      heading: "Änderungen dieser Erklärung",
      blocks: [
        {
          kind: "paragraph",
          html: "Wenn wir diese Erklärung ändern, aktualisieren wir diese Seite und das Datum „Zuletzt aktualisiert“ oben."
        }
      ]
    },
    {
      id: "contact",
      heading: "Kontakt",
      blocks: [{ kind: "paragraph", html: "Fragen zum Datenschutz? Schreib an {email:support}." }]
    }
  ]
};
