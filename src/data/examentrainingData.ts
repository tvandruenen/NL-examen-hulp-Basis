import type { ExerciseQuestion, ReadingText, WritingQuestion } from '../types/app';

export const EXAM_READING_TEXT: ReadingText = {
  id: 'txt-exam-fiets',
  title: 'Sneller naar school met de deelfiets',
  sourceLabel: 'Regionaal Jongerennieuws',
  paragraphs: [
    {
      label: 'Alinea 1',
      text: 'Steeds meer mbo- en vmbo-leerlingen gebruiken vanaf dit jaar een speciale deelfiets om van het station naar hun school of stagebedrijf te rijden. De gemeente heeft daarvoor bij drie treinstations extra fietsrekken geplaatst.',
    },
    {
      label: 'Alinea 2',
      text: 'De deelfietsen zijn vooral bedoeld voor jongeren die met de trein reizen en nog twintig minuten moeten lopen vanaf het station. Met een studentenpas kun je via een app een fiets openen. De eerste vijftien minuten kosten vijftig cent; daarna betaal je een klein bedrag per kwartier.',
    },
    {
      label: 'Alinea 3',
      text: 'Toch is niet iedereen direct tevreden. Sommige leerlingen klagen dat de fietsen na negen uur ’s ochtends al op zijn bij het hoofdstation. De gemeente belooft daarom om na de zomervakantie nog dertig extra fietsen neer te zetten.',
    },
  ],
};

export interface ExamClosedQuestion {
  question: ExerciseQuestion;
  domain: 'lezen' | 'werkwoordspelling' | 'spelling' | 'grammatica';
  domainLabel: string;
}

