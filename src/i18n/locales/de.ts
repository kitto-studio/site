/** @file German UI strings, from the prototype draft copy reviewed against `en.ts`; the rest translated by hand. */
import type { UIStrings } from "../types";

/** German strings. */
export const de: UIStrings = {
  meta: {
    home: {
      title: "Ganz sicher spielenswert.",
      description:
        "Wir sind Kitto Studio, ein kleines Familienstudio. Wir machen Puzzlespiele fürs Handy."
    },
    about: {
      title: "Über uns",
      description:
        "Kitto Studio, das sind Alex und Hanna. Wir machen Puzzlespiele fürs Handy, gemeinsam und in unserem eigenen Tempo."
    },
    games: {
      title: "Spiele",
      description: "Wir machen Puzzlespiele fürs Handy. Hier siehst du, woran wir gerade arbeiten."
    },
    memoryMissing: {
      title: "A Memory Missing: Merge Game",
      description:
        "Ein junger Mann wacht im Krankenhaus auf und erinnert sich an nichts. An seinem Bett wartet schon ein Detektiv."
    },
    support: {
      title: "Support",
      description:
        "Eine Adresse für alles: Fragen, Probleme in einem Spiel, Ideen und Anfragen zu deinen Daten. Wir lesen jede Nachricht."
    },
    privacy: {
      title: "Datenschutzerklärung",
      description:
        "Spiele von Kitto Studio speichern deinen Fortschritt auf deinem Gerät. Die Spielanalyse läuft unter einer zufälligen ID und lässt sich ausschalten. Keine Konten, keine Werbung, kein Tracking."
    },
    terms: {
      title: "Nutzungsbedingungen",
      description:
        "Die Bedingungen für die Nutzung der Spiele von Kitto Studio und der Website kitto.studio."
    },
    deleteData: {
      title: "Daten löschen",
      description:
        "So löschst du deine Daten aus Spielen von Kitto Studio: Lösche die Spieldaten auf deinem Gerät und schick uns deine Spieler-ID per E-Mail, um die Analysedaten zu löschen."
    },
    notFound: {
      title: "Seite nicht gefunden",
      description: "Diese Seite gibt es nicht oder sie ist umgezogen."
    }
  },
  chrome: {
    skip: "Zum Inhalt springen",
    homeLabel: "Kitto Studio, Startseite",
    navLabel: "Hauptmenü",
    nav: { games: "Spiele", about: "Über uns", support: "Support" },
    footer: {
      label: "Rechtliches und Support",
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
      deleteData: "Daten löschen",
      support: "Support",
      copyright: "© 2026 Kitto Studio"
    },
    theme: { label: "Design", system: "System", light: "Hell", dark: "Dunkel" },
    language: { label: "Sprache" },
    menu: { open: "Menü", close: "Schließen" }
  },
  root: {
    heading: "Wähle deine Sprache"
  },
  home: {
    hero: {
      title: "Ganz sicher spielenswert.",
      lead: "Wir sind Kitto Studio, ein kleines Familienstudio. Wir machen Puzzlespiele fürs Handy."
    },
    games: {
      title: "Unsere Spiele",
      lead: "Unser erstes Spiel ist in Arbeit. Weitere folgen.",
      comingSoon: "Demnächst",
      slot: "Neues Spiel",
      genre: "Ein Detektivspiel, in dem du Hinweise kombinierst",
      platforms: "Für iPhone und Android"
    },
    about: {
      title: "Über uns",
      text: "Kitto Studio, das sind Alex und Hanna. Wir machen jedes Spiel gemeinsam, in unserem eigenen Tempo.",
      kitto: "きっと (kitto) heißt auf Japanisch „ganz sicher“.",
      more: "Mehr über das Studio"
    },
    support: {
      title: "Brauchst du Hilfe?",
      text: "Schreib uns an {email}. Wir lesen jede Nachricht.",
      cta: "Schreib uns"
    }
  },
  about: {
    title: "Ein kleines Familienstudio",
    lead: "Kitto Studio, das sind Alex und Hanna. Wir machen Puzzlespiele fürs Handy, gemeinsam und in unserem eigenen Tempo.",
    who: {
      title: "Wer wir sind",
      first:
        "Wir sind zu zweit. Wir sind eine Familie, und das Studio ist unsere gemeinsame Arbeit.",
      second:
        "Jedes Spiel beginnt an unserem Tisch. Wir denken es uns gemeinsam aus, bauen es und spielen es viele Male, bevor es jemand anderes zu sehen bekommt.",
      dioramaAlt:
        "Ein kleines Studiozimmer aus Papier mit zwei gegenüberstehenden Schreibtischen, zwei Laptops und zwei Tassen Tee."
    },
    name: {
      title: "Warum der Name Kitto",
      first:
        "Auf Japanisch heißt きっと (kitto) „ganz sicher“. Man sagt es, wenn man fest daran glaubt, dass etwas eintritt: Das klappt ganz sicher.",
      second:
        "Uns gefällt diese ruhige Zuversicht. Ein Spiel zu machen dauert lange. Wir glauben, dass jedes ganz sicher ans Ziel kommt.",
      kana: "きっと",
      reading: "kitto"
    },
    how: {
      title: "Wie wir arbeiten",
      small: {
        title: "Bewusst klein",
        text: "Wir sind nur zu zweit, also geht jedes Detail durch unsere Hände."
      },
      care: {
        title: "Sorgfältig bei jedem Rätsel",
        text: "Wir testen jedes Rätsel, bis es fair und klar ist. Wenn es noch nicht so weit ist, wartet es."
      },
      pace: {
        title: "In unserem Tempo",
        text: "Wir hetzen nicht. Ein Spiel erscheint, wenn es gut ist, nicht wenn der Kalender es sagt."
      }
    },
    hello: {
      title: "Sag Hallo",
      text: "Fragen, Ideen oder einfach ein nettes Wort: Schreib an {email}. Wir lesen jede Nachricht.",
      support: "Brauchst du Hilfe zu einem Spiel? Schau auf der Seite {link} vorbei.",
      supportLink: "Support"
    }
  },
  games: {
    title: "Unsere Spiele",
    lead: "Wir machen Puzzlespiele fürs Handy. Hier siehst du, woran wir gerade arbeiten.",
    card: {
      genre: "Ein Detektiv-Merge-Spiel",
      teaser:
        "Ein junger Mann wacht im Krankenhaus auf und erinnert sich an nichts. An seinem Bett wartet schon ein Detektiv.",
      status: "Demnächst für iPhone und Android",
      cta: "Zum Spiel"
    },
    slot: {
      name: "Neues Spiel",
      soon: "Demnächst",
      note: "Weitere Spiele erscheinen hier, sobald sie fertig sind."
    },
    help: "Fragen zu unseren Spielen? Schau auf der Seite {link} vorbei.",
    helpLink: "Support"
  },
  game: {
    name: "A Memory Missing: Merge Game",
    breadcrumb: { label: "Brotkrümelnavigation", games: "Spiele" },
    tags: { genre: "Detektiv-Merge-Spiel", status: "Demnächst für iPhone und Android" },
    gallery: {
      title: "Screenshots und Artwork",
      wardLabel: "Titelbild",
      wardAlt:
        "Titelbild: ein Krankenzimmer bei Nacht. Ein junger Mann schläft im Bett, während sich neben ihm ein Detektiv und eine Frau unterhalten.",
      splashLabel: "Ladebildschirm",
      splashAlt:
        "Der Ladebildschirm des Spiels: Der junge Mann schläft in einem Krankenhausbett, zu sehen in einem runden Rahmen. Darunter stehen der Spieltitel und ein voller Ladebalken.",
      previous: "Vorheriges Bild",
      next: "Nächstes Bild",
      open: "Im Vollbild öffnen",
      show: "Bild {n} von {total} zeigen: {label}",
      count: "{n} von {total}",
      viewer: "Bildbetrachter",
      close: "Schließen"
    },
    story: {
      title: "Die Geschichte",
      premise:
        "Ein junger Mann wacht im Krankenhaus auf und erinnert sich an nichts. An seinem Bett wartet schon ein Detektiv. Kombiniere Hinweise, hol verlorene Erinnerungen Stück für Stück zurück und finde heraus, was in der Nacht geschah, die er vergessen hat."
    },
    platforms: {
      title: "Wo du spielen kannst",
      iphone: "iPhone",
      android: "Android",
      soon: "Demnächst",
      note: "Noch gibt es kein Erscheinungsdatum. Sobald das Spiel erscheint, findest du hier die Links zu den Stores."
    },
    features: {
      title: "Im Spiel",
      merge: {
        title: "Kombinieren und Hinweise finden",
        text: "Füge Gegenstände auf dem Spielfeld zusammen. Aus Kleinigkeiten werden Hinweise."
      },
      memories: {
        title: "Erinnerungen, Stück für Stück",
        text: "Jeder Hinweis bringt einen Teil der Nacht zurück, die er vergessen hat."
      },
      solve: {
        title: "Ein Fall zum Lösen",
        text: "Setze die Teile zusammen und finde heraus, was wirklich passiert ist."
      },
      offline: {
        title: "Offline spielbar",
        text: "Keine Verbindung nötig. Dein Fortschritt wird auf deinem Gerät gespeichert."
      }
    },
    help: {
      title: "Hilfe und Datenschutz",
      text: "Fragen oder Probleme mit dem Spiel? Schreib uns über die {supportLink}. Wie das Spiel mit deinen Daten umgeht, steht in der {privacyLink}.",
      supportLink: "Support-Seite",
      privacyLink: "Datenschutzerklärung"
    },
    board: {
      title: "Kombiniere ein paar Hinweise",
      lead: "Zieh einen Gegenstand auf sein Gegenstück, um beide zu verbinden, und schließe alle drei Ketten ab, um eine Erinnerung zurückzuholen.",
      hint: "Oder tippe auf einen Gegenstand und dann auf sein Gegenstück.",
      hintMouse: "Oder klicke auf einen Gegenstand und dann auf sein Gegenstück.",
      keys: "Mit den Pfeiltasten wechselst du zwischen den Feldern. Enter oder Leertaste nimmt einen Gegenstand auf und legt ihn ab. Escape legt ihn zurück.",
      caseTitle: "Gesuchte Hinweise",
      progress: "{n} von 3 Hinweisen gefunden",
      newBoard: "Neues Spielfeld",
      empty: "Leeres Feld",
      picked: "Aufgenommen: {item}. Wähle das Gegenstück oder ein leeres Feld.",
      merged: "Verbunden: {item}.",
      found: "Hinweis gefunden: {item}.",
      missing: "{item}: noch nicht gefunden",
      winTitle: "Eine Erinnerung ist zurück.",
      winText: "Ein Stück der Nacht, die er vergessen hat. Der Rest steckt im Spiel.",
      again: "Noch mal spielen"
    },
    items: {
      note1: "Papierfetzen",
      note2: "Gefalteter Zettel",
      note3: "Versiegelter Brief",
      key1: "Alter Schlüssel",
      key2: "Schlüsselbund",
      key3: "Verschlossene Kiste",
      photo1: "Fotoecke",
      photo2: "Halbes Foto",
      photo3: "Gerahmtes Foto",
      memory: "Erinnerung"
    }
  },
  support: {
    title: "Brauchst du Hilfe? Schreib uns.",
    lead: "Eine Adresse für alles: Fragen, Probleme in einem Spiel, Ideen und Anfragen zu deinen Daten. Wir lesen jede Nachricht.",
    mail: {
      title: "Unsere E-Mail",
      write: "E-Mail schreiben",
      copy: "Adresse kopieren",
      copied: "Kopiert",
      copiedNote: "Die Adresse ist in deiner Zwischenablage.",
      copyFail: "Markiere die Adresse oben und kopiere sie."
    },
    letter: {
      title: "Was in deine Nachricht gehört",
      lead: "Ein paar Angaben helfen uns, das Problem schneller zu finden.",
      game: "Der Name des Spiels",
      device: "Das Modell deines Handys oder Tablets",
      os: "Die iOS- oder Android-Version (steht in den Einstellungen)",
      what: "Was passiert ist und was du erwartet hast. Ein Screenshot hilft sehr.",
      playerId: "Deine Spieler-ID aus den Einstellungen des Spiels, wenn es um deine Daten geht"
    },
    faq: {
      title: "Häufige Fragen",
      progressQuestion: "Wo wird mein Fortschritt gespeichert?",
      progressAnswer:
        "Auf deinem Gerät. Dein Fortschritt bleibt auf dem Handy oder Tablet, auf dem du spielst. Wenn du das Spiel löschst, wird auch dein Fortschritt gelöscht.",
      deleteQuestion: "Wie lösche ich meine Daten?",
      deleteAnswer:
        "Folge den Schritten auf der Seite {link}. Du kannst uns auch schreiben, wir helfen dir.",
      deleteLink: "Daten löschen",
      privacyQuestion: "Wie geht ihr mit meinen Daten um?",
      privacyAnswer: "Unsere {link} erklärt, welche Daten unsere Spiele nutzen und warum.",
      privacyLink: "Datenschutzerklärung"
    }
  },
  legal: {
    titles: {
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
      deleteData: "Daten löschen"
    },
    contents: "Inhalt",
    inShort: "Kurz gesagt",
    updated: "Zuletzt aktualisiert: {date}",
    draft: "Entwurf. Markierte Felder wie {placeholder} sind noch nicht ausgefüllt.",
    fallback: "Diese Seite gibt es auf Englisch."
  },
  deleteData: {
    facts: {
      developer: "Entwickler",
      apps: "Apps",
      appsValue: "A Memory Missing: Merge Game und künftige Spiele von Kitto",
      ids: "App-IDs"
    },
    cta: "Löschung per E-Mail anfragen",
    mailSubject: "Delete my data",
    deleted: "Gelöscht",
    kept: "Aufbewahrt",
    keptValue: "Nichts unter deiner ID.",
    keptNote:
      "Was bleibt, enthält keine Spieler-ID und lässt sich nicht auf dich zurückverfolgen: Statistiken über alle Spielerinnen und Spieler zusammen, zum Beispiel „wie viele Spielerinnen und Spieler haben Kapitel 2 abgeschlossen“, und die Datensätze darüber, dass ein Kauf geprüft wurde."
  },
  notFound: {
    title: "Seite nicht gefunden",
    text: "Diese Seite gibt es nicht oder sie ist umgezogen.",
    home: "Zur Startseite"
  }
};
