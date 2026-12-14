import type { ModuleDefinition } from '../types/app';

export const SPELLING_MODULE: ModuleDefinition = {
  id: 'spelling',
  title: 'Spelling en leestekens',
  shortTitle: 'Spelling',
  subtitle: 'Oefen met hoofdletters, punten, komma’s, samenstellingen, meervouden en lastige woorden.',
  estimatedMinutes: '10–15 min',
  priorityNote: 'Extra aandachtspunt',
  theoryIntro: [
    {
      title: '1. Hoofdletters, punten en komma’s',
      explanation:
        'Elke zin begint met een hoofdletter en eindigt met een punt, vraagteken of uitroepteken. Namen van mensen, plaatsen en dagen? Alleen mensen, steden, landen en feestdagen krijgen een hoofdletter (dagen van de week en maanden schrijven we met een kleine letter!). Een komma gebruik je bijvoorbeeld bij een opsomming of tussen twee zinsdelen met een voegwoord (zoals maar, want, omdat).',
      exampleSentence: 'Ik neem mijn laptop, schrift en pen mee, maar mijn sporttas blijft thuis.',
      exampleNote:
        'Komma tussen "laptop" en "schrift" (opsomming) en vóór "maar".',
    },
    {
      title: '2. Woorden aan elkaar of los',
      explanation:
        'In het Nederlands schrijf je samengestelde woorden bijna altijd aan elkaar: twee zelfstandige naamwoorden samen worden één woord.',
      exampleSentence: 'stageplaats, sportkantine, huiswerkplanning',
      exampleNote:
        'Schrijf dit soort woorden niet los met een spatie ertussen.',
    },
    {
      title: '3. Veelvoorkomende verwarrende woorden',
      explanation:
        'jou = persoon (ik geef het aan jou). jouw = bezit (jouw fiets). dan = na een verschil (sneller dan, groter dan). als = bij gelijkheid (even snel als).',
      exampleSentence: 'Jouw tas is zwaarder dan die van mij.',
      exampleNote:
        '"Jouw" hoort bij tas (bezit) en "dan" komt na "zwaarder".',
    },
  ],
  questions: [
    // Makkelijk (1-4)
    {
      id: 'sp-1',
      moduleId: 'spelling',
      topic: 'Hoofdletters en punten',
      difficulty: 'makkelijk',
      kind: 'fix_sentence',
      prompt: 'Schrijf deze zin opnieuw met de juiste hoofdletters en een punt aan het eind.',
      brokenSentence: 'morgen begint lotte met haar stage in utrecht',
      acceptedAnswers: ['Morgen begint Lotte met haar stage in Utrecht.'],
      instruction: 'Let op het begin van de zin, namen, plaatsnamen en de punt.',
      hint: '"Morgen" begint de zin, "Lotte" is een naam en "Utrecht" is een stad. Vergeet de punt niet!',
      explanation:
        '"Morgen" krijgt een hoofdletter als eerste woord. "Lotte" (naam) en "Utrecht" (plaatsnaam) krijgen ook een hoofdletter. De zin eindigt met een punt.',
    },
    {
      id: 'sp-2',
      moduleId: 'spelling',
      topic: 'Woorden aan elkaar schrijven',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Welke zin is goed geschreven?',
      options: [
        'Ik moet mijn werkschoenen meenemen naar de bouwplaats.',
        'Ik moet mijn werk schoenen meenemen naar de bouw plaats.',
        'Ik moet mijn werkschoenen meenemen naar de bouw plaats.',
        'Ik moet mijn werk schoenen mee nemen naar de bouwplaats.',
      ],
      correctIndex: 0,
      hint: 'Samenstellingen (twee woorden die samen één nieuw begrip vormen) schrijf je aan elkaar.',
      explanation:
        '"Werkschoenen", "meenemen" en "bouwplaats" zijn samenstellingen en schrijf je in één woord aan elkaar.',
    },
    {
      id: 'sp-3',
      moduleId: 'spelling',
      topic: 'Verwarrende woorden: jou / jouw',
      difficulty: 'makkelijk',
      kind: 'fill_in',
      prompt: 'Kies het juiste woord: jou of jouw.',
      sentenceBefore: 'Ik stuur de foto van de training vanavond naar',
      sentenceAfter: 'toe.',
      acceptedAnswers: ['jou'],
      placeholder: 'jou of jouw',
      hint: 'Gaat het hier om een bezit (bijvoorbeeld jouw foto) of om de persoon zelf?',
      explanation:
        'Je stuurt de foto naar de persoon zelf ("naar jou"). Je kunt hier geen "mijn" invullen, dus schrijf je "jou" zonder w.',
    },
    {
      id: 'sp-4',
      moduleId: 'spelling',
      topic: 'Verwarrende woorden: jou / jouw',
      difficulty: 'makkelijk',
      kind: 'fill_in',
      prompt: 'Kies het juiste woord: jou of jouw.',
      sentenceBefore: 'Ligt',
      sentenceAfter: 'werkrooster al op de keukentafel?',
      acceptedAnswers: ['jouw'],
      placeholder: 'jou of jouw',
      hint: 'Kun je op de puntjes "mijn" invullen? ("Ligt mijn werkrooster...?")',
      explanation:
        'Het rooster is van jou (bezit). Als je er "mijn" voor kunt zetten, schrijf je "jouw" met een w.',
    },

    // Gemiddeld (5-8)
    {
      id: 'sp-5',
      moduleId: 'spelling',
      topic: 'Verwarrende woorden: als / dan',
      difficulty: 'gemiddeld',
      kind: 'fill_in',
      prompt: 'Vul het juiste woord in: als of dan.',
      sentenceBefore: 'De toets Nederlands was makkelijker',
      sentenceAfter: 'ik had gedacht.',
      acceptedAnswers: ['dan'],
      placeholder: 'als of dan',
      hint: 'Kijk naar het woord "makkelijker". Dat geeft een verschil aan.',
      explanation:
        'Na een vergrotende trap ("makkelijker", "sneller", "beter") gebruik je altijd "dan".',
    },
    {
      id: 'sp-6',
      moduleId: 'spelling',
      topic: 'Verwarrende woorden: als / dan',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Kies de juiste zin.',
      options: [
        'Timo werkt net zo hard dan zijn collega.',
        'Timo werkt net zo hard als zijn collega.',
        'Timo werkt harder als zijn collega.',
        'Timo werkt even goed dan zijn collega.',
      ],
      correctIndex: 1,
      hint: 'Bij "net zo ..." of "even ..." zijn twee dingen gelijk. Welk woord past dan?',
      explanation:
        'Bij gelijkheid ("net zo hard", "even snel") gebruik je "als". Bij verschil ("harder") gebruik je "dan".',
    },
    {
      id: 'sp-7',
      moduleId: 'spelling',
      topic: 'Meervouden',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Wat is het juiste meervoud van "foto" en "auto"?',
      options: [
        'fotos en autos',
        'foto’s en auto’s',
        'fotoos en autoos',
        'foto-s en auto-s',
      ],
      correctIndex: 1,
      hint: 'Bij woorden die eindigen op een enkele klinker (a, i, o, u, y) komt er ’s achter, zodat de klinker lang blijft klinken.',
      explanation:
        'Woorden die eindigen op -a, -i, -o, -u of -y krijgen een apostrof + s in het meervoud: foto’s, auto’s.',
    },
    {
      id: 'sp-8',
      moduleId: 'spelling',
      topic: 'Meervouden met dubbele of enkele klinker',
      difficulty: 'gemiddeld',
      kind: 'fill_in',
      prompt: 'Schrijf het meervoud van "les" op.',
      sentenceBefore: 'Vandaag hebben we twee korte',
      sentenceAfter: 'over grammatica.',
      acceptedAnswers: ['lessen'],
      placeholder: 'meervoud van les',
      hint: 'De e in "les" klinkt kort. Hoe zorg je ervoor dat de e kort blijft klinken?',
      explanation:
        'Om de e kort te houden, verdubbel je de s: "lessen" (niet "lesen", want dan zou je ee horen).',
    },

    // Uitdagend (9-12)
    {
      id: 'sp-9',
      moduleId: 'spelling',
      topic: 'Komma’s in eenvoudige zinnen',
      difficulty: 'uitdagend',
      kind: 'multiple_choice',
      prompt: 'In welke zin staat de komma op de juiste plek?',
      options: [
        'Ik wilde graag meedoen met voetbal, maar ik had een blessure.',
        'Ik wilde graag meedoen met voetbal maar, ik had een blessure.',
        'Ik wilde, graag meedoen met voetbal maar ik had een blessure.',
        'Ik wilde graag meedoen, met voetbal maar ik had een blessure.',
      ],
      correctIndex: 0,
      hint: 'Een komma staat vóór een voegwoord zoals "maar", "want" of "omdat" als het twee zinnen verbindt.',
      explanation:
        'Vóór het voegwoord "maar" zet je een komma, omdat daar het tweede deel van de zin begint.',
    },
    {
      id: 'sp-10',
      moduleId: 'spelling',
      topic: 'Komma bij een opsomming',
      difficulty: 'uitdagend',
      kind: 'fix_sentence',
      prompt: 'Zet op de juiste plek een komma in deze opsomming.',
      brokenSentence: 'Voor mijn stage neem ik een helm werkschoenen en een veiligheidshesje mee.',
      acceptedAnswers: [
        'Voor mijn stage neem ik een helm, werkschoenen en een veiligheidshesje mee.',
      ],
      instruction: 'Er worden drie spullen opgenoemd. Waar hoort de komma?',
      hint: 'Tussen de eerste twee dingen in de opsomming ("een helm" en "werkschoenen") zet je een komma. Vóór "en" hoeft geen komma.',
      explanation:
        'Bij een opsomming zet je een komma tussen de losse delen, behalve vóór "en": "een helm, werkschoenen en een veiligheidshesje".',
    },
    {
      id: 'sp-11',
      moduleId: 'spelling',
      topic: 'Hoofdletters bij dagen',
      difficulty: 'uitdagend',
      kind: 'multiple_choice',
      prompt: 'Welke zin is helemaal goed geschreven?',
      options: [
        'Op Maandag 14 Mei begin ik bij Bakkerij De Vries.',
        'Op maandag 14 mei begin ik bij Bakkerij De Vries.',
        'Op Maandag 14 mei begin ik bij bakkerij de vries.',
        'op maandag 14 mei begin ik bij Bakkerij De Vries.',
      ],
      correctIndex: 1,
      hint: 'Begin van de zin en bedrijfsnamen krijgen een hoofdletter. Dagen van de week en maanden juist niet!',
      explanation:
        'In het Nederlands schrijven we dagen ("maandag") en maanden ("mei") met een kleine letter. Het begin van de zin ("Op") en de bedrijfsnaam ("Bakkerij De Vries") krijgen wel hoofdletters.',
    },
    {
      id: 'sp-12',
      moduleId: 'spelling',
      topic: 'Woorden aan elkaar of los',
      difficulty: 'uitdagend',
      kind: 'fix_sentence',
      prompt: 'Verbeter de fout in deze zin (let op een woord dat aan elkaar hoort).',
      brokenSentence: 'De sport docent gaf iedereen een compliment.',
      acceptedAnswers: ['De sportdocent gaf iedereen een compliment.'],
      instruction: 'Typ de hele zin opnieuw en schrijf de samenstelling aan elkaar.',
      hint: '"Sport" en "docent" vormen samen één beroep. Schrijf je dat los of aan elkaar?',
      explanation:
        '"Sportdocent" is een samenstelling en schrijf je als één woord aan elkaar.',
    },
  ],
};