export const EXAM_CLOSED_QUESTIONS: ExamClosedQuestion[] = [
  // Lezen (4 vragen)
  {
    domain: 'lezen',
    domainLabel: 'Lezen',
    question: {
      id: 'ex-lz-1',
      moduleId: 'lezen',
      readingTextId: 'txt-exam-fiets',
      topic: 'Doel van de tekst',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Wat is het belangrijkste doel van dit artikel?',
      options: [
        'Jongeren overhalen om nooit meer met de trein te gaan',
        'Uitleggen hoe de deelfiets werkt en wat er beter kan',
        'Reclame maken voor een fietsenwinkel in het centrum',
        'Leerlingen waarschuwen voor gevaarlijk verkeer',
      ],
      correctIndex: 1,
      textLocation: 'Alinea 1, 2 en 3 (uitleg over gebruik, kosten en een knelpunt)',
      hint: 'Geeft de tekst vooral informatie over hoe iets werkt en wat er speelt?',
      explanation:
        'Het artikel informeert de lezer over de nieuwe deelfietsen, hoe je ze gebruikt en wat de gemeente gaat verbeteren.',
    },
  },
  {
    domain: 'lezen',
    domainLabel: 'Lezen',
    question: {
      id: 'ex-lz-2',
      moduleId: 'lezen',
      readingTextId: 'txt-exam-fiets',
      topic: 'Belangrijke informatie opzoeken',
      difficulty: 'makkelijk',
      kind: 'open_reading',
      prompt: 'Hoeveel kost het om de eerste vijftien minuten een deelfiets te gebruiken?',
      acceptedKeywords: [['50', 'vijftig'], ['cent', 'euro']],
      exactAccepted: ['50 cent', 'vijftig cent', '0,50', '€0,50'],
      sampleAnswer: 'Vijftig cent.',
      textLocation: 'Alinea 2, laatste zin: "De eerste vijftien minuten kosten vijftig cent..."',
      hint: 'Kijk in de laatste zin van Alinea 2.',
      explanation:
        'In de laatste zin van Alinea 2 staat dat de eerste vijftien minuten vijftig cent kosten.',
    },
  },
  {
    domain: 'lezen',
    domainLabel: 'Lezen',
    question: {
      id: 'ex-lz-3',
      moduleId: 'lezen',
      readingTextId: 'txt-exam-fiets',
      topic: 'Signaalwoord herkennen',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Wat geeft het woord "Toch" aan het begin van Alinea 3 aan?',
      options: [
        'Een opsomming van voordelen',
        'Een tijdsvolgorde',
        'Een tegenstelling (er is ook een nadeel)',
        'Een herhaling van Alinea 1',
      ],
      correctIndex: 2,
      textLocation: 'Alinea 3, zin 1: "Toch is niet iedereen direct tevreden."',
      hint: 'In Alinea 2 staan voordelen; in Alinea 3 begint het met "Toch is niet iedereen tevreden".',
      explanation:
        '"Toch" is een signaalwoord voor een tegenstelling tussen de positieve punten uit Alinea 2 en de klacht in Alinea 3.',
    },
  },
  {
    domain: 'lezen',
    domainLabel: 'Lezen',
    question: {
      id: 'ex-lz-4',
      moduleId: 'lezen',
      readingTextId: 'txt-exam-fiets',
      topic: 'Verwijswoord begrijpen',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Waar verwijst het woord "daarvoor" naar in de tweede zin van Alinea 1 ("De gemeente heeft daarvoor bij drie treinstations extra fietsrekken geplaatst.")?',
      options: [
        'Voor oude stadsfietsen',
        'Voor de speciale deelfietsen',
        'Voor scooters en brommers',
        'Voor reizigers met een auto',
      ],
      correctIndex: 1,
      textLocation: 'Alinea 1, zin 1 en 2 ("een speciale deelfiets... De gemeente heeft daarvoor...")',
      hint: 'Lees de eerste zin van Alinea 1 nog eens.',
      explanation:
        'Zin 1 gaat over speciale deelfietsen. "Daarvoor" verwijst naar die deelfietsen.',
    },
  },

  // Werkwoordspelling (4 vragen)
  {
    domain: 'werkwoordspelling',
    domainLabel: 'Werkwoordspelling',
    question: {
      id: 'ex-ww-1',
      moduleId: 'werkwoordspelling',
      topic: 'Tegenwoordige tijd met omkering',
      difficulty: 'gemiddeld',
      kind: 'fill_in',
      prompt: 'Vul de juiste vorm van "rijden" in.',
      sentenceBefore: 'Hoe laat',
      sentenceAfter: 'jij elke dag naar je stage?',
      acceptedAnswers: ['rijd', 'rij'],
      placeholder: 'typ rijd / rijdt',
      hint: '"jij" staat achter het werkwoord. Welke vorm schrijf je dan?',
      explanation:
        'Als "jij" achter de persoonsvorm staat, schrijf je alleen de stam: "rijd" (of "rij"). Er komt geen t achter.',
    },
  },
  {
    domain: 'werkwoordspelling',
    domainLabel: 'Werkwoordspelling',
    question: {
      id: 'ex-ww-2',
      moduleId: 'werkwoordspelling',
      topic: 'Tegenwoordige tijd (d / dt)',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Kies de juiste vorm: "Mijn teamleider ___ het belangrijk dat we op tijd beginnen."',
      options: ['vind', 'vindt', 'vint', 'vinden'],
      correctIndex: 1,
      hint: 'Het onderwerp is "mijn teamleider" (hij/zij). De stam is "vind".',
      explanation:
        'Bij "hij/zij" in de tegenwoordige tijd schrijf je stam + t: vind + t = "vindt".',
    },
  },
  {
    domain: 'werkwoordspelling',
    domainLabel: 'Werkwoordspelling',
    question: {
      id: 'ex-ww-3',
      moduleId: 'werkwoordspelling',
      topic: 'Verleden tijd met ’t kofschip',
      difficulty: 'uitdagend',
      kind: 'fill_in',
      prompt: 'Vul de verleden tijd van "wachten" in.',
      sentenceBefore: 'Gisteren',
      sentenceAfter: 'ik tien minuten op de tram.',
      acceptedAnswers: ['wachtte'],
      placeholder: 'typ wachte / wachtte',
      hint: 'De stam is "wacht". De t zit in ’t kofschip. Wat plak je achter de stam?',
      explanation:
        'Stam "wacht" + te (want t zit in ’t kofschip) = "wachtte" met dubbel t.',
    },
  },
  {
    domain: 'werkwoordspelling',
    domainLabel: 'Werkwoordspelling',
    question: {
      id: 'ex-ww-4',
      moduleId: 'werkwoordspelling',
      topic: 'Voltooid deelwoord',
      difficulty: 'uitdagend',
      kind: 'multiple_choice',
      prompt: 'Welk voltooid deelwoord is goed? "We hebben de hele zaal netjes ___." (versieren)',
      options: ['geversierd', 'versiert', 'versierd', 'versierte'],
      correctIndex: 2,
      hint: 'Werkwoorden met ver- krijgen geen ge-. En kijk naar de r van versier: zit de r in ’t kofschip?',
      explanation:
        'Bij ver- komt er geen ge- voor. De r van "versier" zit niet in ’t kofschip, dus eindigt het voltooid deelwoord op een d: "versierd".',
    },
  },

  // Spelling en leestekens (4 vragen)
  {
    domain: 'spelling',
    domainLabel: 'Spelling en leestekens',
    question: {
      id: 'ex-sp-1',
      moduleId: 'spelling',
      topic: 'Verwarrende woorden (als / dan)',
      difficulty: 'makkelijk',
      kind: 'fill_in',
      prompt: 'Vul in: als of dan.',
      sentenceBefore: 'De nieuwe deelfiets fietst veel lichter',
      sentenceAfter: 'mijn oude fiets.',
      acceptedAnswers: ['dan'],
      placeholder: 'als of dan',
      hint: 'Kijk naar het woord "lichter" (een vergelijking met verschil).',
      explanation:
        'Na een vergrotende trap zoals "lichter" gebruik je altijd "dan".',
    },
  },
  {
    domain: 'spelling',
    domainLabel: 'Spelling en leestekens',
    question: {
      id: 'ex-sp-2',
      moduleId: 'spelling',
      topic: 'Verwarrende woorden (jou / jouw)',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Kies het goede woord: "Mag ik ___ studentenpas even lenen?"',
      options: ['jou', 'jouw'],
      correctIndex: 1,
      hint: 'De pas is van jou (bezit). Kun je er "mijn" voor zetten?',
      explanation:
        '"Jouw studentenpas" is een bezit (vergelijk met "mijn studentenpas"), dus schrijf je "jouw" met een w.',
    },
  },
  {
    domain: 'spelling',
    domainLabel: 'Spelling en leestekens',
    question: {
      id: 'ex-sp-3',
      moduleId: 'spelling',
      topic: 'Woorden aan elkaar of los',
      difficulty: 'gemiddeld',
      kind: 'fix_sentence',
      prompt: 'Schrijf de zin opnieuw en verbeter het woord dat aan elkaar hoort.',
      brokenSentence: 'Op het treinstation staat een nieuwe fietsen stalling.',
      acceptedAnswers: ['Op het treinstation staat een nieuwe fietsenstalling.'],
      instruction: 'Let op "fietsen stalling".',
      hint: '"Fietsen" en "stalling" vormen samen één zelfstandig naamwoord.',
      explanation:
        'Samenstellingen schrijf je in het Nederlands aan elkaar: "fietsenstalling".',
    },
  },
  {
    domain: 'spelling',
    domainLabel: 'Spelling en leestekens',
    question: {
      id: 'ex-sp-4',
      moduleId: 'spelling',
      topic: 'Komma’s en hoofdletters',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Welke zin heeft alle hoofdletters en leestekens goed staan?',
      options: [
        'Ik ga op dinsdag naar rotterdam, want daar woont mijn oom.',
        'Ik ga op Dinsdag naar Rotterdam, want daar woont mijn oom.',
        'Ik ga op dinsdag naar Rotterdam, want daar woont mijn oom.',
        'Ik ga op dinsdag naar Rotterdam want, daar woont mijn oom.',
      ],
      correctIndex: 2,
      hint: 'Dagen hebben géén hoofdletter, steden wél. De komma staat vóór "want".',
      explanation:
        '"dinsdag" krijgt een kleine letter, "Rotterdam" krijgt een hoofdletter en vóór "want" staat een komma.',
    },
  },

  // Grammatica en zinsbouw (3 vragen)
  {
    domain: 'grammatica',
    domainLabel: 'Grammatica en zinsbouw',
    question: {
      id: 'ex-gr-1',
      moduleId: 'grammatica',
      topic: 'Onderwerp vinden',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Wat is het onderwerp in deze zin? "Na de lunch maken de leerlingen het magazijn schoon."',
      options: ['Na de lunch', 'maken', 'de leerlingen', 'het magazijn'],
      correctIndex: 2,
      hint: 'Wie maken het magazijn schoon?',
      explanation:
        'De persoonsvorm is "maken". Wie maken? "de leerlingen". Dat is het onderwerp.',
    },
  },
  {
    domain: 'grammatica',
    domainLabel: 'Grammatica en zinsbouw',
    question: {
      id: 'ex-gr-2',
      moduleId: 'grammatica',
      topic: 'Woordvolgorde',
      difficulty: 'gemiddeld',
      kind: 'order_words',
      prompt: 'Zet de woorden in de juiste volgorde om een goede zin te maken.',
      words: ['Vandaag', 'fietst', 'Niels', 'met', 'zijn', 'vriend', 'naar', 'school.'],
      correctSentence: 'Vandaag fietst Niels met zijn vriend naar school.',
      acceptedSentences: ['Niels fietst vandaag met zijn vriend naar school.'],
      hint: 'Begin met "Vandaag" of "Niels" en zet de persoonsvorm "fietst" op plek 2.',
      explanation:
        'In een goede zin staat de persoonsvorm ("fietst") op de tweede plek: "Vandaag fietst Niels met zijn vriend naar school."',
    },
  },
  {
    domain: 'grammatica',
    domainLabel: 'Grammatica en zinsbouw',
    question: {
      id: 'ex-gr-3',
      moduleId: 'grammatica',
      topic: 'Enkelvoud / meervoud verbeteren',
      difficulty: 'uitdagend',
      kind: 'fix_sentence',
      prompt: 'Verbeter de fout tussen het onderwerp en het werkwoord.',
      brokenSentence: 'Alle nieuwe scholieren krijgt vandaag een kluisnummer.',
      acceptedAnswers: ['Alle nieuwe scholieren krijgen vandaag een kluisnummer.'],
      instruction: 'Verander het werkwoord zodat het klopt bij "Alle nieuwe scholieren".',
      hint: '"Alle nieuwe scholieren" is meervoud.',
      explanation:
        'Omdat "Alle nieuwe scholieren" meervoud is, moet het werkwoord ook meervoud zijn: "krijgen".',
    },
  },
];

