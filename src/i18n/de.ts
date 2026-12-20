import type { Dict } from './fr';

/** Orthographe suisse : « ss » partout, jamais « ß ». */
const de: Dict = {
  code: 'de',
  label: 'Deutsch',
  htmlLang: 'de-CH',

  nav: {
    services: 'Leistungen',
    engine: 'Die Maschine',
    method: 'Methode',
    pricing: 'Preise',
    about: 'Über uns',
    contact: 'Kontakt',
    cta: 'Termin vereinbaren',
    menu: 'Menü',
    close: 'Schliessen',
    skip: 'Zum Inhalt springen',
    language: 'Sprache',
  },

  hero: {
    eyebrow: 'Agentische Automatisierung · Schweizer KMU',
    title: 'Ihre wiederkehrenden Aufgaben automatisiert. Ihr Geschäft bleibt in Ihrer Hand.',
    lede: 'Ich richte KI-Agenten ein, die Ihre Administration, Ihre Bestellungen und Ihre Kundenbetreuung ausführen. Jedes Ergebnis wird von einem Menschen geprüft und unterzeichnet, bevor es bei Ihnen ankommt.',
    ctaPrimary: 'Termin vereinbaren',
    ctaSecondary: 'Ich weiss nicht, wo ich anfangen soll',
    note: 'Erstanalyse kostenlos · 45 Minuten · unverbindlich',
    ledgerTitle: 'Drei Beispiele aus demselben Betrieb',
    ledgerCaption:
      'Das ist das Einzige, was ich verkaufe: Sie sehen, was der Agent vorgeschlagen hat, was er tatsächlich getan hat und wer es freigegeben hat.',
  },

  ledger: {
    legend: 'Beispiel wählen',
    scenarios: [
      {
        tab: 'Bestellungen',
        title: 'Donnerstag 06.08. · Körbe des Tages',
        meta: '38 Körbe',
        gain: 'Geschätzter Gewinn: 4 Std. 20 pro Woche',
        rows: [
          {
            state: 'prepared',
            time: '07:12',
            label: 'Vorbereitet',
            text: '38 Körbe aus der Tagesernte zusammengestellt, 2 Ersatzvorschläge (Fenchel → Mangold).',
          },
          {
            state: 'observed',
            time: '07:14',
            label: 'Beobachtet',
            text: '38 Lieferscheine gedruckt, 4 Kundenmails versendet, 1 fehlgeschlagene Zustellung gemeldet.',
          },
          {
            state: 'verified',
            time: '08:03',
            label: 'Geprüft',
            text: 'Kontrolliert und unterzeichnet — Ersatz bei 1 allergischer Kundin abgelehnt, manuell korrigiert.',
          },
        ],
      },
      {
        tab: 'Fakturierung',
        title: 'Freitag 31.07. · Monatsabschluss',
        meta: '52 Rechnungen',
        gain: 'Geschätzter Gewinn: 6 Std. pro Monat',
        rows: [
          {
            state: 'prepared',
            time: '06:40',
            label: 'Vorbereitet',
            text: '52 Rechnungen aus den Lieferscheinen erstellt, 3 Mengenabweichungen gemeldet.',
          },
          {
            state: 'observed',
            time: '06:44',
            label: 'Beobachtet',
            text: '49 Rechnungen versendet, 3 zurückgestellt, 1 ungültige E-Mail-Adresse.',
          },
          {
            state: 'verified',
            time: '09:15',
            label: 'Geprüft',
            text: 'Kontrolliert und unterzeichnet — 2 Abweichungen kundenseitig bestätigt, 1 vor Versand korrigiert.',
          },
        ],
      },
      {
        tab: 'Mahnwesen',
        title: 'Montag 04.08. · offene Posten',
        meta: '7 Dossiers',
        gain: 'Geschätzter Gewinn: 2 Std. pro Monat',
        rows: [
          {
            state: 'prepared',
            time: '08:05',
            label: 'Vorbereitet',
            text: '7 Mahnungen verfasst, Tonfall nach Dauer des Verzugs angepasst. Keine versendet.',
          },
          {
            state: 'observed',
            time: '08:31',
            label: 'Beobachtet',
            text: '5 Mahnungen nach Ihrer Freigabe versendet, 2 auf Ihren Wunsch zurückgestellt.',
          },
          {
            state: 'verified',
            time: '08:34',
            label: 'Geprüft',
            text: 'Kontrolliert und unterzeichnet — 1 Kunde im Streitfall vor Versand von der Liste genommen.',
          },
        ],
      },
    ],
  },

  proof: {
    prepared: {
      label: 'Vorbereitet',
      short: 'Was der Agent vorschlägt',
      text: 'Vor jeder Aktion schreibt der Agent auf, was er tun will. Sie können es lesen, ablehnen oder ändern.',
    },
    observed: {
      label: 'Beobachtet',
      short: 'Was tatsächlich geschehen ist',
      text: 'Jede ausgeführte Aktion wird mit Zeitstempel und Ergebnis protokolliert, Fehlschläge eingeschlossen. Nichts wird gelöscht.',
    },
    verified: {
      label: 'Geprüft',
      short: 'Was ein Mensch unterzeichnet hat',
      text: 'Ein Ergebnis geht erst nach menschlicher Kontrolle an Sie. Was ich nicht prüfen kann, liefere ich nicht.',
    },
  },

  trust: [
    { value: '3', label: 'von innen ausgeübte Berufe: Pläne, Erde, Code' },
    { value: 'CHF 0', label: 'die Erstanalyse samt schriftlichem Bericht, unverbindlich' },
    { value: '48 Std.', label: 'Antwortfrist, auch mitten in der Saison eingehalten' },
    { value: '1', label: 'benannter Mensch, der jedes Ergebnis unterzeichnet' },
  ],

  intro: {
    eyebrow: 'Woher ich komme',
    title: 'Drei Berufe, derselbe Papierkram.',
    body: [
      'Angefangen habe ich mit Plänen. Diplom als Architekturassistent — und genug Zeit, um von innen zu sehen, was die Woche eines Büros wirklich füllt: Submissionen, Ausmasse, Offerten, Bauprotokolle, Nachfassen. All das wird verrechnet — und genau das ist das Problem. Es sind Architektenstunden, zum Architektentarif bezahlt, für Arbeit, die das nicht verlangt.',
      'Dann die Erde. Seit {gardener} bin ich selbstständiger Gemüsegärtner auf einem Waadtländer Betrieb, der seit {since} biologisch bewirtschaftet wird. Dort produziere, liefere und fakturiere ich — und stehe denselben Zwischenfällen gegenüber wie jeder kleine Schweizer Betrieb.',
      'Und parallel der Code: Backend, Integrationen, autonome Agenten. Die ersten Agenten, die ich produktiv gesetzt habe, laufen auf meinen eigenen Kulturen. Fällt dort eine Automatisierung aus, trifft es meine Ernte und meine Kundschaft. Das verändert die Art zu bauen.',
      'Drei Welten ohne jede Gemeinsamkeit — ausser den Stunden, die für Dokumente draufgehen statt für den Beruf. Genau dort arbeite ich.',
    ],
    docsTitle: 'Dieselben Belege, unter drei Namen',
    docsNote: 'Was ich automatisiere, sind keine «Prozesse». Es sind diese Dokumente, eines nach dem anderen.',
    docs: [
      {
        trade: 'Architekturbüro',
        items: [
          'Submissionen und Offertvergleiche',
          'Ausmasse und Kostenvoranschläge',
          'Bauprotokolle',
          'Abrechnungen, Zahlungsstände und Nachfassen',
        ],
      },
      {
        trade: 'Treuhand, Praxis',
        items: [
          'Eingehende Belege ablegen und erfassen',
          'Bankabstimmungen',
          'MWST-Abrechnungen',
          'Mahnwesen und Abschlussvorbereitung',
        ],
      },
      {
        trade: 'Betrieb, Detailhandel',
        items: [
          'Bestellungen über drei Kanäle',
          'Lieferscheine',
          'Rückverfolgbarkeit und Kontrollen',
          'Fakturierung und offene Posten',
        ],
      },
    ],
  },

  diagnostic: {
    eyebrow: 'Der Ausgangspunkt',
    title: 'Die Erstanalyse ist kostenlos — und sie liefert etwas, das Sie behalten.',
    lede: 'Fünfundvierzig Minuten Gespräch, danach ein schriftlicher Bericht innert drei Tagen. Er gehört Ihnen, ob wir zusammenarbeiten oder nicht.',
    items: [
      {
        title: 'Was Ihr Papierkram kostet',
        text: 'Jede wiederkehrende Aufgabe in Stunden pro Jahr beziffert und zu Ihrem Stundensatz in Franken umgerechnet. Das ist Ihr Vergleichswert, nicht meine Offerte.',
      },
      {
        title: 'Was automatisierbar ist',
        text: 'Die Liste, geordnet nach realem Gewinn und nach Schwierigkeit. Nicht das Spektakulärste, sondern das Rentabelste.',
      },
      {
        title: 'Was es nicht ist, und warum',
        text: 'Ein Anbieter, der alles für automatisierbar hält, ist nicht glaubwürdig. Manches muss in Ihrer Hand bleiben, und ich sage Ihnen was.',
      },
      {
        title: 'Das erste Projekt, beziffert',
        text: 'Ein einziger Prozess, seine Dauer, sein Pauschalpreis und was ausdrücklich nicht dazugehört.',
      },
    ],
    cta: '45 Minuten reservieren',
    note: 'Keine Folgeverpflichtung. Wenn Ihr Vorhaben nicht trägt, sage ich es Ihnen dort, kostenlos.',
  },

  engine: {
    eyebrow: 'Die Maschine',
    title: 'Die Methode ist kein Verkaufsargument. Sie ist Code, den Sie lesen können.',
    lede: 'Die vier Garantien meiner Methode sind keine Versprechen: Sie stehen in einer Ausführungsmaschine, deren Code öffentlich ist. Sie können ihn herunterladen, lesen und von Ihrer Informatik prüfen lassen.',
    repoCta: 'Code ansehen',
    repoNote: 'Lizenz {license} · kein Konto nötig, um ihn einzusehen',
    guaranteesTitle: 'Die vier Garantien, im Code',
    guarantees: [
      {
        title: 'Nichts geht raus ohne Unterschrift',
        code: 'Vorschlag → Perimeter → interne Arbeit → Unterschrift → Versand',
        text: 'Die Maschine trennt, was vorbereitet wird, von dem, was hinausgeht. Eine Automatisierung kann nichts versenden, solange kein benannter Mensch unterzeichnet hat. Das ist keine Anweisung, die man vergessen kann: es ist die Reihenfolge der Operationen.',
      },
      {
        title: 'Ihr Vertrag geht dem Werkzeug vor',
        code: 'wirksamer Perimeter = Ihr Perimeter ∩ jener des Bausteins',
        text: 'Jeder Baustein deklariert, was er braucht. Die Maschine kreuzt diese Deklaration mit dem von Ihnen unterzeichneten Perimeter und behält nur die Schnittmenge. Ein Baustein kann sich nie mehr Rechte nehmen als Ihr Vertrag.',
      },
      {
        title: 'Nichts verlässt Ihren Ordner',
        code: 'ein einziger Durchgang für jedes Lesen und Schreiben',
        text: 'Verzeichniswechsel nach oben, absolute Pfade und symbolische Links werden abgewiesen. Das Protokoll und der Not-Aus liegen ausserhalb der Reichweite der Automatisierungen selbst.',
      },
      {
        title: 'Das Protokoll ist verkettet',
        code: 'jede Zeile trägt den Fingerabdruck der vorherigen',
        text: 'Eine Zeile zu löschen oder zu ändern bricht die Kette, und die Prüfung meldet es sofort. Fehlschläge stehen darin wie Erfolge: ein Protokoll ohne Fehler ist gefälscht.',
      },
    ],
    ownTitle: 'Was Sie besitzen',
    own: [
      'Die Konfiguration Ihrer Instanz: Perimeter, Datenquellen, Einstellungen',
      'Das vollständige Protokoll von allem Vorbereiteten, Ausgeführten und Freigegebenen',
      'Den Code der Maschine und der Bausteine, unter freier Lizenz',
      'Kein proprietäres Format, keine Weiterverkaufslizenz, keine Abhängigkeit von mir',
    ],
    stackTitle: 'Was läuft, und wo',
    stackLede: 'Drei Bausteine, beim Namen genannt. Keiner ist ein Dienst, den ich Ihnen weiterverkaufe: zwei stehen unter freier Lizenz, der dritte ist eine kostenlose Software, die Sie bei sich installieren.',
    stack: [
      {
        name: 'E-NKI-Engine',
        role: 'die Maschine',
        text: 'Der Code, den ich geschrieben habe: Perimeter, Unterschrift, verkettetes Protokoll. MIT-Lizenz, öffentliches Repository, mit dem Mandat übergeben.',
      },
      {
        name: 'Hermes — Nous Research',
        role: 'die Sprachmodelle',
        text: 'Modelle mit offenen Gewichten. Ich stütze mich darauf, ohne an jemanden gebunden zu sein: die Maschine hängt von keinem bestimmten Anbieter ab, und das Modell lässt sich ersetzen, ohne Ihre Automatisierungen neu zu schreiben.',
      },
      {
        name: 'Obsidian',
        role: 'das Gedächtnis Ihrer Instanz',
        text: 'Ihre Notizen und die Schlussfolgerungen des Agenten sind Textdateien auf Ihrer Festplatte, lesbar mit jedem Editor. Kostenlos für den beruflichen Einsatz. Wenn Sie alles beenden, behalten Sie die Dateien.',
      },
    ],
    deployTitle: 'Zwei Modi, und was in jedem hinausgeht',
    deployLede: 'Der Unterschied ist nicht technisch, sondern rechtlich. Besser, man klärt ihn vor der Unterschrift.',
    deploy: [
      {
        name: 'Vollständig lokal',
        flow: 'Nichts verlässt Ihren Rechner',
        text: 'Das Modell läuft auf Ihrer Hardware. Kein Text wird an irgendjemanden übermittelt. Es ist langsamer und das Modell ist kleiner — aber es ist der einzige Modus, in dem «Ihre Daten gehen nicht hinaus» wörtlich stimmt. Standard, sobald Kunden- oder Patientendaten im Spiel sind.',
      },
      {
        name: 'Entferntes Modell',
        flow: 'Der an das Modell übergebene Text geht hinaus · Ihre Dateien bleiben bei Ihnen',
        text: 'Das Modell läuft bei einem Anbieter. Ihr Gedächtnis und Ihre Dokumente bleiben auf Ihrer Festplatte, aber was dem Modell zur Bearbeitung übergeben wird, wird übermittelt. Das verlangt einen Auftragsverarbeitungsvertrag und steht in Ihrem Verzeichnis. Ich werde diesen Modus nie als «lokal» bezeichnen.',
      },
    ],
    limitsTitle: 'Was es noch nicht kann',
    limitsLede: 'Ein Anbieter, der nur Stärken hat, ist nicht glaubwürdig. Hier der reale Stand, heute.',
    limits: [
      'Die Bausteine lesen Dateien, noch nicht Ihre Fachsoftware. Jede echte Anbindung wird beim Scoping entwickelt, eine nach der anderen.',
      'Die Unterschrift trägt einen Personennamen, noch keinen persönlichen kryptografischen Schlüssel. Das Protokoll ist prüfbar; die Identität des Unterzeichnenden beruht auf Ihrer Organisation.',
      'Es ist keine Selbstbedienungssoftware. Sie wird im Rahmen eines Mandats installiert und betrieben, mit schriftlichem Perimeter.',
    ],
    why: 'Warum das alles öffentlich machen? Weil eine Garantie, die man nicht prüfen kann, keine Garantie ist. Wenn Sie zwischen zwei Anbietern schwanken, verlangen Sie den Code des anderen.',
  },

  services: {
    eyebrow: 'Leistungen',
    title: 'Vier Wege. Einer davon passt zu Ihnen.',
    lede: 'Jeder Weg beginnt bei einer realen Situation, nicht bei einem Technologiekatalog. Wenn Sie zwischen zwei schwanken, klärt das der Fragebogen in drei Minuten.',
    cta: 'Diesen Weg ansehen',
    deliverablesTitle: 'Was Sie erhalten',
    examplesTitle: 'Konkrete Beispiele',
    allCta: 'In 3 Minuten meinen Weg finden',
  },

  pathways: {
    discovery: {
      name: 'Einstieg',
      for: 'Handwerk · Selbstständige · lokaler Detailhandel · Landwirtschaft',
      promise: 'Sie kennen sich mit KI nicht aus — das ist kein Problem.',
      lede: 'Wir beginnen nicht bei der Technologie. Wir beginnen bei der Liste der Dinge, die Ihnen den Sonntagabend kosten.',
      fears: [
        {
          q: 'Verliere ich die Kontrolle über meinen Betrieb?',
          a: 'Nein. Der Agent darf nichts entscheiden. Er bereitet vor, führt aus, was Sie freigegeben haben, und stoppt, sobald er den Rahmen verlässt. Passwörter und Zugänge bleiben bei Ihnen.',
        },
        {
          q: 'Ersetzt das meine Angestellten?',
          a: 'Das verkaufe ich nicht. Ich automatisiere Erfassung, Nachfassen, Formatieren — Aufgaben, die niemand gerne macht. Qualifizierte Arbeitskraft bleibt der Engpass, und das wird so bleiben.',
        },
        {
          q: 'Ich verstehe nichts von Informatik.',
          a: 'Das ist bei den meisten meiner Kundinnen und Kunden so. Sie müssen nichts lernen: Sie erhalten das Ergebnis per E-Mail oder in dem Werkzeug, das Sie bereits nutzen. Alles Technische bleibt auf meiner Seite.',
        },
        {
          q: 'Was kostet mich das wirklich?',
          a: 'Die Erstanalyse ist kostenlos. Danach ist ein Projekt ein im Voraus angekündigter Pauschalpreis, kein laufender Zähler. Wenn ich mich verschätze, ist das mein Problem, nicht Ihre Rechnung.',
        },
      ],
      deliverables: [
        'Aufstellung Ihrer wiederkehrenden Aufgaben, beziffert in Stunden pro Monat',
        'Ein erster Prozess, durchgehend automatisiert (der rentabelste, nicht der spektakulärste)',
        'Eine Seite Anleitung in einfacher Sprache, ohne Fachjargon',
        'Ein Not-Aus: Sie stoppen alles selbst, mit einer Aktion',
      ],
      examples: [
        'Bestellungen aus E-Mail, WhatsApp und Telefon → jeden Morgen eine einzige konsolidierte Liste',
        'Lieferscheine und Rechnungen automatisch erstellt und versendet',
        'Mahnungen verfasst, aber nie ohne Ihre Freigabe versendet',
        'Stunden- und Lieferübersicht, am Monatsende bereit für die Treuhand',
      ],
    },
    operations: {
      name: 'Betrieb',
      for: 'Architekturbüro · Treuhand · Praxis · Kanzlei · Detailhandel mit Team',
      promise: 'Ihre Prozesse laufen, während Sie arbeiten — ohne kaputtzumachen, was funktioniert.',
      lede: 'Sie haben bereits Werkzeuge und Gewohnheiten. Es geht nicht darum, alles zu ersetzen, sondern die Automatisierung zwischen die bestehenden Werkzeuge zu setzen, ohne den Betrieb zu unterbrechen.',
      fears: [
        {
          q: 'Was ist mit meinen Kundendaten?',
          a: 'Bearbeitung nach revidiertem Schweizer DSG und DSGVO. Hosting in der Schweiz oder der EU nach Ihrer Vorgabe, Datenminimierung, unterzeichneter Auftragsverarbeitungsvertrag, Verzeichnis der Bearbeitungstätigkeiten inklusive. Sensible Daten verlassen den vereinbarten Perimeter nicht.',
        },
        {
          q: 'Unterbricht das meinen Betrieb?',
          a: 'Die Inbetriebnahme läuft parallel zu Ihrem heutigen Prozess: zwei bis vier Wochen laufen alt und neu nebeneinander, und die Ergebnisse werden verglichen. Umgestellt wird erst, wenn die Zahlen übereinstimmen.',
        },
        {
          q: 'Mache ich mich von Ihnen abhängig?',
          a: 'Code, Konfiguration und Dokumentation gehören Ihnen und werden Ihnen übergeben. Keine proprietären Formate, keine Lizenzbindung. Sie können das Mandat jederzeit intern übernehmen oder weitergeben.',
        },
        {
          q: 'Und wenn der Agent sich vor einer Kundin irrt?',
          a: 'Nichts geht ohne Freigabe an Kundinnen und Kunden — es sei denn, Sie entscheiden das nach einer Beobachtungsphase ausdrücklich anders. Standardmässig schreibt der Agent, ein Mensch versendet.',
        },
      ],
      deliverables: [
        'Automatisierung von 2 bis 4 Geschäftsprozessen (Offerten, Fakturierung, Mahnwesen, Terminbuchung, First-Level-Support)',
        'Integration in Ihre bestehenden Werkzeuge statt Ersatz',
        'Bearbeitungsverzeichnis und Konformitätsdokumentation revDSG / DSGVO',
        'Monatliches Dashboard vorbereitet / beobachtet / geprüft',
      ],
      examples: [
        'Terminbuchung und automatische Erinnerungen, inklusive Absagen',
        'Offerten aus einem Formular erzeugt, nachgefasst an Tag 7 und Tag 21',
        'First-Level-Antworten vom Agenten verfasst, von Ihrem Team versendet',
        'Zahlungsabgleich und Mahnwesen',
        'Submissionen, Ausmasse und Bauprotokolle: Extraktion, Aufbereitung, Nachfassen',
      ],
    },
    web3: {
      name: 'Agentic & Web3',
      for: 'Blockchain-Startup · DAO · Protokoll · Crypto Valley',
      promise: 'Autonome Agenten, die Sie auditieren können, und ein tragfähiger regulatorischer Rahmen.',
      lede: 'Ihnen muss niemand erklären, was ein Agent ist. Sie brauchen jemanden, der ihn überprüfbar, überwacht und vor Regulator oder Investor vertretbar macht.',
      fears: [
        {
          q: 'Wie halten wir die Schweizer Compliance ein?',
          a: 'Aufstellung der anwendbaren Pflichten (FINMA, GwG, revDSG), Dokumentation automatisierter Entscheide und ein nutzbarer Prüfpfad. Ich bin nicht Ihr Anwalt: Ich liefere die technischen Elemente, die Ihre Rechtsberatung braucht, in verwertbarer Form.',
        },
        {
          q: 'Und die Sicherheit der Smart Contracts?',
          a: 'Code-Review, Überwachung von Invarianten im Betrieb und Alarmierung bei auffälligem Verhalten. Aktive Teilnahme an öffentlichen Audit-Contests — Berichte auf Anfrage als Referenz.',
        },
        {
          q: 'Unser Ruf verträgt keinen Zwischenfall.',
          a: 'Genau dafür braucht es Nachvollziehbarkeit: Wenn etwas passiert, entscheidet die Fähigkeit, eine zeitgestempelte Chronologie von Vorschlag, Ausführung und Freigabe vorzulegen, ob es eine Krise oder ein beherrschter Vorfall wird.',
        },
        {
          q: 'Verkaufen Sie uns einen Token oder ein eigenes Protokoll?',
          a: 'Nein. Keine Token-Integration, kein Wallet zum Verbinden, keine Anlage. Sie bezahlen eine Dienstleistung in Schweizer Franken, mit Rechnung.',
        },
      ],
      deliverables: [
        'Autonome Agenten unter Mandat: Perimeter, Ausgabenlimiten, Not-Aus',
        'Sicherheitsreview und Überwachung von Invarianten im Betrieb',
        'Zeitgestempelter Prüfpfad, verwendbar in der regulatorischen Prüfung',
        'Maschinelle Zahlungsschienen (x402, agentische Identitätsstandards), wo der Anwendungsfall es rechtfertigt',
      ],
      examples: [
        'Laufende Überwachung eines Protokolls mit menschlicher Eskalation bei Schwellenwert',
        'Agent für regulatorisches Monitoring und Berichtsvorbereitung',
        'Treasury-Operationen automatisiert, mit Vieraugenprinzip',
        'Technische Konformitätsdokumentation für die Due Diligence',
      ],
    },
    enterprise: {
      name: 'Unternehmen',
      for: 'KMU von 20 bis 100 Personen · gewachsene Prozesse · mehrere Abteilungen',
      promise: 'Ein enger Perimeter, an einer Abteilung bewiesen, dann ausgeweitet — nie ein Big Bang.',
      lede: 'Ihr Risiko ist nicht technischer, sondern organisatorischer Natur: ein Altsystem, das niemand anfassen will, ein schwer belegbarer ROI und eine Governance, die halten muss.',
      fears: [
        {
          q: 'Unser Altsystem lässt sich mit nichts verbinden.',
          a: 'Vorgängige Prüfung vor jeder Verpflichtung. Wo keine Schnittstelle existiert, arbeiten wir mit Dateien, geplanten Exporten oder einer Zwischenschicht. Der Kern des Altsystems bleibt unangetastet.',
        },
        {
          q: 'Der ROI ist unklar.',
          a: 'Wir messen vorher: Volumen, Zeitaufwand, Fehlerquote des heutigen Prozesses. Wir messen nachher an denselben Kennzahlen. Das erste Projekt ist bewusst klein, damit die Zahl vor Ihrer Geschäftsleitung Bestand hat.',
        },
        {
          q: 'Wer haftet, wenn etwas schiefgeht?',
          a: 'Ein schriftlicher Governance-Rahmen: Handlungsperimeter des Agenten, Eskalationsschwellen, einsehbares Protokoll und je eine benannte menschliche Freigabeinstanz auf beiden Seiten. Wesentliche Änderungen brauchen eine ausdrückliche Freigabe vor dem Deployment.',
        },
        {
          q: 'Verliert unsere IT die Kontrolle?',
          a: 'Im Gegenteil: Ihr Team erhält Code, Dokumentation und Zugang zu den Protokollen. Ziel des Mandats ist, dass es übernehmen kann.',
        },
      ],
      deliverables: [
        'Vorgängige Prüfung: Prozesse, Volumen, Systeme, Risiken',
        'Etappierung in kurze Projekte, jedes mit eigener Erfolgskennzahl',
        'Schriftlicher Governance-Rahmen (Perimeter, Schwellen, Eskalation, Protokoll)',
        'Wissenstransfer an Ihr internes Team',
      ],
      examples: [
        'Automatischer Abgleich von Bestellungen, Lieferungen und Fakturierung',
        'Extraktion und Strukturierung eingehender Dokumente (PDF, E-Mails, Formulare)',
        'Konsolidiertes Dashboard über mehrere Abteilungen',
        'Vorbereitung von regulatorischem oder Qualitätsreporting',
      ],
    },
  },

  method: {
    eyebrow: 'Unsere Methode',
    title: 'Ein Agent, der behauptet, ist kein Beweis. Ein Agent, der seine Arbeit zeigt, schon.',
    lede: 'Das Raster vorbereitet / beobachtet / geprüft ist unser interner Standard. Es trennt, was das System vorhatte, was es getan hat und was ein Mensch kontrolliert hat. Das macht eine Automatisierung vertretbar.',
    stepsTitle: 'Der Ablauf, vom ersten Gespräch bis zur Inbetriebnahme',
    steps: [
      {
        title: 'Erstanalyse',
        duration: '45 Min. · kostenlos',
        text: 'Wir schauen Ihre typische Woche an und listen auf, was sich wiederholt. Sie gehen mit einer schriftlichen Aufstellung nach Hause, auch wenn wir nicht zusammenarbeiten.',
      },
      {
        title: 'Rahmen',
        duration: '1 Woche',
        text: 'Ein einziger Prozess wird gewählt: der mit dem besten Verhältnis von gewonnener Zeit zu Risiko. Perimeter, Grenzen des Agenten und Kennzahlen stehen schriftlich fest, bevor eine Zeile Code entsteht.',
      },
      {
        title: 'Aufbau',
        duration: '2 bis 4 Wochen',
        text: 'Die Automatisierung wird gebaut und läuft parallel zu Ihrem heutigen Prozess. Sie erhalten die Protokolle ab dem ersten Tag, Fehler eingeschlossen.',
      },
      {
        title: 'Umstellung',
        duration: 'wenn die Zahlen übereinstimmen',
        text: 'Umgestellt wird nur, wenn die Ergebnisse von Agent und Mensch über einen vereinbarten Zeitraum übereinstimmen. Sonst wird korrigiert — oder abgebrochen.',
      },
      {
        title: 'Betrieb',
        duration: 'monatliches Mandat, optional',
        text: 'Überwachung, Anpassungen und Monatsbericht. Kündbar mit 30 Tagen Frist, ohne Strafe, mit vollständiger Übergabe von Code und Dokumentation.',
      },
    ],
    guaranteeTitle: 'Die vier Garantien, vertraglich festgehalten',
    guarantees: [
      {
        title: 'Ein Mensch unterzeichnet',
        text: 'Kein Ergebnis geht raus, ohne dass eine benannte Person es gelesen und freigegeben hat. Diese Person bin ich.',
      },
      {
        title: 'Vollständiges Protokoll',
        text: 'Fehlschläge werden protokolliert wie Erfolge. Ein Protokoll, das nur Erfolge enthält, ist gefälscht.',
      },
      {
        title: 'Sofortiger Stopp',
        text: 'Sie können den Agenten jederzeit mit einer Aktion abschalten, ohne den Umweg über mich.',
      },
      {
        title: 'Umkehrbarkeit',
        text: 'Code, Konfiguration und Dokumentation gehören Ihnen. Sie können damit weiterziehen oder zurückkehren.',
      },
    ],
    ledgerTitle: 'Echter Protokollauszug',
  },

  responsibilities: {
    eyebrow: 'Die Rollenteilung',
    title: 'Was auf Ihrer Seite bleibt.',
    lede: 'Eine ehrliche Automatisierung sagt auch, was sie nicht übernimmt. Diese vier Punkte bleiben bei Ihnen, und zwar bewusst.',
    items: [
      {
        title: 'Ihre Sicherungen',
        text: 'Ich arbeite auf Ihren Systemen, ich ersetze sie nicht. Ihre Backups bleiben Ihr Sicherheitsnetz, und ich prüfe vor dem Start, dass es sie gibt.',
      },
      {
        title: 'Die Zugänge',
        text: 'Zugangsdaten und Rechte bleiben bei Ihnen. Sie geben mir, was nötig ist, und nehmen es zurück, wann Sie wollen.',
      },
      {
        title: 'Der Entscheid zur Umstellung',
        text: 'Ich zeige Ihnen die Zahlen aus dem Parallelbetrieb. Umgestellt — oder abgebrochen — wird von Ihnen.',
      },
      {
        title: 'Eine benannte Freigabeinstanz',
        text: 'Eine Person bei Ihnen begleitet das Dossier und darf nein sagen. Ohne sie driftet ein Automatisierungsprojekt ab, wie gut es technisch auch sei.',
      },
    ],
  },

  dasa: {
    eyebrow: 'Die Erstanalyse',
    title: 'Welches Problem soll die Automatisierung lösen?',
    lede: 'Diese vier Schritte nach Ryan Schuetter (Koerner Office, August 2026) strukturieren unser Erstgespräch.',
    letters: [
      { letter: 'D', title: 'Diagnose', text: 'Wir prüfen, wo eine wiederkehrende Aufgabe andere Arbeiten aufhält und warum.' },
      { letter: 'A', title: 'Ausformulieren', text: 'Sie beschreiben das Problem in Ihren eigenen Worten und sagen, was sich ändern soll.' },
      { letter: 'S', title: 'Systematisieren', text: 'Wir halten den Ablauf, die Regeln und die Ausnahmen fest, damit das Team bei jedem Vorgang gleich vorgehen kann.' },
      { letter: 'A', title: 'Automatisieren', text: 'Erst dann verbinden wir Ihre Werkzeuge und setzen dort KI ein, wo sie hilft.' },
    ],
    note: 'Im kostenlosen Erstgespräch (45 Minuten) bearbeiten wir die ersten beiden Schritte per Video oder vor Ort. Danach entscheiden wir gemeinsam, ob sich die weiteren Schritte lohnen.',
  },

  pricing: {
    eyebrow: 'Preise',
    title: 'Im Voraus angekündigte Pauschalen. Kein verstecktes Software-Abo.',
    lede: 'Ich verkaufe Dienstleistung, keine Lizenzen. Sie bezahlen nicht für ein weiteres Programm: Sie bezahlen für einen laufenden Prozess, und der gehört Ihnen.',
    unit: 'CHF',
    tiers: [
      {
        name: 'Erstanalyse',
        price: 'Kostenlos',
        meta: '45 Minuten · online oder vor Ort',
        text: 'Eine Bestandsaufnahme Ihrer wiederkehrenden Aufgaben, beziffert in Stunden pro Monat, mit der Liste dessen, was automatisierbar ist — und was nicht.',
        includes: [
          'Gespräch von 45 Minuten',
          'Schriftlicher Bericht innert 3 Tagen',
          'Zeit- und Kostenschätzung',
          'Keine Folgeverpflichtung',
        ],
        cta: 'Erstanalyse buchen',
        featured: false,
      },
      {
        name: 'Projekt',
        price: '{min} – {max}',
        meta: 'Pauschale · 2 bis 4 Wochen',
        text: 'Ein durchgehend automatisierter Prozess, in Betrieb genommen und dokumentiert. Der Preis richtet sich nach der Zahl der anzubindenden Systeme, nicht nach meinem Zeitaufwand.',
        includes: [
          'Schriftlicher Rahmen vor dem Start',
          'Aufbau und Inbetriebnahme',
          'Parallelbetriebsphase',
          'Dokumentation und Codeübergabe',
          '30 Tage Nachbesserung inbegriffen',
        ],
        cta: 'Über ein Projekt sprechen',
        featured: true,
      },
      {
        name: 'Mandat',
        price: 'ab {retainer}',
        meta: 'pro Monat · kündbar mit 30 Tagen',
        text: 'Betrieb und Überwachung des Laufenden, laufende Anpassungen, Monatsbericht vorbereitet / beobachtet / geprüft.',
        includes: [
          'Überwachung und Alarmierung',
          'Anpassungen im vereinbarten Umfang inbegriffen',
          'Unterzeichneter Monatsbericht',
          'Priorität bei Störungen',
          'Kündigung mit 30 Tagen, ohne Strafe',
        ],
        cta: 'Über ein Mandat sprechen',
        featured: false,
      },
      {
        name: 'Audit & Compliance',
        price: 'Auf Anfrage',
        meta: 'Web3 · Unternehmen · regulierte Branchen',
        text: 'Sicherheitsreview, Überwachung im Betrieb, Dokumentation für regulatorische Prüfung oder Due Diligence.',
        includes: [
          'Code- und Perimeterreview',
          'Überwachung von Invarianten',
          'Zeitgestempelter Prüfpfad',
          'Dokumentation für die Rechtsberatung',
        ],
        cta: 'Offerte anfragen',
        featured: false,
      },
    ],
    scaleTitle: 'Wie die Pauschale berechnet wird',
    scaleLede: 'Der Preis richtet sich danach, was anzubinden ist, nicht nach meinem Zeitaufwand. Sie können Ihren Fall einordnen, bevor Sie mich anrufen.',
    scaleHead: { level: 'Fall', condition: 'Was ihn kennzeichnet', price: 'Pauschale' },
    scale: [
      { level: 'Einfach', condition: 'Eine Quelle, ein Ziel, Daten bereits geordnet', price: '{simple}' },
      { level: 'Standard', condition: 'Zwei anzubindende Systeme, Daten bereits geordnet', price: '{standard}' },
      {
        level: 'Komplex',
        condition: 'Zwei Systeme, dazu Extraktion aus freien Dokumenten (PDF, E-Mails, Fotos)',
        price: '{complex}',
      },
      {
        level: 'Darüber hinaus',
        condition: 'Drei Systeme oder mehr, oder Daten müssen zuerst geordnet werden',
        price: 'Zwei Projekte',
      },
    ],
    rulesTitle: 'Drei Regeln, die Sie ebenso schützen wie mich',
    rules: [
      {
        title: 'Ein Projekt, ein Prozess',
        text: 'Der Perimeter passt in einen Satz, ohne «und». «Die Bestellungen landen jeden Morgen in einer einzigen Liste» ist ein Projekt. Lieferscheine und Rechnungen dazu machen drei daraus. Erst diese Aufteilung erlaubt einen festen Preis.',
      },
      {
        title: '{deposit} % Anzahlung bei der Rahmenvereinbarung',
        text: 'Der Rest bei der Inbetriebnahme. Nichts wird verrechnet, solange der Perimeter nicht schriftlich festgehalten und unterzeichnet ist.',
      },
      {
        title: 'Überschreitungsgrenze bei {cap} %',
        text: 'Habe ich mich um mehr als die Hälfte verschätzt, breche ich ab: Ich liefere, was funktioniert, dokumentiere den Rest und erstatte anteilig zurück. Sie finanzieren meine Fehleinschätzungen nicht.',
      },
    ],
    notesTitle: 'Was immer gilt',
    notes: [
      'Beträge in Schweizer Franken, exklusive MWST soweit anwendbar.',
      'Die Pauschale steht vor dem Start fest und bewegt sich nicht, solange sich der Perimeter nicht bewegt. Jede unterwegs hinzukommende Anforderung wird als bezifferter Nachtrag geregelt, nie als Überraschungsrechnung.',
      'Keine Lizenzgebühren, kein von mir aufgezwungenes Software-Abo.',
      'Allfällige Drittkosten (Hosting, API) werden separat aufgeführt und zum Selbstkostenpreis verrechnet.',
      'Code und Daten gehören Ihnen, ab dem ersten Ergebnis.',
    ],
  },

  about: {
    eyebrow: 'Über uns',
    title: 'Drei Berufe, ein Code-Editor und eine Regel: nie liefern, was ich nicht prüfen kann.',
    founderTitle: 'Wer Ihnen antwortet',
    founderBody: [
      'Ich bin diplomierter Architekturassistent. Dort habe ich von innen gesehen, was Submissionen, Ausmasse, Protokolle und Nachfassen in der Woche eines Büros ausmachen. Diese Arbeit wird verrechnet, und zwar teuer: es sind Architektenstunden, die in die Produktion von Dokumenten fliessen. Deshalb weiss ich, wovon ich rede, wenn ich in ein Büro, eine Praxis oder eine Treuhand komme.',
      'Seit {gardener} bin ich ausserdem selbstständiger Gemüsegärtner auf einem Waadtländer Betrieb, der seit {since} biologisch bewirtschaftet wird. Dort produziere, liefere und fakturiere ich — und stehe denselben Zwischenfällen gegenüber wie jeder kleine Schweizer Betrieb.',
      'Und ich entwickle: Backend, Integrationen, autonome Systeme, On-Chain-Sicherheit. Autodidaktisch, im Produktivbetrieb, mit echten Nutzern — mich selbst eingeschlossen.',
      'Diese drei Positionen sind kein Marketingargument, sondern eine Arbeitsweise. Ich teste auf den eigenen Kulturen, bevor ich einem Kunden etwas vorschlage. Was eine Erntewoche nicht übersteht, verlässt dieses Haus nicht.',
    ],
    agentTitle: 'E*NKI — die Ausführungsmaschine',
    agentBody: [
      'E*NKI ist das Agentensystem, das ich gebaut habe und mit dem ich Mandate ausführe. Es bereitet vor, führt in einem definierten Perimeter aus und protokolliert alles.',
      'Es ist nicht Ihr Ansprechpartner und kein Produkt, das ich Ihnen verkaufe. Es ist ein Werkzeug unter Mandat, für das ich einstehe. Ein Agent unterzeichnet kein Ergebnis: das tue ich.',
    ],
    governanceTitle: 'Governance',
    governance: [
      {
        title: 'Schriftlicher Perimeter',
        text: 'Was der Agent tun darf, steht vor dem Start schriftlich fest. Alles, was nicht darin steht, löst eine Eskalation an einen Menschen aus.',
      },
      {
        title: 'Freigabe wesentlicher Änderungen',
        text: 'Strukturelle Änderungen brauchen eine ausdrückliche menschliche Freigabe. Kleinere Korrekturen werden protokolliert und berichtet.',
      },
      {
        title: 'Lückenlose Nachvollziehbarkeit',
        text: 'Zeitgestempeltes Protokoll, Fehlschläge eingeschlossen, während der Mandatsdauer jederzeit für Sie einsehbar.',
      },
      {
        title: 'Kein Interessenkonflikt',
        text: 'Ich verkaufe keine Lizenzen weiter, beziehe keine Herstellerprovision und platziere keine Finanzanlagen. Meine Vergütung stammt ausschliesslich aus der Dienstleistung.',
      },
    ],
    ethicsTitle: 'Was ich nicht mache',
    ethics: [
      'Einen Stellenabbau automatisieren und ihn als Effizienzgewinn verkaufen.',
      'Ein System liefern, das ich seiner Endnutzerin nicht erklären kann.',
      'Einen Agenten eine Nachricht schreiben lassen, die vorgibt, von einem Menschen zu stammen.',
      'Personendaten aus dem vereinbarten Perimeter herausführen, aus welchem technischen Grund auch immer.',
    ],
  },

  contact: {
    eyebrow: 'Kontakt',
    title: 'Drei Minuten, um zu wissen, wo Sie anfangen.',
    lede: 'Beantworten Sie fünf Fragen: Ich weise Ihnen den passenden Weg zu und bereite das Gespräch mit Ihrem Kontext vor. Kein Konto nötig.',
    directTitle: 'Oder direkt',
    directText: 'Wenn Sie schon wissen, was Sie wollen, schreiben Sie mir.',
    emailLabel: 'E-Mail',
    phoneLabel: 'Telefon',
    bookLabel: 'Termin reservieren',
    availability: 'Erstanalysen das ganze Jahr. Neue Projekte ab November: bis dahin bin ich mitten in der Erntesaison, und ich sage das lieber, als Sie es ausbaden zu lassen.',
    responsePrefix: 'Antwort innert',
  },

  qualifier: {
    title: 'Qualifizierungsfragebogen',
    step: 'Frage',
    of: 'von',
    next: 'Weiter',
    back: 'Zurück',
    restart: 'Neu starten',
    resultEyebrow: 'Empfohlener Weg',
    resultLead: 'Aufgrund Ihrer Antworten ist das der passendste Startpunkt.',
    seePathway: 'Diesen Weg im Detail ansehen',
    continue: 'Weiter zum Formular',
    open: {
      legend: 'Zwei Fragen, in Ihren Worten',
      optional: 'Freiwillig — aber genau das macht meine Antwort brauchbar statt allgemein.',
      blockerLabel: 'Was blockiert Sie heute?',
      blockerPlaceholder: 'Keine Zeit zum Einarbeiten, Angst vor Kontrollverlust, unklares Budget, eine schlechte Erfahrung…',
      triedLabel: 'Was haben Sie bereits versucht?',
      triedPlaceholder: 'Eine aufgegebene Software, ein Dienstleister, eine Tabelle die gewachsen ist, gar nichts…',
    },
    questions: [
      {
        id: 'org',
        legend: 'Ihre Struktur, heute',
        options: [
          { value: 'artisan', label: 'Selbstständig, Handwerk, Laden oder Betrieb — weniger als 5 Personen' },
          { value: 'service', label: 'Dienstleistungs-KMU mit Team — 5 bis 20 Personen' },
          { value: 'web3', label: 'Blockchain-Startup, DAO oder Protokoll' },
          { value: 'sme', label: 'Unternehmen von 20 bis 100 Personen, mehrere Abteilungen' },
        ],
      },
      {
        id: 'goal',
        legend: 'Was Ihnen am meisten Zeit kostet',
        options: [
          { value: 'admin', label: 'Administration: Bestellungen, Rechnungen, Erfassung, Papierkram' },
          { value: 'clients', label: 'Kundenbeziehung: Offerten, Nachfassen, Termine, Support' },
          { value: 'agent', label: 'Überwachung und autonomer Betrieb, auch on-chain' },
          { value: 'process', label: 'Interne Prozesse über mehrere Werkzeuge oder Abteilungen' },
        ],
      },
      {
        id: 'level',
        legend: 'Ihre Erfahrung mit KI',
        options: [
          { value: 'none', label: 'Keine — ich habe solche Werkzeuge nie genutzt' },
          { value: 'some', label: 'Ich nutze einige Werkzeuge, habe aber nichts automatisiert' },
          { value: 'building', label: 'Wir entwickeln bereits intern' },
        ],
      },
      {
        id: 'data',
        legend: 'Ihre Anforderungen an die Daten',
        options: [
          { value: 'standard', label: 'Nichts besonders Sensibles' },
          { value: 'sensitive', label: 'Kunden- oder Gesundheitsdaten — revDSG / DSGVO strikt einzuhalten' },
          { value: 'regulated', label: 'Regulierte Branche — FINMA, GwG oder gleichwertig' },
        ],
      },
      {
        id: 'horizon',
        legend: 'Ihr Zeithorizont',
        options: [
          { value: 'now', label: 'Dringend, noch diesen Monat' },
          { value: 'quarter', label: 'Dieses Quartal' },
          { value: 'explore', label: 'Ich sondiere, ohne festes Datum' },
        ],
      },
    ],
  },

  form: {
    title: 'Schreiben Sie mir',
    lede: 'Ihre Antworten aus dem Fragebogen werden automatisch in die Nachricht übernommen.',
    name: 'Name',
    org: 'Unternehmen oder Betrieb',
    email: 'E-Mail',
    phone: 'Telefon (optional)',
    message: 'Ihre Situation in wenigen Zeilen',
    messagePlaceholder: 'Was Ihnen Zeit kostet, was Sie bereits versucht haben, Ihr Zeithorizont…',
    pathway: 'Weg',
    consent:
      'Ich bin einverstanden, dass diese Angaben zur Kontaktaufnahme verwendet werden. Sie werden weder verkauft noch anderweitig genutzt.',
    humanNote: 'Ich lese jede Antwort selbst. Keine automatische Antwort, kein Agent, der an meiner Stelle antwortet.',
    submit: 'Nachricht senden',
    sending: 'Wird gesendet…',
    successTitle: 'Nachricht gesendet',
    successText:
      'Sie erhalten innert {time} eine Antwort. Falls nichts ankommt, prüfen Sie den Spam-Ordner und schreiben Sie direkt an {email}.',
    errorTitle: 'Senden fehlgeschlagen',
    errorText:
      'Das Formular konnte den Server nicht erreichen. Schreiben Sie direkt an {email} — die Nachricht bleibt unten stehen und kann kopiert werden.',
    mailtoNotice:
      'Die Nachricht öffnet sich vorausgefüllt in Ihrem Mailprogramm. Sie wird erst nach Ihrer Bestätigung versendet.',
    required: 'Pflichtfeld',
    invalidEmail: 'Unvollständige E-Mail-Adresse',
    consentRequired: 'Bitte kreuzen Sie dieses Feld an, damit ich Ihnen antworten darf.',
  },

  faq: {
    eyebrow: 'Häufige Fragen',
    title: 'Was man mich vor der Unterschrift fragt.',
    items: [
      {
        q: 'Muss ich meine bestehenden Werkzeuge wechseln?',
        a: 'Fast nie. Die Automatisierung setzt sich zwischen Ihre bestehenden Werkzeuge. Ein funktionierendes Werkzeug zu ersetzen ist der sicherste Weg, ein Projekt sechs Monate zu blockieren.',
      },
      {
        q: 'Wie lange bis zu einem konkreten Ergebnis?',
        a: 'Zwei bis vier Wochen bis zum ersten Prozess im Parallelbetrieb. Die Erstanalyse liefert bereits nach 45 Minuten eine bezifferte Aufstellung.',
      },
      {
        q: 'Was, wenn Sie nicht mehr verfügbar sind?',
        a: 'Code, Konfiguration und Dokumentation liegen ab dem ersten Ergebnis bei Ihnen, in Standardformaten. Ein anderer Entwickler kann das Dossier ohne mich übernehmen.',
      },
      {
        q: 'Arbeiten Sie auch ausserhalb der Westschweiz?',
        a: 'Ja, remote in der ganzen Schweiz und der EU. Vor-Ort-Termine beschränken sich auf die Westschweiz und den Genferseebogen, ausser das Mandat rechtfertigt anderes.',
      },
      {
        q: 'Werden meine Daten zum Trainieren von Modellen genutzt?',
        a: 'Nein. Ihre Daten dienen der Ausführung Ihres Mandats, sonst nichts. Bearbeitungen, Hosting und allfällige Unterauftragnehmer stehen in einem Verzeichnis, das Sie erhalten.',
      },
      {
        q: 'Wie klein darf ein Betrieb sein?',
        a: 'Eine Person genügt. Der erste Kunde von Helvetic Vault ist ein Gemüsebaubetrieb: Wenn der Zeitgewinn real ist, spielt die Grösse keine Rolle.',
      },
      {
        q: 'Fakturieren Sie in Kryptowährung?',
        a: 'Nein. Rechnung in Schweizer Franken, Zahlung per Bank. On-Chain-Technologien sind ein technisches Fachgebiet, kein aufgezwungenes Zahlungsmittel.',
      },
      {
        q: 'Und wenn mein Projekt nicht machbar ist?',
        a: 'Dann sage ich es in der Erstanalyse, kostenlos. Ein Mandat auf wackligem Perimeter kostet beide Seiten mehr als eine ehrliche Absage.',
      },
    ],
  },

  cta: {
    title: 'Die Erstanalyse ist kostenlos und verpflichtet Sie zu nichts.',
    text: 'Fünfundvierzig Minuten, eine schriftliche Aufstellung dessen, was bei Ihnen automatisierbar ist, und eine Zahl. Was Sie damit tun, bleibt Ihnen überlassen.',
    primary: 'Termin vereinbaren',
    secondary: 'Zum Fragebogen',
  },

  footer: {
    tagline: 'Wir überstürzen nichts, wir kultivieren.',
    nav: 'Navigation',
    legalNav: 'Rechtliches',
    contactNav: 'Kontakt',
    languageNav: 'Sprache',
    rights: 'Alle Rechte vorbehalten.',
    builtWith: 'Statische Website, ohne Werbetracker und ohne Analyse-Cookies.',
  },

  legal: {
    title: 'Impressum',
    updated: 'Letzte Aktualisierung',
    sections: [
      {
        h: 'Herausgeber',
        p: 'Diese Website wird herausgegeben von {legalName}, {address}. Kontakt: {email}.',
      },
      {
        h: 'Eintragung',
        p: 'Unternehmens-Identifikationsnummer (UID): {ide}. MWST-Nummer: {vat}. Fehlt eine Nummer, ist die Eintragung im Gang und die Angabe wird nach Zuteilung veröffentlicht.',
      },
      {
        h: 'Hosting',
        p: 'Die Website wird als statische Dateien gehostet. Name und Sitzland des Hosters werden auf Anfrage an {email} bekannt gegeben.',
      },
      {
        h: 'Urheberrecht',
        p: 'Texte, Struktur und Gestaltung dieser Website sind Eigentum des Herausgebers. Vollständige Vervielfältigung ohne schriftliche Zustimmung ist untersagt. Im Rahmen eines Mandats erstellte Ergebnisse gehören gemäss Dienstleistungsvertrag der Kundschaft.',
      },
      {
        h: 'Art der Leistungen',
        p: 'Die angebotenen Leistungen sind Auftrag im Sinne der Artikel 394 ff. des Obligationenrechts: Der Herausgeber verpflichtet sich zur sorgfältigen Ausführung der vereinbarten Arbeiten, ohne Garantie eines bestimmten Ergebnisses. Der genaue Perimeter, die Haftungsgrenzen und das Eigentum an den Ergebnissen richten sich nach dem mit der Kundschaft unterzeichneten Vertrag, der dem Inhalt dieser Website vorgeht.',
      },
      {
        h: 'Haftung',
        p: 'Die hier veröffentlichten Angaben dienen der Information und stellen weder Rechts- noch Finanzberatung noch eine Erfolgsgarantie dar. Der Herausgeber lehnt jede Haftung für eine Verwendung ohne formalisiertes Mandat ab.',
      },
      {
        h: 'Anwendbares Recht',
        p: 'Für diese Website und die daraus folgenden Leistungen gilt Schweizer Recht. Gerichtsstand ist der Sitz des Herausgebers, unter Vorbehalt zwingender Konsumentenschutzbestimmungen.',
      },
    ],
  },

  privacy: {
    title: 'Datenschutz',
    updated: 'Letzte Aktualisierung',
    lede: 'Dieses Dokument beschreibt, was diese Website erhebt, wozu, und was Sie verlangen können. Es richtet sich nach dem revidierten Schweizer Datenschutzgesetz (revDSG) und, soweit anwendbar, nach der DSGVO.',
    sections: [
      {
        h: 'Verantwortlicher',
        p: '{legalName}, {address}. Anfragen zu Ihren Daten: {email}.',
      },
      {
        h: 'Was die Website erhebt',
        p: 'Die Website ist statisch und verwendet keine Analyse-Cookies, keine Werbetracker und keine eingebetteten sozialen Netzwerke. Erhoben werden ausschliesslich die Angaben, die Sie freiwillig im Kontaktformular eintragen.',
      },
      {
        h: 'Formulardaten',
        p: 'Name, Unternehmen, E-Mail-Adresse, optionale Telefonnummer, Antworten aus dem Fragebogen und Inhalt Ihrer Nachricht. Einziger Zweck: Sie zu kontaktieren und das Gespräch vorzubereiten. Rechtsgrundlage: Ihre jederzeit widerrufbare Einwilligung.',
      },
      {
        h: 'Aufbewahrungsdauer',
        p: 'Zwölf Monate ohne Folgeauftrag, danach Löschung. Bei einem Mandat gilt die gesetzliche Aufbewahrungsfrist für Schweizer Geschäftsunterlagen.',
      },
      {
        h: 'Weitergabe an Dritte',
        p: 'Kein Verkauf, keine Weitergabe zu Werbezwecken. Allfällige technische Dienstleister für Formularempfang oder Hosting handeln als Auftragsverarbeiter und werden auf Anfrage genannt.',
      },
      {
        h: 'Ihre Rechte',
        p: 'Auskunft, Berichtigung, Löschung, Widerspruch und Datenübertragbarkeit. Eine Anfrage an {email} wird innert dreissig Tagen beantwortet. Sie können sich zudem an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) oder an die Aufsichtsbehörde Ihres EU-Wohnsitzlandes wenden.',
      },
      {
        h: 'Daten aus einem Mandat',
        p: 'Sie unterliegen einem separaten Auftragsverarbeitungsvertrag mit schriftlich festgelegtem Perimeter, Hosting-Standort, Fristen und Sicherheitsmassnahmen. Diese Daten werden nie zum Trainieren von Modellen verwendet.',
      },
    ],
  },

  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Zu dieser Adresse gibt es keine Seite. Der Inhalt wurde vielleicht verschoben, oder der Link ist unvollständig.',
    cta: 'Zurück zur Startseite',
  },

  seo: {
    home: {
      title: 'KI-Agenten-Automatisierung für Schweizer KMU',
      description:
        'Begleitung Schweizer KMU zur Automatisierung mit KI-Agenten. Kostenlose Erstanalyse, im Voraus angekündigte Pauschalen, jedes Ergebnis von einem Menschen geprüft und unterzeichnet. Kanton Waadt.',
    },
    services: {
      title: 'Unsere Leistungen — vier Wege',
      description:
        'Einstieg, Betrieb, Agentic & Web3, Unternehmen: vier Automatisierungswege, passend zu Ihrer Grösse und Branche.',
    },
    method: {
      title: 'Unsere Methode — vorbereitet, beobachtet, geprüft',
      description:
        'Unser Vertrauensstandard: Sie sehen, was der Agent vorgeschlagen hat, was er getan hat und wer es freigegeben hat. Vollständiges Protokoll, sofortiger Stopp, Umkehrbarkeit.',
    },
    engine: {
      title: 'Die Maschine — die Methode als öffentlicher Code',
      description:
        'Die Garantien der Methode stehen in einer Ausführungsmaschine mit öffentlichem Code: nichts geht ohne menschliche Unterschrift raus, gekreuzter Perimeter, verkettetes Protokoll.',
    },
    pricing: {
      title: 'Preise — kostenlose Erstanalyse, transparente Pauschalen',
      description:
        'Kostenlose Erstanalyse, Projekt zum Pauschalpreis, monatliches Mandat mit 30 Tagen Kündigungsfrist. Kein aufgezwungenes Software-Abo, Code und Daten gehören Ihnen.',
    },
    about: {
      title: 'Über uns — Bio-Gemüsebauer und Entwickler',
      description:
        'Ein Bio-Gemüsebauer aus dem Kanton Waadt, der KI-Agenten entwickelt und sie auf dem eigenen Betrieb testet, bevor er sie Kundinnen und Kunden vorschlägt.',
    },
    contact: {
      title: 'Kontakt — Ihr Weg in 3 Minuten',
      description:
        'Qualifizierungsfragebogen mit fünf Fragen, danach ein kostenloses Gespräch von 45 Minuten. Kein Konto nötig.',
    },
    legal: { title: 'Impressum', description: 'Impressum der Website Helvetic Vault.' },
    privacy: {
      title: 'Datenschutz',
      description: 'Bearbeitung von Personendaten nach revidiertem Schweizer DSG und DSGVO.',
    },
  },
};

export default de;
