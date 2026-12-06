/**
 * @file German «Daten löschen», translated from `en.ts`.
 *
 * Same sections, blocks, slots and tags as `en.ts`; only the words are translated. Menu labels are
 * the ones Android and iOS show in German. The mail subjects stay English: «Delete my data», the
 * same as `deleteData.mailSubject` in `locales/de.ts`, and «Copy of my data». The address slot is
 * `{email:support}`.
 */
import type { LegalDocument } from "../../types";

/** The German «Delete your data» document. */
export const deleteDataDe: LegalDocument = {
  intro: "Auf dieser Seite erfährst du, wie du deine Daten aus Spielen von Kitto Studio löschst.",
  inShort: [
    "Es gibt kein Konto, also auch kein Konto zum Löschen.",
    "Dein Fortschritt und deine Einstellungen liegen nur auf deinem Gerät. Du kannst sie mit ein paar Fingertipps selbst löschen.",
    "Die Analysedaten des Spiels liegen auf unserem Server unter einer zufälligen Spieler-ID. Um sie zu löschen, tippe in den Einstellungen des Spiels auf „Meine Daten löschen“ oder schick uns die ID per E-Mail.",
    "Über das Spiel löschen wir sie innerhalb von 7 Tagen. Per E-Mail löschen wir sie innerhalb von 30 Tagen und schicken dir eine Bestätigung."
  ],
  sections: [
    {
      id: "what",
      heading: "Was wir haben und was wir nicht haben",
      blocks: [
        {
          kind: "paragraph",
          html: "Unsere Spiele haben keine Konten. Dein Fortschritt und deine Einstellungen werden nur auf deinem Gerät gespeichert."
        },
        {
          kind: "paragraph",
          html: 'Auf unserem Server haben wir die Analysedaten, die das Spiel gesendet hat: Spielstatistiken, Käufe und Fehlerberichte unter deiner zufälligen Spieler-ID. Was das ist, erklären wir in unserer <a href="{route:privacy}">Datenschutzerklärung</a>.'
        }
      ]
    },
    {
      id: "analytics",
      heading: "Analysedaten löschen",
      blocks: [
        { kind: "paragraph", html: "<b>Im Spiel</b>" },
        {
          kind: "steps",
          items: [
            "Öffne das Spiel und dann die Einstellungen.",
            "Tippe auf <b>Meine Daten löschen</b> und dann auf <b>Löschen</b>."
          ]
        },
        {
          kind: "list",
          items: [
            "Das Spiel sendet die Anfrage an unseren Server, sobald es das nächste Mal online ist. Wir löschen die Datensätze deiner Spieler-ID innerhalb von 7 Tagen, nachdem wir sie erhalten haben.",
            "Die Analyse wird ausgeschaltet. Dein Spielfortschritt bleibt.",
            "Das Spiel schickt keine Bestätigung. Wenn du eine möchtest, nutze die E-Mail."
          ]
        },
        { kind: "paragraph", html: "<b>Per E-Mail</b>" },
        {
          kind: "steps",
          items: [
            "Öffne das Spiel und dann die Einstellungen. Suche deine <b>Spieler-ID</b> und kopiere sie.",
            "Wenn du nicht möchtest, dass neue Daten erhoben werden, schalte an derselben Stelle die Analyse aus.",
            "Schreib an {email:support} mit dem Betreff „Delete my data“ und füge die Spieler-ID ein.",
            "Wir löschen die Datensätze dieser ID innerhalb von 30 Tagen und schicken dir eine Bestätigung."
          ]
        },
        {
          kind: "list",
          items: [
            "Schick die ID, bevor du das Spiel löschst. Die ID liegt im Spielstand. Ohne sie können wir deine Datensätze nicht finden. Sie werden dann nach ihren eigenen Fristen gelöscht, wie es in der Datenschutzerklärung steht.",
            "Wenn die Analyse eingeschaltet bleibt, sendet das Spiel auch nach der Löschung weiter Daten.",
            "Auf dieselbe Weise kannst du eine Kopie deiner Daten anfordern. Schreib „Copy of my data“ in den Betreff."
          ]
        }
      ]
    },
    {
      id: "android",
      heading: "Spieldaten auf Android löschen",
      blocks: [
        {
          kind: "steps",
          items: [
            "Öffne auf deinem Handy die <b>Einstellungen</b>.",
            "Tippe auf <b>Apps</b>.",
            "Suche das Spiel und tippe darauf, zum Beispiel <b>A Memory Missing: Merge Game</b>.",
            "Tippe auf <b>Speicher</b>.",
            "Tippe auf <b>Speicherinhalt löschen</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Oder deinstalliere das Spiel: Dann werden alle seine Daten von deinem Handy entfernt. Die Menünamen können sich je nach Handy etwas unterscheiden."
        }
      ]
    },
    {
      id: "iphone",
      heading: "Spieldaten auf dem iPhone löschen",
      blocks: [
        {
          kind: "steps",
          items: [
            "Lege auf dem Home-Bildschirm den Finger auf das Symbol des Spiels und halte ihn gedrückt.",
            "Tippe auf <b>App entfernen</b>.",
            "Tippe auf <b>App löschen</b> und dann auf <b>Löschen</b>."
          ]
        },
        {
          kind: "paragraph",
          html: "Wenn du die App löschst, werden alle ihre Daten von deinem iPhone entfernt."
        }
      ]
    },
    {
      id: "email",
      heading: "Wenn du uns geschrieben hast",
      blocks: [
        {
          kind: "paragraph",
          html: "Wenn du uns eine E-Mail geschickt hast, haben wir deine E-Mail-Adresse und deine Nachrichten. So lässt du sie löschen:"
        },
        {
          kind: "steps",
          items: [
            "Schreib an {email:support}, und zwar von der Adresse, die du vorher verwendet hast.",
            "Verwende den Betreff „Delete my data“.",
            "Wir löschen deine Nachrichten innerhalb von 30 Tagen und schicken dir eine Bestätigung."
          ]
        }
      ]
    },
    {
      id: "kept",
      heading: "Was gelöscht wird und was bleibt",
      blocks: [
        {
          kind: "list",
          items: [
            "Die Datensätze, die unter deiner Spieler-ID auf unserem Server gespeichert sind: Ereignisse, Käufe, Fehlerberichte, Aktivität nach Tagen. Wir löschen sie, wenn du darum bittest, im Spiel oder per E-Mail.",
            "Deine E-Mails und deine E-Mail-Adresse. Wir löschen sie, wenn du darum bittest.",
            "Dein Spielfortschritt und deine Einstellungen. Du löschst sie auf deinem Gerät."
          ]
        }
      ]
    },
    {
      id: "questions",
      heading: "Fragen",
      blocks: [
        {
          kind: "paragraph",
          html: 'Schreib an {email:support}. Wie wir mit Daten umgehen, erklären wir in unserer <a href="{route:privacy}">Datenschutzerklärung</a>.'
        }
      ]
    }
  ]
};
