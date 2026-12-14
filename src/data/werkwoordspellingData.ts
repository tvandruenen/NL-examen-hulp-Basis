import type { ModuleDefinition } from '../types/app';

export const WERKWOORDSPELLING_MODULE: ModuleDefinition = {
  id: 'werkwoordspelling',
  title: 'Werkwoordspelling',
  shortTitle: 'Werkwoorden',
  subtitle: 'Oefen met persoonsvorm, stam + t, d/t/dt, verleden tijd en ’t kofschip.',
  estimatedMinutes: '10–15 min',
  priorityNote: 'Extra aandachtspunt',
  theoryIntro: [
    {
      title: '1. Stam en persoonsvorm (tegenwoordige tijd)',
      explanation:
        'Zoek eerst het onderwerp en de tijd. De stam is de ik-vorm (het hele werkwoord min -en). Bij hij, zij, het, jij (voor het werkwoord) of een enkelvoudig onderwerp krijg je stam + t.',
      exampleSentence: 'Jij wordt morgen 16 jaar.',
      exampleNote:
        'Het onderwerp is jij. De persoonsvorm staat in de tegenwoordige tijd. De stam is word. Bij jij voor de persoonsvorm komt er een t achter: wordt.',
    },
    {
      title: '2. Let op als jij/je achter het werkwoord staat',
      explanation:
        'Staat jij of je achter de persoonsvorm (bijvoorbeeld in een vraag)? Dan schrijf je alleen de stam. Er komt géén extra t achter.',
      exampleSentence: 'Word jij morgen 16?',
      exampleNote:
        'Jij staat achter de persoonsvorm. Daarom gebruik je alleen de stam: Word.',
    },
    {
      title: '3. Verleden tijd en voltooid deelwoord (’t kofschip)',
      explanation:
        'Haal -en van het hele werkwoord af. Zit de laatste letter in ’t kofschip (t, k, f, s, ch, p)? Dan gebruik je -te / -ten en eindigt het voltooid deelwoord op een t. Anders gebruik je -de / -den en eindigt het op een d.',
      exampleSentence: 'werken → werk (k zit in ’t kofschip) → ik werkte, ik heb gewerkt.',
      exampleNote:
        'Horen → hoor (r zit niet in ’t kofschip) → ik hoorde, ik heb gehoord.',
    },
  ],
  questions: [
    // Makkelijk (1-4)
    {
      id: 'ww-1',
      moduleId: 'werkwoordspelling',
      topic: 'Persoonsvorm vinden',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Wat is de persoonsvorm in deze zin? "Sem fietst elke ochtend naar zijn bijbaan."',
      options: ['Sem', 'fietst', 'elke', 'bijbaan'],
      correctIndex: 1,
      hint: 'Maak er een vraagzin van. Het werkwoord dat helemaal vooraan komt is de persoonsvorm.',
      explanation:
        'Als je er een vraag van maakt ("Fietst Sem elke ochtend naar zijn bijbaan?"), staat "fietst" vooraan. Dat is de persoonsvorm.',
    },
    {
      id: 'ww-2',
      moduleId: 'werkwoordspelling',
      topic: 'Onderwerp vinden',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'Wat is het onderwerp in deze zin? "Op vrijdag controleert de trainer alle ballen."',
      options: ['Op vrijdag', 'controleert', 'de trainer', 'alle ballen'],
      correctIndex: 2,
      hint: 'Vraag jezelf af: wie of wat controleert?',
      explanation:
        'De persoonsvorm is "controleert". Wie controleert? "De trainer". Dat is het onderwerp van de zin.',
    },
    {
      id: 'ww-3',
      moduleId: 'werkwoordspelling',
      topic: 'Tijd herkennen',
      difficulty: 'makkelijk',
      kind: 'multiple_choice',
      prompt: 'In welke tijd staat deze zin? "Vorige week maakten wij samen een poster voor de sportdag."',
      options: ['Tegenwoordige tijd (nu)', 'Verleden tijd (toen)'],
      correctIndex: 1,
      hint: 'Kijk naar het woord "Vorige week" en de vorm "maakten".',
      explanation:
        '"Vorige week" en het werkwoord "maakten" laten zien dat het al gebeurd is. De zin staat dus in de verleden tijd.',
    },
    {
      id: 'ww-4',
      moduleId: 'werkwoordspelling',
      topic: 'Stam, stam + t en hele werkwoord',
      difficulty: 'makkelijk',
      kind: 'fill_in',
      prompt: 'Vul de juiste vorm van "werken" in (tegenwoordige tijd).',
      sentenceBefore: 'Ik',
      sentenceAfter: 'op zaterdag in een supermarkt.',
      acceptedAnswers: ['werk'],
      placeholder: 'typ het werkwoord',
      hint: 'Bij "ik" gebruik je alleen de stam: het hele werkwoord min -en.',
      explanation:
        'Het onderwerp is "ik". De stam van werken is "werk". Bij "ik" komt er geen t achter.',
    },

    // Gemiddeld (5-8)
    {
      id: 'ww-5',
      moduleId: 'werkwoordspelling',
      topic: 'Werkwoorden met d, t en dt',
      difficulty: 'gemiddeld',
      kind: 'fill_in',
      prompt: 'Vul de juiste vorm van "worden" in (tegenwoordige tijd).',
      sentenceBefore: 'Jij',
      sentenceAfter: 'morgen 16 jaar.',
      acceptedAnswers: ['wordt'],
      placeholder: 'typ word / wordt',
      hint: 'Staat "jij" voor of achter de persoonsvorm? De stam eindigt op een d.',
      explanation:
        'Het onderwerp is jij. De persoonsvorm staat in de tegenwoordige tijd. De stam is word. Bij jij komt er in deze zin een t achter: wordt.',
    },
    {
      id: 'ww-6',
      moduleId: 'werkwoordspelling',
      topic: 'Stam zonder t bij jij achter het werkwoord',
      difficulty: 'gemiddeld',
      kind: 'fill_in',
      prompt: 'Vul de juiste vorm van "worden" in deze vraagzin in.',
      sentenceBefore: '',
      sentenceAfter: 'jij morgen 16?',
      acceptedAnswers: ['Word', 'word'],
      placeholder: 'typ Word / Wordt',
      hint: 'Let op! "jij" staat hier achter het werkwoord. Komt er dan een t achter de stam?',
      explanation:
        'Omdat "jij" achter de persoonsvorm staat, schrijf je alleen de stam: Word. Er komt géén extra t achter.',
    },
    {
      id: 'ww-7',
      moduleId: 'werkwoordspelling',
      topic: 'Werkwoorden met d, t en dt',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Kies de juiste vorm: "De buschauffeur ___ altijd vriendelijk naar de leerlingen."',
      options: ['groet', 'groett', 'groete', 'groedt'],
      correctIndex: 0,
      hint: 'De stam van groeten is "groet". Schrijf je in het Nederlands dubbel tt aan het einde?',
      explanation:
        'De stam is "groet" en eindigt al op een t. In de tegenwoordige tijd komt er geen tweede t bij: dus gewoon "groet".',
    },
    {
      id: 'ww-8',
      moduleId: 'werkwoordspelling',
      topic: 'Hele werkwoord of persoonsvorm',
      difficulty: 'gemiddeld',
      kind: 'multiple_choice',
      prompt: 'Welke vorm klopt in deze zin? "Mijn mentor wil mij goed ___."',
      options: ['helpt', 'helpen', 'help', 'geholpen'],
      correctIndex: 1,
      hint: 'Er staat al een persoonsvorm in de zin ("wil"). Wat voor vorm hoort er achter "wil"?',
      explanation:
        '"Wil" is de persoonsvorm. Achter "wil" komt het hele werkwoord aan het einde van de zin: "helpen".',
    },

    // Uitdagend (9-12)
    {
      id: 'ww-9',
      moduleId: 'werkwoordspelling',
      topic: 'Werkwoorden met d, t en dt',
      difficulty: 'uitdagend',
      kind: 'fill_in',
      prompt: 'Vul de juiste vorm van "vinden" in (tegenwoordige tijd).',
      sentenceBefore: 'Onze stagiair',
      sentenceAfter: 'het werk in de garage erg leuk.',
      acceptedAnswers: ['vindt'],
      placeholder: 'typ vind / vindt',
      hint: 'Vervang "Onze stagiair" in gedachten door "hij". Wat is de stam van vinden?',
      explanation:
        'De stam van vinden is "vind". Het onderwerp is "onze stagiair" (hij/zij). Dus schrijf je stam + t: "vindt".',
    },
    {
      id: 'ww-10',
      moduleId: 'werkwoordspelling',
      topic: '’t Kofschip bij verleden tijd',
      difficulty: 'uitdagend',
      kind: 'fill_in',
      prompt: 'Vul de juiste verleden tijd van "praten" in.',
      sentenceBefore: 'Na de les',
      sentenceAfter: 'ik nog even met mijn docent.',
      acceptedAnswers: ['praatte'],
      placeholder: 'typ praate / praatte / praadde',
      hint: 'Haal -en van praten af: praat. Zit de t in ’t kofschip? Plak dan -te achter de stam.',
      explanation:
        'De stam is "praat". De laatste letter t zit in ’t kofschip. Dus krijg je stam + te: praat + te = "praatte" (met dubbel t).',
    },
    {
      id: 'ww-11',
      moduleId: 'werkwoordspelling',
      topic: 'Voltooid deelwoord met ’t kofschip',
      difficulty: 'uitdagend',
      kind: 'multiple_choice',
      prompt: 'Welk voltooid deelwoord is juist? "Ik heb het gereedschap netjes ___." (opruimen)',
      options: ['opgeruimt', 'opgeruimd', 'opruimd', 'opgeruimte'],
      correctIndex: 1,
      hint: 'Haal -en van opruimen af: opruim. Zit de m in ’t kofschip?',
      explanation:
        'Als je -en van opruimen afhaalt, blijft "opruim" over. De m zit niet in ’t kofschip. Daarom schrijf je een d aan het eind: "opgeruimd".',
    },
    {
      id: 'ww-12',
      moduleId: 'werkwoordspelling',
      topic: 'Voltooid deelwoord met ’t kofschip',
      difficulty: 'uitdagend',
      kind: 'fill_in',
      prompt: 'Vul het juiste voltooid deelwoord van "poetsen" in.',
      sentenceBefore: 'Zij heeft alle tafels in de kantine goed',
      sentenceAfter: '.',
      acceptedAnswers: ['gepoetst'],
      placeholder: 'typ gepoetst / gepoetsd',
      hint: 'Haal -en van poetsen af: poets. Zit de s in ’t kofschip?',
      explanation:
        'Haal -en van poetsen af: "poets". De s zit in ’t kofschip. Daarom eindigt het voltooid deelwoord op een t: "gepoetst".',
    },
  ],
};