export const EXAM_WRITING_TASK: WritingQuestion = {
  id: 'ex-sch-1',
  moduleId: 'schrijven',
  topic: 'Schrijfopdracht oefentoets',
  difficulty: 'gemiddeld',
  kind: 'writing',
  prompt: 'Stuur een korte e-mail naar de klantenservice van de deelfietsen.',
  situation:
    'Je wilt elke schooldag een deelfiets gebruiken bij het hoofdstation, maar om 08.50 uur zijn er vaak geen fietsen meer vrij. Je schrijft een korte e-mail aan de gemeente (de heer of mevrouw Van der Meer) om dit probleem te melden en te vragen wanneer de extra fietsen komen.',
  recipient: 'Gemeente (mevrouw Van der Meer)',
  requirements: [
    'Gebruik een nette aanhef.',
    'Leg uit welk probleem je ’s ochtends bij het station ziet.',
    'Vraag wanneer de beloofde extra deelfietsen er komen.',
    'Sluit beleefd af met je naam.',
  ],
  starterHints: [
    'Beste mevrouw Van der Meer,',
    'Ik reis elke dag met de trein naar school en wil graag een deelfiets gebruiken.',
  ],
  hint: 'Houd je mail beleefd en duidelijk. Gebruik hoofdletters, punten en controleer je werkwoorden.',
  explanation:
    'Deze schrijfopdracht telt niet mee als automatisch goed of fout. Vergelijk je tekst na de toets zelf met de checklist en de voorbeeldtekst.',
  modelAnswer:
    'Beste mevrouw Van der Meer,\n\nIk reis elke ochtend met de trein naar het hoofdstation om naar school te gaan. Graag wil ik daar een deelfiets pakken, maar rond 08.50 uur zijn alle fietsen vaak al weg.\n\nIk las dat de gemeente extra fietsen gaat neerzetten. Kunt u mij vertellen vanaf welke datum deze extra deelfietsen bij het station staan?\n\nAlvast bedankt voor uw reactie.\n\nMet vriendelijke groet,\n[Jouw naam]',
  modelFeedbackPoints: [
    'Beleefde aanhef en afsluiting.',
    'Duidelijk uitgelegd wat het probleem is en wanneer het gebeurt.',
    'Concrete vraag gesteld met een vraagteken.',
  ],
};
