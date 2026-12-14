import type { ModuleDefinition, ReadingText } from '../types/app';

export const READING_TEXTS: Record<string, ReadingText> = {
  'txt-stage': {
    id: 'txt-stage',
    title: 'Veilig werken tijdens je stage',
    sourceLabel: 'Stagegids techniek & logistiek',
    paragraphs: [
      {
        label: 'Alinea 1',
        text: 'Als je stage loopt in een magazijn of werkplaats, kom je elke dag in aanraking met zware spullen en machines. Daarom gelden er strenge veiligheidsregels. Die regels zijn er niet om je te pesten, maar om ervoor te zorgen dat iedereen aan het eind van de dag gezond naar huis gaat.',
      },
      {
        label: 'Alinea 2',
        text: 'De belangrijkste regel is dat je altijd werkschoenen met stalen neuzen draagt. Gewone sneakers geven namelijk geen bescherming als er een zware doos op je voet valt. Daarnaast moet je bij sommige machines een veiligheidsbril opzetten. Je stagebegeleider vertelt je op de eerste dag precies wanneer dat nodig is.',
      },
      {
        label: 'Alinea 3',
        text: 'Twijfel je ergens over of weet je niet hoe een apparaat werkt? Vraag het dan eerst aan een collega. Ga nooit zomaar zelf iets uitproberen. Als je vragen stelt, laat je zien dat je serieus en veilig werkt.',
      },
    ],
  },
  'txt-sport': {
    id: 'txt-sport',
    title: 'Vrijwilligers gezocht voor de kantine',
    sourceLabel: 'Nieuwsbrief Sportvereniging De Sprint',
    paragraphs: [
      {
        label: 'Alinea 1',
        text: 'Elke zaterdag spelen er twintig jeugdteams op onze velden. Tussen de wedstrijden door is het in de kantine gezellig druk. Op dit moment staan dezelfde vier ouders bijna elke week achter de bar. Dat wordt voor hen te zwaar.',
      },
      {
        label: 'Alinea 2',
        text: 'Daarom zoeken wij oudere jeugdleden vanaf 15 jaar en ouders die één keer per maand twee uurtjes willen helpen. Je hoeft geen ervaring te hebben, want een ervaren barmedewerker legt alles rustig aan je uit. Bovendien krijg je tijdens je dienst gratis drinken en een broodje.',
      },
      {
        label: 'Alinea 3',
        text: 'Wil jij ons team versterken en je club helpen? Stuur voor vrijdag 20 mei een berichtje naar Sandra via kantine@desprint.nl. Samen zorgen we ervoor dat de kantine open kan blijven.',
      },
    ],
  },
  'txt-bijbaan': {
    id: 'txt-bijbaan',
    title: 'Nieuw roostersysteem bij Supermarkt Koster',
    sourceLabel: 'Personeelsbericht',
    paragraphs: [
      {
        label: 'Alinea 1',
        text: 'Vanaf volgende maand gebruikt Supermarkt Koster een nieuwe app voor alle werkroosters. Je ziet daarin direct op welke dagen en tijden je bent ingepland. Het papieren rooster in de kantine verdwijnt vanaf 1 juni.',
      },
      {
        label: 'Alinea 2',
        text: 'Heb je een proefwerkweek of kun je een keer niet werken? Geef dat dan uiterlijk twee weken van tevoren aan in de app. Als je later vrij vraagt, moet je zelf een collega zoeken die jouw dienst wil overnemen. Vergeet niet om een ruil altijd door te geven aan je teamleider.',
      },
    ],
  },
  'txt-telefoon': {
    id: 'txt-telefoon',
    title: 'Telefoontas in de les: waarom eigenlijk?',
    sourceLabel: 'Schoolkrant Artikel',
    paragraphs: [
      {
        label: 'Alinea 1',
        text: 'Sinds dit schooljaar leggen alle leerlingen aan het begin van de les hun telefoon in de telefoontas. Sommige leerlingen vonden dat eerst vervelend, maar de docenten merken een groot verschil. In de klassen is het veel rustiger geworden.',
      },
      {
        label: 'Alinea 2',
        text: 'Uit onderzoek blijkt dat je hersenen na elk berichtje op je scherm even afgeleid zijn. Het duurt daarna een paar minuten voordat je weer goed oplet bij de uitleg. Door de telefoontas zijn leerlingen sneller klaar met hun opdrachten en hebben ze minder huiswerk thuis. In de pauze mag je natuurlijk weer gewoon op je telefoon kijken.',
      },
    ],
  },
};

