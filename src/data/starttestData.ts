import type { StarttestQuestion } from '../types/app';

export const STARTTEST_QUESTIONS: StarttestQuestion[] = [
  // 1-3: Werkwoordspelling
  {
    id: 'st-ww-1',
    domain: 'werkwoordspelling',
    domainLabel: 'Werkwoordspelling',
    topic: 'Tegenwoordige tijd (d / t / dt)',
    prompt: 'Welke vorm is juist? "Morgen ___ jij om 08.30 uur op je stage."',
    options: ['begind', 'begint', 'begin', 'begindt'],
    correctIndex: 2,
    explanation:
      'Als "jij" achter de persoonsvorm staat (omkering), gebruik je alleen de stam: "begin jij". Er komt dus geen t achter.',
  },
  {
    id: 'st-ww-2',
    domain: 'werkwoordspelling',
    domainLabel: 'Werkwoordspelling',
    topic: 'Tegenwoordige tijd (stam + t)',
    prompt: 'Kies de juiste vorm: "Mijn stagebegeleider ___ altijd rustig wat ik moet doen."',
    options: ['antwoort', 'antwoord', 'antwoordt', 'antwoorden'],
    correctIndex: 2,
    explanation:
      'Het onderwerp is "mijn stagebegeleider" (hij/zij). De stam van antwoorden is "antwoord". In de tegenwoordige tijd komt daar een t bij: "antwoordt".',
  },
  {
    id: 'st-ww-3',
    domain: 'werkwoordspelling',
    domainLabel: 'Werkwoordspelling',
    topic: "Voltooid deelwoord ('t kofschip)",
    prompt: 'Welke zin is goed geschreven?',
    options: [
      'Gisteren heb ik de hele middag gewerkt.',
      'Gisteren heb ik de hele middag gewerkd.',
      'Gisteren heb ik de hele middag werkten.',
      'Gisteren heb ik de hele middag gewerkte.',
    ],
    correctIndex: 0,
    explanation:
      'Bij "werken" haal je -en eraf: werk. De laatste letter k zit in ’t kofschip. Daarom eindigt het voltooid deelwoord op een t: "gewerkt".',
  },

  // 4-6: Veelvoorkomende spellingproblemen
  {
    id: 'st-sp-1',
    domain: 'spelling',
    domainLabel: 'Spelling en leestekens',
    topic: 'Verwarrende woorden (jou / jouw)',
    prompt: 'Kies het juiste woord: "Is ___ rooster voor volgende week al bekend?"',
    options: ['jou', 'jouw'],
    correctIndex: 1,
    explanation:
      '"Jouw" gebruik je als iets van iemand is (jouw rooster). Kun je er "mijn" invullen? Dan schrijf je "jouw" met een w.',
  },
  {
    id: 'st-sp-2',
    domain: 'spelling',
    domainLabel: 'Spelling en leestekens',
    topic: 'Verwarrende woorden (als / dan)',
    prompt: 'Welke zin klopt?',
    options: [
      'De trein doet er langer over als de bus.',
      'De trein doet er langer over dan de bus.',
      'De trein doet er even lang over dan de bus.',
      'De trein is net zo snel dan de bus.',
    ],
    correctIndex: 1,
    explanation:
      'Na een vergrotende trap zoals "langer" of "sneller" gebruik je altijd "dan". Na "even" of "net zo" gebruik je "als".',
  },
  {
    id: 'st-sp-3',
    domain: 'spelling',
    domainLabel: 'Spelling en leestekens',
    topic: 'Aan elkaar of los',
    prompt: 'Welke schrijfwijze is juist?',
    options: [
      'Ik vul vanavond mijn stage verslag in.',
      'Ik vul vanavond mijn stageverslag in.',
      'Ik vul vanavond mijn stage-verslag in.',
      'Ik vul van avond mijn stageverslag in.',
    ],
    correctIndex: 1,
    explanation:
      'Samenstellingen schrijf je in het Nederlands aan elkaar: "stageverslag" en "vanavond" zijn allebei één woord.',
  },

  // 7-9: Grammatica en zinsbouw
  {
    id: 'st-gr-1',
    domain: 'grammatica',
    domainLabel: 'Grammatica en zinsbouw',
    topic: 'Persoonsvorm vinden',
    prompt: 'Wat is de persoonsvorm in deze zin? "Na de training drinkt Noor een groot glas water."',
    options: ['Na', 'training', 'drinkt', 'Noor'],
    correctIndex: 2,
    explanation:
      'Maak er een vraagzin van: "Drinkt Noor na de training een groot glas water?" Het woord dat vooraan komt te staan is de persoonsvorm: "drinkt".',
  },
  {
    id: 'st-gr-2',
    domain: 'grammatica',
    domainLabel: 'Grammatica en zinsbouw',
    topic: 'Onderwerp vinden',
    prompt: 'Wat is het onderwerp in deze zin? "In het magazijn zetten de leerlingen alle dozen netjes klaar."',
    options: ['In het magazijn', 'zetten', 'de leerlingen', 'alle dozen'],
    correctIndex: 2,
    explanation:
      'De persoonsvorm is "zetten". Stel de vraag: Wie of wat zetten? Antwoord: "de leerlingen". Dat is het onderwerp.',
  },
  {
    id: 'st-gr-3',
    domain: 'grammatica',
    domainLabel: 'Grammatica en zinsbouw',
    topic: 'Woordvolgorde en hele zin',
    prompt: 'Welke zin heeft een goede, duidelijke woordvolgorde?',
    options: [
      'Omdat ik te laat was de bus miste ik.',
      'Ik miste de bus, omdat ik te laat was.',
      'Omdat ik was te laat, ik de bus miste.',
      'Miste ik de bus, omdat te laat ik was.',
    ],
    correctIndex: 1,
    explanation:
      'In een goede zin staan de werkwoorden en het onderwerp op de juiste plek: "Ik miste de bus, omdat ik te laat was."',
  },

  // 10-12: Lezen en schrijven
  {
    id: 'st-ls-1',
    domain: 'lezen_schrijven',
    domainLabel: 'Lezen en schrijven',
    topic: 'Signaalwoord herkennen',
    context:
      'Tekstje: "Veel leerlingen vergeten hun werkschoenen mee te nemen naar de praktijkles. Daarom hangt er vanaf maandag een groot bord naast de deur."',
    prompt: 'Wat geeft het woord "Daarom" in de tweede zin aan?',
    options: [
      'Een tegenstelling',
      'Een voorbeeld',
      'Een gevolg of reden',
      'Een tijdsvolgorde',
    ],
    correctIndex: 2,
    explanation:
      '"Daarom" is een signaalwoord voor een gevolg (oorzaak en gevolg): omdat veel leerlingen hun schoenen vergeten, hangt er nu een bord.',
  },
  {
    id: 'st-ls-2',
    domain: 'lezen_schrijven',
    domainLabel: 'Lezen en schrijven',
    topic: 'Schrijversdoel',
    context:
      'Tekstje: "Doe tijdens de open dag mee met de rondleiding door de werkplaats. Meld je vandaag nog gratis aan via de schoolsite!"',
    prompt: 'Wat is het belangrijkste doel van dit bericht?',
    options: [
      'Een grappig verhaal vertellen',
      'De lezer iets laten doen (aanmelden)',
      'Uitleggen hoe een machine werkt',
      'Klachten verzamelen over de werkplaats',
    ],
    correctIndex: 1,
    explanation:
      'De schrijver roept je op om mee te doen en je aan te melden ("Meld je vandaag nog aan!"). Het doel is dus activeren / overhalen om iets te doen.',
  },
  {
    id: 'st-ls-3',
    domain: 'lezen_schrijven',
    domainLabel: 'Lezen en schrijven',
    topic: 'Passende aanhef in een e-mail',
    prompt:
      'Je stuurt een e-mail naar mevrouw Jansen, je nieuwe stagebegeleider die je nog niet goed kent. Welke aanhef past het best?',
    options: [
      'Yo Jansen,',
      'Beste mevrouw Jansen,',
      'Hé hoi,',
      'Met vriendelijke groet,',
    ],
    correctIndex: 1,
    explanation:
      '"Beste mevrouw Jansen," is beleefd en past goed bij een stagebegeleider. "Met vriendelijke groet," gebruik je pas als afsluiting onderaan je mail.',
  },
];
