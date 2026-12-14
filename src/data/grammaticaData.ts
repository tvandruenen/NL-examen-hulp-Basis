import type { ModuleDefinition } from '../types/app';

export const GRAMMATICA_MODULE: ModuleDefinition = {
  id: 'grammatica',
  title: 'Grammatica en zinsbouw',
  shortTitle: 'Grammatica',
  subtitle: 'Oefen met onderwerp, persoonsvorm, woordvolgorde, enkelvoud/meervoud en foute zinnen verbeteren.',
  estimatedMinutes: '10–15 min',
  priorityNote: 'Extra aandachtspunt',
  theoryIntro: [
    {
      title: '1. Een hele zin maken',
      explanation:
        'Een goede zin bestaat minimaal uit een onderwerp (wie of wat het doet) en een persoonsvorm (wat er gebeurt). Losse stukjes zonder persoonsvorm zijn geen hele zin.',
      exampleSentence: 'Morgen gaat Milan naar zijn stage. (hele zin) / Morgen naar zijn stage. (geen hele zin)',
      exampleNote:
        'In "Morgen naar zijn stage" ontbreekt een persoonsvorm zoals "gaat" of "fietst".',
    },
    {
      title: '2. Woordvolgorde en enkelvoud / meervoud',
      explanation:
        'In een gewone Nederlandse zin staat de persoonsvorm op de tweede plek. Het werkwoord moet kloppen bij het onderwerp: enkelvoud bij één persoon of ding, meervoud bij meer personen of dingen.',
      exampleSentence: 'De nieuwe leerlingen krijgen vandaag hun kluisje.',
      exampleNote:
        '"De nieuwe leerlingen" is meervoud, dus het werkwoord is ook meervoud: "krijgen".',
    },
  ],
  questions: [
    // Makkelijk (1-4)
    {
      id: 'gr-1',
      moduleId: 'grammatica',
      topic: 'Persoonsvorm en onderwerp herkennen',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Welke combinatie van persoonsvorm en onderwerp klopt bij deze zin? "Elke dinsdag traint Daan bij de voetbalclub."',
      options: [
        'Persoonsvorm: traint · Onderwerp: Daan',
        'Persoonsvorm: Daan · Onderwerp: traint',
        'Persoonsvorm: traint · Onderwerp: de voetbalclub',
        'Persoonsvorm: Elke · Onderwerp: Daan',
      ],
      correctIndex: 0,
      hint: 'Maak de zin vragend voor de persoonsvorm ("Traint Daan...?"). Vraag daarna: wie traint?',
      explanation:
        'De persoonsvorm is "traint". Wie traint er? "Daan". Daan is dus het onderwerp.',
    },
    {
      id: 'gr-2',
      moduleId: 'grammatica',
      topic: 'Een hele zin maken',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Welke van deze vier antwoorden is een volledige, goede zin?',
      options: [
        'Omdat de bus te laat kwam.',
        'Om half vier naar huis.',
        'De leerlingen ruimen het lokaal op.',
        'Na de pauze op het sportveld.',
      ],
      correctIndex: 2,
      hint: 'Een hele zin kan los staan en heeft een onderwerp en een persoonsvorm.',
      explanation:
        '"De leerlingen ruimen het lokaal op." heeft een onderwerp ("De leerlingen") en een persoonsvorm ("ruimen"). De andere opties zijn losse stukjes zin.',
    },
    {
      id: 'gr-3',
      moduleId: 'grammatica',
      topic: 'Enkelvoud en meervoud',
      difficulty: 'makkelijk',
      kind: 'fill_in',
      prompt: 'Kies de juiste vorm van "lopen" zodat het klopt bij het onderwerp.',
      sentenceBefore: 'De twee honden',
      sentenceAfter: 'vrolijk door het park.',
      acceptedAnswers: ['lopen'],
      placeholder: 'loopt of lopen',
      hint: 'Het onderwerp is "De twee honden". Is dat enkelvoud (één) of meervoud (meer)?',
      explanation:
        '"De twee honden" is meervoud. Daarom moet de persoonsvorm ook in het meervoud staan: "lopen".',
    },
    {
      id: 'gr-4',
      moduleId: 'grammatica',
      topic: 'Woordvolgorde',
      difficulty: 'makkelijk',
      kind: 'order_words',
      prompt: 'Zet de woorden in de juiste volgorde om een goede zin te maken.',
      words: ['Morgen', 'gaat', 'Sara', 'naar', 'haar', 'stage.'],
      correctSentence: 'Morgen gaat Sara naar haar stage.',
      acceptedSentences: ['Sara gaat morgen naar haar stage.'],
      hint: 'Begin met "Morgen" of "Sara". Zorg dat de persoonsvorm ("gaat") op de tweede plek staat.',
      explanation:
        'De persoonsvorm "gaat" staat op de tweede plaats: "Morgen gaat Sara naar haar stage." (of "Sara gaat morgen naar haar stage.").',
    },

    // Gemiddeld (5-8)
    {
      id: 'gr-5',
      moduleId: 'grammatica',
      topic: 'Enkelvoud en meervoud bij langere onderwerpen',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Welk werkwoord hoort in deze zin? "De groep van acht leerlingen ___ samen aan de opdracht."',
      options: ['werkt', 'werken'],
      correctIndex: 0,
      hint: 'Wat is de kern van het onderwerp: "de groep" (één groep) of "acht leerlingen"?',
      explanation:
        'De kern van het onderwerp is "De groep". Dat is enkelvoud (één groep). Daarom zeg je: "De groep werkt".',
    },
    {
      id: 'gr-6',
      moduleId: 'grammatica',
      topic: 'Woordvolgorde',
      difficulty: 'gemiddeld',
      kind: 'order_words',
      prompt: 'Maak een goede, vragende of gewone zin van deze woorden.',
      words: ['Na', 'school', 'doet', 'Koen', 'eerst', 'zijn', 'huiswerk.'],
      correctSentence: 'Na school doet Koen eerst zijn huiswerk.',
      acceptedSentences: ['Koen doet na school eerst zijn huiswerk.'],
      hint: 'Als je begint met "Na school", komt daarna meteen de persoonsvorm "doet".',
      explanation:
        'Na de tijdsbepaling "Na school" komt direct de persoonsvorm "doet", gevolgd door het onderwerp "Koen": "Na school doet Koen eerst zijn huiswerk."',
    },
    {
      id: 'gr-7',
      moduleId: 'grammatica',
      topic: 'Verwijswoord en meervoud verbeteren',
      difficulty: 'gemiddeld',
      kind: 'fix_sentence',
      prompt: 'Er zit een fout tussen onderwerp en werkwoord. Typ de zin goed over.',
      brokenSentence: 'Mijn vrienden komt vanavond bij mij gamen.',
      acceptedAnswers: ['Mijn vrienden komen vanavond bij mij gamen.'],
      instruction: 'Verander het werkwoord zodat het past bij "Mijn vrienden".',
      hint: '"Mijn vrienden" is meervoud. Hoe verander je "komt"?',
      explanation:
        '"Mijn vrienden" is meervoud. Het werkwoord moet daarom ook meervoud zijn: "komen".',
    },
    {
      id: 'gr-8',
      moduleId: 'grammatica',
      topic: 'Een hele zin maken van een bijzin',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Welke optie maakt van "Omdat mijn wekker niet afging" een volledige zin?',
      options: [
        'Omdat mijn wekker niet afging, en te laat op school.',
        'Omdat mijn wekker niet afging, kwam ik te laat op school.',
        'Omdat mijn wekker niet afging, ik kwam te laat op school.',
        'Omdat mijn wekker niet afging, laat op school.',
      ],
      correctIndex: 1,
      hint: 'Als een zin begint met "Omdat ...", begint het tweede deel meteen met de persoonsvorm ("kwam").',
      explanation:
        'Na de bijzin "Omdat mijn wekker niet afging," komt in de hoofdzin eerst de persoonsvorm "kwam" en daarna "ik": "... kwam ik te laat op school."',
    },

    // Uitdagend (9-12)
    {
      id: 'gr-9',
      moduleId: 'grammatica',
      topic: 'Woordvolgorde verbeteren',
      difficulty: 'uitdagend',
      kind: 'fix_sentence',
      prompt: 'De woordvolgorde in deze zin klopt niet. Schrijf de zin in de juiste volgorde op.',
      brokenSentence: 'Gisteren ik heb mijn stagecontract getekend.',
      acceptedAnswers: [
        'Gisteren heb ik mijn stagecontract getekend.',
        'Ik heb gisteren mijn stagecontract getekend.',
      ],
      instruction: 'Zet de persoonsvorm ("heb") op de tweede plek in de zin.',
      hint: 'Als "Gisteren" vooraan staat, wisselen "ik" en "heb" van plek.',
      explanation:
        'De persoonsvorm staat in een gewone zin op de tweede plek. Dus na "Gisteren" volgt meteen "heb": "Gisteren heb ik mijn stagecontract getekend."',
    },
    {
      id: 'gr-10',
      moduleId: 'grammatica',
      topic: 'Fouten in zinnen herkennen (dubbel onderwerp)',
      difficulty: 'uitdagend',
      kind: 'fix_sentence',
      prompt: 'In deze zin staat een fout die mensen vaak zeggen maar niet moeten schrijven. Verbeter de zin.',
      brokenSentence: 'Die nieuwe jongen hij werkt heel netjes.',
      acceptedAnswers: ['Die nieuwe jongen werkt heel netjes.'],
      instruction: 'Haal het dubbele woord weg zodat de zin goed loopt.',
      hint: '"Die nieuwe jongen" en "hij" zijn allebei dezelfde persoon. Eén keer noemen is genoeg.',
      explanation:
        'Je noemt het onderwerp maar één keer: "Die nieuwe jongen werkt heel netjes." Het woordje "hij" is dubbel en haal je weg.',
    },
    {
      id: 'gr-11',
      moduleId: 'grammatica',
      topic: 'Woordvolgorde in langere zin',
      difficulty: 'uitdagend',
      kind: 'order_words',
      prompt: 'Zet alle woorden in de goede volgorde.',
      words: ['In', 'de', 'pauze', 'eten', 'we', 'samen', 'een', 'broodje.'],
      correctSentence: 'In de pauze eten we samen een broodje.',
      acceptedSentences: ['We eten in de pauze samen een broodje.'],
      hint: 'Begin met "In de pauze" en zet daarna de persoonsvorm "eten".',
      explanation:
        'Na "In de pauze" staat de persoonsvorm "eten", gevolgd door het onderwerp "we": "In de pauze eten we samen een broodje."',
    },
    {
      id: 'gr-12',
      moduleId: 'grammatica',
      topic: 'Fouten in zinnen herkennen (tijd en meervoud)',
      difficulty: 'uitdagend',
      kind: 'multiple_choice',
      prompt: 'Welke zin is grammaticaal helemaal juist?',
      options: [
        'Vorige week hebben mijn broer en ik een nieuwe fiets gekocht.',
        'Vorige week heeft mijn broer en ik een nieuwe fiets gekocht.',
        'Vorige week heb mijn broer en ik een nieuwe fiets gekocht.',
        'Vorige week kochten mijn broer en ik een nieuwe fiets gekocht.',
      ],
      correctIndex: 0,
      hint: '"Mijn broer en ik" zijn samen twee personen (meervoud). Welk werkwoord past daarbij?',
      explanation:
        '"Mijn broer en ik" is meervoud (= wij). Daarom gebruik je "hebben": "Vorige week hebben mijn broer en ik een nieuwe fiets gekocht."',
    },
  ],
};
