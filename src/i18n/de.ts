import type { Dict } from './fr';

/** Orthographe suisse : « ss » partout, jamais « ß ». */
const de: Dict = {
  code: 'de',
  label: 'Deutsch',
  htmlLang: 'de-CH',

  nav: {
    services: 'Leistungen',
    engine: 'E*NKI engine',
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
    ledgerCaption: "Drei Beispiele aus der Landwirtschaft zeigen den Unterschied zwischen Vorschlag, Ausführung und menschlicher Prüfung.",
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
    eyebrow: 'E*NKI engine',
    title: 'Die souveräne, öffentliche und prüfbare Maschine hinter jedem Mandat.',
    lede: 'E*NKI engine orchestriert Ihre Agenten in einem schriftlichen Perimeter. Der Code ist auf GitHub öffentlich, unter der Lizenz GNU AGPL-3.0: Sie können ihn lesen, prüfen lassen und übernehmen. Keine Blackbox, kein geschlossenes Format.',
    repoCta: 'Code auf GitHub ansehen',
    pageCta: 'E*NKI engine entdecken',
    repoNote: 'Lizenz {license} · öffentliches Repository · kein Konto nötig',
    commercial: 'Für den Betrieb als geschlossener Dienst steht eine kommerzielle Lizenz zur Verfügung.',
    transparencyTitle: 'Vollständige Transparenz',
    transparencyLede: 'Eine Garantie, die man nicht prüfen kann, ist keine Garantie. Die Maschine ist veröffentlicht, damit Sie, Ihre Informatik oder eine Prüfstelle sie kontrollieren können.',
    transparency: [
      {
        title: 'Öffentlicher Code, vollständig prüfbar',
        text: 'Das GitHub-Repository enthält die Maschine, die Schutzmechanismen und die Dokumentation. Nichts liegt hinter einem geschlossenen Binary.',
      },
      {
        title: 'Echte Umkehrbarkeit',
        text: 'Konfiguration, Protokolle und Code bleiben ausserhalb des Werkzeugs lesbar. Sie können die Instanz übernehmen, weitergeben oder zurückgehen.',
      },
      {
        title: 'Kein geschlossenes Format',
        text: 'Notizen, Perimeter und Spuren sind Standarddateien. Wenn Sie aufhören, behalten Sie, was Ihnen gehört.',
      },
      {
        title: 'Lizenz GNU AGPL-3.0',
        text: 'Die offene Nutzung ist durch die AGPL-3.0 gedeckt. Ein geschlossener oder kommerzieller Betrieb ausserhalb dieses Rahmens braucht eine eigene kommerzielle Lizenz.',
      },
    ],
    sovereigntyTitle: 'Schweizer und frankophone Souveränität',
    sovereigntyLede: 'E*NKI engine ist für KMU und Selbständige in der Schweiz und im frankophonen Raum, Europa und EWR, im Rahmen von nDSG und DSGVO gedacht.',
    sovereignty: [
      {
        title: 'Residenz nach Wahl',
        text: 'Die Daten können in der Schweiz, im EWR oder lokal bei Ihnen bleiben. Eine Übermittlung ausserhalb dieses Rahmens wird abgelehnt, ausser bei schriftlicher Bewilligung.',
      },
      {
        title: 'Selbsthosting mit Docker',
        text: 'Jeder Kunde kann seine Instanz mit Docker im Single-Tenant-Betrieb starten: eine Maschine, ein Dossier, keine Vermischung mit anderen Kunden.',
      },
      {
        title: 'Hybrides Gateway',
        text: 'Die Daten bleiben bei Ihnen; nur vereinbarte Verarbeitungen laufen über das Gateway. Die Wahl fällt beim Scoping, nicht im Nachhinein.',
      },
      {
        title: 'nDSG und DSGVO',
        text: 'Die Maschine verlangt die menschliche Freigabe bei automatisierten Einzelentscheidungen, gemäss Art. 21 nDSG und Art. 22 DSGVO.',
      },
    ],
    safeguardsTitle: 'Schutzmechanismen und Sicherheit by Design',
    safeguardsLede: 'Die Kontrollen sind keine Betriebsanweisungen. Sie sitzen in der Maschine, vor jeder Ausführung.',
    safeguards: [
      {
        title: 'Strikte Mandantentrennung',
        text: 'Jede Instanz trägt ihre Kennung in Sitzung, Protokoll, Werkzeugregister und Übergaben. Eine Vermischung von Dossiers ist ein Fehler, keine Warnung.',
      },
      {
        title: 'Action Firewall',
        text: 'Eine deterministische Aktionsfirewall prüft jeden Werkzeugaufruf vor der Ausführung. Was den Perimeter verlässt, wird abgewiesen, ohne vom Agenten verhandelbare Ausnahme.',
      },
      {
        title: 'Menschliche Freigabe, fail-closed',
        text: 'Keine kritische Aktion geht ohne ausdrückliche Freigabe einer benannten Person hinaus. Im Zweifel hält die Maschine an: sie unterstellt nie eine Zustimmung.',
      },
      {
        title: 'Schutz vor Prompt-Injection',
        text: 'Spotlighting trennt vertrauenswürdige Anweisungen von externen Inhalten. Ein Dokument oder eine E-Mail kann sich nicht als Anweisung der Maschine ausgeben.',
      },
      {
        title: 'Verkettetes Audit-Protokoll',
        text: 'Das Protokoll ist append-only und prüfbar. Jede Zeile trägt den Fingerabdruck der vorherigen; Löschen oder Ändern bricht die Kette.',
      },
    ],
    guaranteesTitle: 'Die Garantien, im Code',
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
    onboardingTitle: 'Geführtes Onboarding, ohne technische Dateien',
    onboardingLede: 'Schon beim ersten Start bringt E*NKI engine eine eigene Empfangspersona mit. Sie stellt sich vor und führt Sie in sieben Schritten durch die vollständige Einrichtung.',
    onboarding: [
      { title: 'Unternehmen', text: 'Name, Branche, Teamgrösse und Land: der Rahmen Ihrer Instanz.' },
      { title: 'Anwendungsfälle', text: 'Die zu automatisierenden Aufgaben, nach Ihrem tatsächlichen Geschäft.' },
      { title: 'Autonomie und Freigabe', text: 'Was der Agent allein vorbereiten darf, und was Ihre Zustimmung braucht.' },
      { title: 'Residenz und Rechtsrahmen', text: 'Schweiz, EWR oder lokal, mit nDSG, DSGVO oder beidem.' },
      { title: 'Anbindungen', text: 'Die zu verbindenden Werkzeuge, jeweils mit den geringsten nötigen Rechten.' },
      { title: 'Persona nach Mass', text: 'Name, Ton, Sprache und Grenzen des Agenten, der für Sie arbeitet.' },
      { title: 'Budget und Stopp', text: 'Nutzungslimiten, unterzeichnende Person und Kontakt für den Not-Aus.' },
    ],
    standardsTitle: 'Offene Standards',
    standardsLede: 'E*NKI engine stützt sich auf die Interoperabilitätsstandards von Ende 2026, damit Ihre Werkzeuge und Anbieter ohne Lock-in andocken können.',
    standards: [
      {
        title: 'MCP mit gepinntem Manifest',
        text: 'Werkzeuge werden pro Mandant deklariert. Das Manifest ist per SHA-256-Fingerabdruck gepinnt: eine geänderte Anbindung bleibt nicht unbemerkt.',
      },
      {
        title: 'A2A v1.0.0',
        text: 'Jede Instanz veröffentlicht eine Agent Card nach A2A v1.0.0, damit andere Agenten sie ohne Hausprotokoll finden können.',
      },
      {
        title: 'Agent Skills',
        text: 'Die Fachbausteine folgen dem Format Agent Skills: zuerst Auffinden, dann Aktivieren, mit schrittweisem Laden.',
      },
    ],
    ownTitle: 'Was Sie besitzen',
    own: [
      'Die Konfiguration Ihrer Instanz: Perimeter, Datenquellen, Einstellungen',
      'Das vollständige Protokoll von allem Vorbereiteten, Ausgeführten und Freigegebenen',
      'Den Code von E*NKI engine und der Bausteine, unter der Lizenz GNU AGPL-3.0',
      'Kein proprietäres Format, keine geschlossene Lizenz, keine Abhängigkeit von mir',
    ],
    stackTitle: 'Was läuft, und wo',
    stackLede: 'Ich verbinde E*NKI engine mit KI-Agenten und einer Wissensbasis, die Ihr Team selbst pflegen kann.',
    stack: [
      {
        name: 'E*NKI engine',
        role: 'die Maschine',
        text: 'Der Code, den ich geschrieben habe: Perimeter, Action Firewall, menschliche Freigabe, verkettetes Protokoll. Lizenz GNU AGPL-3.0, öffentliches Repository, mit dem Mandat übergeben.',
      },
      {
        name: 'Hermes Agent — Nous Research',
        role: "Koordination der Agenten",
        text: "Hermes koordiniert spezialisierte Agenten, nutzt geprüfte Abläufe und verfolgt Termine. Ich entwickle die Schnittstellen und wähle mit Ihnen passende Modelle aus.",
      },
      {
        name: 'Obsidian',
        role: 'das Gedächtnis Ihrer Instanz',
        text: 'Ihre Notizen und die Schlussfolgerungen des Agenten sind Textdateien auf Ihrer Festplatte, lesbar mit jedem Editor. Kostenlos für den beruflichen Einsatz. Wenn Sie alles beenden, behalten Sie die Dateien.',
      },
    ],
    deployTitle: 'Zwei Modi, und was in jedem hinausgeht',
    deployLede: "Beide Varianten lassen sich mit getrennten Aufgaben und Zugriffsrechten kombinieren. Wir bestimmen Modell und Datenflüsse für jeden Schritt.",
    deploy: [
      {
        name: 'Vollständig lokal',
        flow: "Verarbeitung auf Ihrer Infrastruktur",
        text: "Das Modell läuft auf Ihrer Hardware. Für rein lokale Abläufe prüfen wir auch Speicherung, Backups, Tool-Verbindungen und Hilfsdienste. Die Docker-Instanz im Single-Tenant-Betrieb bleibt bei Ihnen.",
      },
      {
        name: 'Hybridmodus',
        flow: "Daten bei Ihnen, vereinbarte Verarbeitung",
        text: "Das hybride Gateway lässt die Daten in Ihrem Perimeter. Der Modellanbieter erhält nur, was für den jeweiligen Schritt freigegeben wurde.",
      },
    ],
    limitsTitle: 'Was es noch nicht kann',
    limitsLede: 'Ein Anbieter, der nur Stärken hat, ist nicht glaubwürdig. Hier der reale Stand, heute.',
    limits: [
      'Die Bausteine lesen Dateien, noch nicht Ihre gesamte Fachsoftware. Jede echte Anbindung wird beim Scoping entwickelt, eine nach der anderen.',
      'Die Unterschrift trägt einen Personennamen, noch keinen persönlichen kryptografischen Schlüssel. Das Protokoll ist prüfbar; die Identität des Unterzeichnenden beruht auf Ihrer Organisation.',
      'Helvetic Vault installiert und betreibt E*NKI engine im Rahmen eines Mandats, mit schriftlichem Perimeter. Das geführte Onboarding erspart technische Dateien; es ersetzt das Scoping nicht.',
    ],
    why: 'Warum das alles öffentlich machen? Weil eine Garantie, die man nicht prüfen kann, keine Garantie ist. Wenn Sie zwischen zwei Anbietern schwanken, verlangen Sie den Code des anderen.',
  },

  services: {
    eyebrow: 'Leistungen',
    title: "Welche Unterstützung passt zu Ihnen?",
    lede: "Beginnen Sie mit einer Aufgabe, verbinden Sie mehrere Abteilungen oder lassen Sie ein eigenes System entwickeln. Diese Optionen dienen als Einstieg.",
    cta: 'Diesen Weg ansehen',
    deliverablesTitle: 'Was Sie erhalten',
    examplesTitle: 'Konkrete Beispiele',
    allCta: 'In 3 Minuten meinen Weg finden',
  },

  pathways: {
    discovery: {
      name: 'Einstieg',
      for: "Selbstständige und kleine Teams",
      promise: "Eine erste Aufgabe an KI delegieren.",
      lede: "Wir bestimmen das Ziel, die nötigen Werkzeuge und die Entscheidungen, die bei Ihnen bleiben.",
      fears: [
        {
          q: 'Verliere ich die Kontrolle über meinen Betrieb?',
          a: 'Nein. Der Agent darf nichts entscheiden. Er bereitet vor, führt aus, was Sie freigegeben haben, und stoppt, sobald er den Rahmen verlässt. Passwörter und Zugänge bleiben bei Ihnen.',
        },
        {
          q: 'Ersetzt das meine Angestellten?',
          a: "Sie entscheiden, was Sie delegieren. Agenten können ganze Aufträge ausführen. Ihr Team behält die vereinbarten Entscheidungen und Ausnahmefälle in der Hand.",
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
        "Gemeinsam festgelegtes Ziel mit messbaren Kriterien",
        "Ein erster durchgängig automatisierter Auftrag",
        'Eine Seite Anleitung in einfacher Sprache, ohne Fachjargon',
        'Ein Not-Aus: Sie stoppen alles selbst, mit einer Aktion',
      ],
      examples: [
        "Passende Interessenten finden und persönliche Anschreiben vorbereiten",
        "Ein freigegebenes Motiv für alle Kampagnenformate aufbereiten",
        "Vor jedem Termin die relevanten Informationen zusammentragen",
        "Beschlüsse aus Sitzungen in Aufgaben umsetzen und Fristen überwachen",
      ],
    },
    operations: {
      name: 'Betrieb',
      for: "Kreation · Verkauf · Aussendienst · Verwaltung · Kundendienst",
      promise: "Teams und Werkzeuge von der Anfrage bis zur Lieferung verbinden.",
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
        "Automatisierung von 2 bis 4 gemeinsam gewählten Abläufen",
        "Anbindung an Ihre bestehenden Programme",
        'Bearbeitungsverzeichnis und Konformitätsdokumentation revDSG / DSGVO',
        'Monatliches Dashboard vorbereitet / beobachtet / geprüft',
      ],
      examples: [
        "Vertrieb · Kontakte qualifizieren, Offerten erstellen und Antworten prüfen",
        "Kommunikation · Bilder und Videos nach Briefing erstellen und vor Veröffentlichung freigeben lassen",
        "Baustellen · nach Lieferverzug neu planen und betroffene Teams informieren",
        "Recherche · Quellen abgleichen und Folgeaufgaben zuweisen",
        "Kundendienst · Vorgeschichte abrufen, Antwort vorbereiten und Lösung nachverfolgen",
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
      for: "Mehrere Teams, Standorte oder Systeme",
      promise: "Bewährte Abläufe im ganzen Unternehmen einsetzen.",
      lede: "Wir messen die Ergebnisse in einer Abteilung. Weitere Teams können den Ablauf mit eigenen Werkzeugen, Zugriffsrechten und Freigaberegeln übernehmen.",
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
    title: "Jeder Schritt ist nachvollziehbar.",
    lede: "Wir legen das Ziel und die Messung fest. Sie sehen, was der Agent vorbereitet, ausführt und zur Prüfung vorlegt.",
    stepsTitle: 'Der Ablauf, vom ersten Gespräch bis zur Inbetriebnahme',
    steps: [
      {
        title: 'Erstanalyse',
        duration: '45 Min. · kostenlos',
        text: "Wir klären Ihr Ziel und die Rahmenbedingungen. Innerhalb von drei Tagen erhalten Sie eine schriftliche Einschätzung, auch ohne Folgeauftrag.",
      },
      {
        title: 'Rahmen',
        duration: '1 Woche',
        text: "Wir wählen einen ersten Auftrag und geeignete Kennzahlen wie vereinbarte Gespräche, freigegebene Inhalte oder eingehaltene Termine. Die Berechtigungen halten wir vor der Entwicklung fest.",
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
    ledgerTitle: "Wie lese ich ein Aktivitätsprotokoll?",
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
    agentTitle: 'E*NKI engine',
    agentBody: [
      'E*NKI engine ist die Ausführungsmaschine, die ich gebaut habe und mit der ich Mandate ausführe. Sie bereitet vor, führt in einem definierten Perimeter aus und protokolliert alles. Der Code ist öffentlich, unter der Lizenz GNU AGPL-3.0.',
      'Sie ist nicht Ihr Ansprechpartner. Helvetic Vault führt ein Mandat, keine geschlossene Lizenz. Ein Agent unterzeichnet kein Ergebnis: das tue ich.',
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
    title: "Sprechen wir über Ihr Projekt.",
    lede: "Beschreiben Sie Ihre Idee frei oder lassen Sie sich von fünf Fragen leiten.",
    directTitle: 'Oder direkt',
    directText: 'Wenn Sie schon wissen, was Sie wollen, schreiben Sie mir.',
    emailLabel: 'E-Mail',
    phoneLabel: 'Telefon',
    bookLabel: 'Termin reservieren',
    availability: "Kostenlose Erstgespräche das ganze Jahr. Wir vereinbaren den Starttermin vor jedem Auftrag.",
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
          { value: 'artisan', label: "Selbstständig oder Team mit weniger als 5 Personen" },
          { value: 'service', label: "Team mit 5 bis 19 Personen" },
          { value: 'web3', label: 'Blockchain-Startup, DAO oder Protokoll' },
          { value: 'sme', label: "Unternehmen ab 20 Personen" },
        ],
      },
      {
        id: 'goal',
        legend: "Was möchten Sie vor allem erreichen?",
        options: [
          { value: 'admin', label: 'Administration: Bestellungen, Rechnungen, Erfassung, Papierkram' },
          { value: 'clients', label: 'Kundenbeziehung: Offerten, Nachfassen, Termine, Support' },
          { value: 'agent', label: "Web3 und Blockchain-Automatisierung" },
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
    messagePlaceholder: "Ihr Ziel, Ihre Werkzeuge und was Sie heute bremst …",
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
    mailtoButton: "E-Mail-Programm öffnen",
    mailtoReady: "Entwurf bereit zum Senden",
    mailtoNotice: "Senden Sie den Entwurf in Ihrem E-Mail-Programm. Falls es sich nicht öffnet, kopieren Sie Ihre Nachricht und schreiben Sie an {email}.",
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
        a: "Das Erstgespräch dauert 45 Minuten. Sie erhalten den Bericht innerhalb von drei Tagen. Für einen ersten Parallelbetrieb rechnen wir je nach Schnittstellen mit zwei bis vier Wochen.",
      },
      {
        q: 'Was, wenn Sie nicht mehr verfügbar sind?',
        a: 'Code, Konfiguration und Dokumentation liegen ab dem ersten Ergebnis bei Ihnen, in Standardformaten. Ein anderer Entwickler kann das Dossier ohne mich übernehmen.',
      },
      {
        q: 'Kann ich den Code von E*NKI engine lesen?',
        a: 'Ja. E*NKI engine ist auf GitHub öffentlich, unter der Lizenz GNU AGPL-3.0. Sie können ihn prüfen, prüfen lassen und übernehmen. Für den Betrieb als geschlossener Dienst steht eine kommerzielle Lizenz zur Verfügung.',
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
    text: "Im 45-minütigen Gespräch bestimmen wir das Ziel. Innerhalb von drei Tagen erhalten Sie eine schriftliche Einschätzung des erwarteten Nutzens und der Kosten.",
    primary: 'Termin vereinbaren',
    secondary: 'Zum Fragebogen',
  },

  footer: {
    tagline: "Ihre KI. Ihre Regeln.",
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
        p: "Keine Analyse-Cookies oder Werbetracker. Bei aktiver Buchung dienen Name, E-Mail, freiwilliges Anliegen, Sprache und Termin der Organisation und Benachrichtigung. Hosting- und E-Mail-Anbieter verarbeiten die dafür nötigen Daten. Buchungen werden 365 Tage nach dem Termin gelöscht. Technische Protokolle bleiben 90 Tage gespeichert. Geben Sie den persönlichen Link nicht weiter.",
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
    booking: {"title": "Termin · KI-Erstgespräch in der Schweiz", "description": "Ein erstes Gespräch von 45 Minuten planen, einen Termin verschieben oder Jean-Daniel kontaktieren."},
    academy: {title: "KI-Akademie · Skills erstellen und Routinen planen", description: "Neun freie Übungen zu KI-Agenten. Einen Skill für Hermes erstellen, testen, installieren und den Tag planen."},
    home: {
      title: "KI-Agenten nach Mass für Schweizer Unternehmen",
      description: "Ihre KI. Ihre Regeln. E*NKI engine, öffentliche Maschine unter GNU AGPL-3.0, automatisiert Ihren Betrieb lokal, in der Cloud oder hybrid.",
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
      title: 'E*NKI engine — öffentlicher Code, GNU AGPL-3.0',
      description:
        'E*NKI engine ist die souveräne Maschine von Helvetic Vault: öffentlicher und prüfbarer Code, Residenz Schweiz oder EWR, Action Firewall, menschliche Freigabe fail-closed und verkettetes Protokoll.',
    },
    pricing: {
      title: 'Preise — kostenlose Erstanalyse, transparente Pauschalen',
      description:
        'Kostenlose Erstanalyse, Projekt zum Pauschalpreis, monatliches Mandat mit 30 Tagen Kündigungsfrist. Kein aufgezwungenes Software-Abo, Code und Daten gehören Ihnen.',
    },
    about: {
      title: 'Über uns — Bio-Gemüsebauer und Entwickler',
      description:
        'Ein Bio-Gemüsebauer aus dem Kanton Waadt, der KI-Agenten auf E*NKI engine entwickelt und sie auf dem eigenen Betrieb testet, bevor er sie Kundinnen und Kunden vorschlägt.',
    },
    contact: {
      title: "Kontakt — Ihr KI-Projekt",
      description: "Beschreiben Sie Ihr Projekt direkt oder beantworten Sie fünf Fragen. Kostenloses, unverbindliches Erstgespräch von 45 Minuten.",
    },
    legal: { title: 'Impressum', description: 'Impressum der Website Helvetic Vault.' },
    privacy: {
      title: 'Datenschutz',
      description: 'Bearbeitung von Personendaten nach revidiertem Schweizer DSG und DSGVO.',
    },
  },
};

export default de;