export const LEZEN_MODULE: ModuleDefinition = {
  id: 'lezen',
  title: 'Lezen en examenvragen',
  shortTitle: 'Lezen',
  subtitle: 'Oefen met onderwerp, hoofdgedachte, informatie opzoeken, schrijversdoel, verwijswoorden en signaalwoorden.',
  estimatedMinutes: '10–15 min',
  priorityNote: 'Regelmatig oefenen',
  theoryIntro: [
    {
      title: '1. Onderwerp, hoofdgedachte en doel',
      explanation:
        'Het onderwerp is waar de tekst over gaat (vaak 1 tot 3 woorden). De hoofdgedachte is de belangrijkste boodschap in één zin. Het schrijversdoel is wat de schrijver wil bereiken: informeren (uitleggen), overtuigen (mening), activeren (iets laten doen) of amuseren (verhaal).',
      exampleSentence: 'Onderwerp: veilig werken op stage · Doel: informeren / uitleggen.',
      exampleNote:
        'Lees altijd eerst de titel en de eerste alinea om snel het onderwerp te vinden.',
    },
    {
      title: '2. Verwijswoorden en signaalwoorden',
      explanation:
        'Verwijswoorden (zoals die, dat, hen, hij) verwijzen naar iets wat al genoemd is. Signaalwoorden (zoals daarom, want, maar, daarnaast) laten het verband tussen zinnen zien.',
      exampleSentence: '"...dezelfde vier ouders... Dat wordt voor hen te zwaar."',
      exampleNote:
        '"hen" verwijst terug naar "dezelfde vier ouders" in de vorige zin.',
    },
  ],
  questions: [
    // Tekst 1: Stage (1-3)
    {
      id: 'lz-1',
      moduleId: 'lezen',
      readingTextId: 'txt-stage',
      topic: 'Onderwerp van de tekst',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Wat is het onderwerp van de tekst "Veilig werken tijdens je stage"?',
      options: [
        'Hoe je stage zoekt in een winkel',
        'Veiligheidsregels tijdens een stage in een magazijn of werkplaats',
        'Welke sneakers het lekkerst zitten tijdens werk',
        'Hoe je een nieuwe machine koopt',
      ],
      correctIndex: 1,
      textLocation: 'Titel en Alinea 1 ("veiligheidsregels" in magazijn of werkplaats)',
      hint: 'Kijk naar de titel en de eerste twee zinnen van Alinea 1.',
      explanation:
        'De titel en Alinea 1 laten meteen zien dat de hele tekst gaat over veiligheidsregels tijdens je stage in een magazijn of werkplaats.',
    },
    {
      id: 'lz-2',
      moduleId: 'lezen',
      readingTextId: 'txt-stage',
      topic: 'Belangrijke informatie vinden',
      difficulty: 'makkelijk',
      kind: 'open_reading',
      prompt: 'Waarom zijn gewone sneakers niet toegestaan in de werkplaats of het magazijn?',
      acceptedKeywords: [['bescherm', 'bescherming', 'stalen neuzen', 'zware doos', 'voet']],
      sampleAnswer: 'Ze geven geen bescherming als er een zware doos op je voet valt.',
      textLocation: 'Alinea 2, zin 2: "Gewone sneakers geven namelijk geen bescherming als er een zware doos op je voet valt."',
      hint: 'Zoek in Alinea 2 het woord "sneakers" op.',
      explanation:
        'In Alinea 2 staat dat gewone sneakers geen bescherming geven als er een zware doos op je voet valt. Daarom zijn stalen neuzen nodig.',
    },
    {
      id: 'lz-3',
      moduleId: 'lezen',
      readingTextId: 'txt-stage',
      topic: 'Verwijswoord begrijpen',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Waar verwijst het woord "dat" naar in de laatste zin van Alinea 2 ("...precies wanneer dat nodig is.")?',
      options: [
        'Een zware doos tillen',
        'Een veiligheidsbril opzetten',
        'Gewone sneakers aantrekken',
        'Naar huis gaan',
      ],
      correctIndex: 1,
      textLocation: 'Alinea 2, zin 3 en 4 ("een veiligheidsbril opzetten" -> "wanneer dat nodig is")',
      hint: 'Lees de zin ervoor in Alinea 2 goed terug.',
      explanation:
        'De zin ervoor gaat over het opzetten van een veiligheidsbril bij sommige machines. "Dat" verwijst terug naar het opzetten van die veiligheidsbril.',
    },

    // Tekst 2: Sportvereniging (4-6)
    {
      id: 'lz-4',
      moduleId: 'lezen',
      readingTextId: 'txt-sport',
      topic: 'Doel van de schrijver',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Wat is het belangrijkste doel van deze nieuwsbrief?',
      options: [
        'Mensen oproepen om vrijwilliger te worden in de kantine',
        'De uitslagen van de twintig jeugdteams vertellen',
        'Klachten indienen over de vier ouders achter de bar',
        'Uitleggen hoe je een broodje moet smeren',
      ],
      correctIndex: 0,
      textLocation: 'Titel, Alinea 2 en Alinea 3 ("Wil jij ons team versterken...? Stuur ... een berichtje")',
      hint: 'Kijk naar de titel en wat de schrijver in Alinea 3 aan je vraagt.',
      explanation:
        'De club zoekt nieuwe vrijwilligers en vraagt je om een mail te sturen. Het doel is dus activeren: mensen oproepen om te helpen.',
    },
    {
      id: 'lz-5',
      moduleId: 'lezen',
      readingTextId: 'txt-sport',
      topic: 'Signaalwoord herkennen',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Wat voor verband geeft het woord "Bovendien" aan het einde van Alinea 2 aan?',
      options: [
        'Een tegenstelling',
        'Een extra voordeel / opsomming',
        'Een tijdsvolgorde',
        'Een oorzaak',
      ],
      correctIndex: 1,
      textLocation: 'Alinea 2, laatste zin ("Bovendien krijg je tijdens je dienst gratis drinken en een broodje.")',
      hint: 'Eerst wordt een voordeel genoemd (uitleg krijgen), en met "Bovendien" komt er nog iets extra’s bij.',
      explanation:
        '"Bovendien" is een signaalwoord voor een toevoeging/opsomming: naast de uitleg krijg je ook nog gratis drinken en een broodje.',
    },
    {
      id: 'lz-6',
      moduleId: 'lezen',
      readingTextId: 'txt-sport',
      topic: 'Informatie precies opzoeken',
      difficulty: 'gemiddeld',
      kind: 'open_reading',
      prompt: 'Vanaf welke leeftijd mogen jeugdleden helpen in de kantine?',
      acceptedKeywords: [['15', 'vijftien']],
      sampleAnswer: 'Vanaf 15 jaar.',
      textLocation: 'Alinea 2, zin 1: "...zoeken wij oudere jeugdleden vanaf 15 jaar..."',
      hint: 'Lees de eerste zin van Alinea 2 nog een keer rustig door.',
      explanation:
        'In de eerste zin van Alinea 2 staat duidelijk dat oudere jeugdleden vanaf 15 jaar kunnen helpen.',
    },

    // Tekst 3: Bijbaan roostersysteem (7-9)
    {
      id: 'lz-7',
      moduleId: 'lezen',
      readingTextId: 'txt-bijbaan',
      topic: 'Belangrijke informatie (datum/tijd)',
      difficulty: 'gemiddeld',
      kind: 'open_reading',
      prompt: 'Hoeveel weken van tevoren moet je het uiterlijk doorgeven als je een keer niet kunt werken?',
      acceptedKeywords: [['twee', '2'], ['week', 'weken']],
      sampleAnswer: 'Uiterlijk twee weken van tevoren.',
      textLocation: 'Alinea 2, zin 2: "Geef dat dan uiterlijk twee weken van tevoren aan in de app."',
      hint: 'Kijk in Alinea 2 naar wat er staat over een proefwerkweek of als je niet kunt werken.',
      explanation:
        'In Alinea 2 staat dat je dit uiterlijk twee weken van tevoren moet aangeven in de app.',
    },
    {
      id: 'lz-8',
      moduleId: 'lezen',
      readingTextId: 'txt-bijbaan',
      topic: 'Conclusie trekken uit de tekst',
      difficulty: 'uitdagend',
      kind: 'multiple_choice',
      prompt: 'Stel: je moet over 4 dagen plotseling naar de tandarts en je staat ingepland. Wat moet je volgens de tekst doen?',
      options: [
        'Alleen in de app aangeven dat je niet kunt',
        'Op het papieren rooster in de kantine je naam doorstrepen',
        'Zelf een collega zoeken voor je dienst én dit doorgeven aan je teamleider',
        'Gewoon niet komen omdat het binnen twee weken is',
      ],
      correctIndex: 2,
      textLocation: 'Alinea 2, zin 3 en 4: "Als je later vrij vraagt, moet je zelf een collega zoeken... Vergeet niet om een ruil altijd door te geven aan je teamleider."',
      hint: '4 dagen van tevoren is minder dan twee weken. Wat moet je doen als je "later vrij vraagt"?',
      explanation:
        'Omdat 4 dagen minder is dan twee weken, moet je zelf vervanging zoeken én de ruil doorgeven aan je teamleider (Alinea 2).',
    },
    {
      id: 'lz-9',
      moduleId: 'lezen',
      readingTextId: 'txt-bijbaan',
      topic: 'Verwijswoord',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Waar verwijst "daarin" naar in de tweede zin van Alinea 1 ("Je ziet daarin direct...")?',
      options: [
        'In de kantine',
        'In het papieren rooster',
        'In de nieuwe app',
        'In de proefwerkweek',
      ],
      correctIndex: 2,
      textLocation: 'Alinea 1, zin 1 en 2 ("een nieuwe app voor alle werkroosters. Je ziet daarin...")',
      hint: 'Kijk naar het belangrijkste onderwerp in de eerste zin van Alinea 1.',
      explanation:
        'Zin 1 gaat over een nieuwe app. "Daarin" betekent dus: in de nieuwe app.',
    },

    // Tekst 4: Telefoontas (10-12)
    {
      id: 'lz-10',
      moduleId: 'lezen',
      readingTextId: 'txt-telefoon',
      topic: 'Hoofdgedachte kiezen',
      difficulty: 'uitdagend',
      kind: 'multiple_choice',
      prompt: 'Wat is de hoofdgedachte van de hele tekst "Telefoontas in de les"?',
      options: [
        'Docenten houden zelf ook niet van telefoons.',
        'Door de telefoontas is het rustiger in de klas en werk je geconcentreerder.',
        'Leerlingen mogen in de pauze nooit op hun telefoon kijken.',
        'Telefoons zijn kapotgegaan in de telefoontas.',
      ],
      correctIndex: 1,
      textLocation: 'Alinea 1 ("veel rustiger") en Alinea 2 ("sneller klaar" en "minder huiswerk")',
      hint: 'De hoofdgedachte vat de belangrijkste boodschap van Alinea 1 en Alinea 2 samen.',
      explanation:
        'Beide alinea’s laten zien wat het voordeel is: het is rustiger in de klas en leerlingen zijn minder afgeleid, waardoor ze sneller klaar zijn.',
    },
    {
      id: 'lz-11',
      moduleId: 'lezen',
      readingTextId: 'txt-telefoon',
      topic: 'Signaalwoord herkennen',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Welk verband geeft het woord "maar" in Alinea 1 aan ("Sommige leerlingen vonden dat eerst vervelend, maar de docenten merken een groot verschil.")?',
      options: [
        'Een tegenstelling',
        'Een voorbeeld',
        'Een herhaling',
        'Een opsomming',
      ],
      correctIndex: 0,
      textLocation: 'Alinea 1, zin 2 ("vonden dat eerst vervelend, maar...")',
      hint: 'Eerst iets negatiefs ("vervelend"), daarna iets positiefs ("groot verschil").',
      explanation:
        '"Maar" geeft altijd een tegenstelling aan tussen twee kanten van iets.',
    },
    {
      id: 'lz-12',
      moduleId: 'lezen',
      readingTextId: 'txt-telefoon',
      topic: 'Voordeel uit de tekst halen',
      difficulty: 'uitdagend',
      kind: 'open_reading',
      prompt: 'Noem één voordeel voor leerlingen zelf dat in Alinea 2 staat (behalve dat het rustiger is).',
      acceptedKeywords: [['sneller klaar', 'minder huiswerk', 'beter opletten', 'goed oplet', 'minder afgeleid']],
      sampleAnswer: 'Ze zijn sneller klaar met hun opdrachten en hebben daardoor minder huiswerk.',
      textLocation: 'Alinea 2, zin 3: "Door de telefoontas zijn leerlingen sneller klaar met hun opdrachten en hebben ze minder huiswerk thuis."',
      hint: 'Kijk naar de derde zin van Alinea 2.',
      explanation:
        'In Alinea 2 staat dat leerlingen sneller klaar zijn met hun opdrachten en daardoor minder huiswerk thuis hebben.',
    },
  ],
};
