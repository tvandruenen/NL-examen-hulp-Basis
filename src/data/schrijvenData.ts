import type { ModuleDefinition } from '../types/app';

export const SCHRIJVEN_MODULE: ModuleDefinition = {
  id: 'schrijven',
  title: 'Schrijven',
  shortTitle: 'Schrijven',
  subtitle: 'Oefen met e-mails en berichten voor stage, werk, school en sport, met checklist en voorbeeldtekst.',
  estimatedMinutes: '15 min',
  priorityNote: 'Regelmatig oefenen',
  theoryIntro: [
    {
      title: '1. Opbouw van een duidelijk bericht of e-mail',
      explanation:
        'Een net bericht bestaat altijd uit vier vaste onderdelen: een passende aanhef ("Beste mevrouw Bakker,"), de reden waarom je schrijft, de belangrijkste details (datum, tijd, vraag) en een nette afsluiting ("Met vriendelijke groet," + jouw naam).',
      exampleSentence: 'Beste meneer De Vries, / Ik schrijf u omdat... / Met vriendelijke groet, Daan',
      exampleNote:
        'Gebruik geen straattaal of "Yo" bij een stagebedrijf of docent.',
    },
    {
      title: '2. Eerst schrijven, daarna zelf controleren',
      explanation:
        'Controleer na het schrijven altijd je werkwoorden, hoofdletters en punten. Omdat de computer vrije teksten niet eerlijk op inhoud kan beoordelen, vergelijk je jouw tekst met de checklist en de voorbeeldtekst.',
      exampleSentence: 'Tip: lees je eigen bericht één keer zachtjes voor om te horen of je zinnen lekker lopen.',
      exampleNote:
        'Hoor je een pauze? Zet dan meestal een punt of komma.',
    },
  ],
  questions: [
    {
      id: 'sch-1',
      moduleId: 'schrijven',
      topic: 'E-mail aan een stagebedrijf',
      difficulty: 'makkelijk',
      kind: 'writing',
      prompt: 'Schrijf een korte e-mail aan je nieuwe stagebegeleider.',
      situation:
        'Volgende week maandag begin je met je stage bij Garage Van Dijk. Je begeleider heet meneer Van Dijk. Je weet nog niet precies hoe laat je moet beginnen en wat je moet meenemen.',
      recipient: 'Meneer Van Dijk (stagebegeleider)',
      requirements: [
        'Gebruik een nette aanhef.',
        'Zeg wie je bent en dat je volgende week maandag begint met je stage.',
        'Vraag hoe laat je aanwezig moet zijn.',
        'Vraag of je speciale spullen of werkschoenen moet meenemen.',
        'Sluit netjes af met je naam.',
      ],
      starterHints: [
        'Aanhef: Beste meneer Van Dijk,',
        'Beginzin: Volgende week maandag begin ik met mijn stage bij uw garage.',
        'Afsluiting: Met vriendelijke groet, [Jouw naam]',
      ],
      hint: 'Begin met "Beste meneer Van Dijk,". Stel twee korte, duidelijke vragen en sluit af met "Met vriendelijke groet,".',
      explanation:
        'Vergelijk je e-mail met de voorbeeldtekst en de checklist. Kijk vooral of je beide vragen hebt gesteld en je werkwoorden kloppen.',
      modelAnswer:
        'Beste meneer Van Dijk,\n\nVolgende week maandag begin ik met mijn stage bij Garage Van Dijk. Ik heb er veel zin in.\n\nIk wil graag weten hoe laat ik maandag aanwezig moet zijn. Moet ik ook zelf werkschoenen of andere spullen meenemen?\n\nAlvast bedankt voor uw reactie.\n\nMet vriendelijke groet,\n[Jouw naam]',
      modelFeedbackPoints: [
        'Beleefde aanhef ("Beste meneer Van Dijk,") en nette afsluiting.',
        'Duidelijke vragen in aparte, korte zinnen.',
        'Hoofdletters aan het begin van elke zin en punten/vraagtekens aan het eind.',
      ],
    },
    {
      id: 'sch-2',
      moduleId: 'schrijven',
      topic: 'Bericht aan een docent',
      difficulty: 'makkelijk',
      kind: 'writing',
      prompt: 'Stuur een bericht naar je mentor over een tandartsafspraak.',
      situation:
        'Morgen moet je om 11.00 uur naar de tandarts. Je bent daarom het 3e en 4e uur afwezig. Je mentor heet mevrouw De Boer.',
      recipient: 'Mevrouw De Boer (mentor)',
      requirements: [
        'Gebruik een passende aanhef.',
        'Leg uit waarom je morgen een deel van de dag mist.',
        'Noem de tijd van je afspraak (11.00 uur) en welke uren je mist (3e en 4e uur).',
        'Geef aan dat je het gemiste werk inhaalt.',
        'Sluit netjes af.',
      ],
      starterHints: [
        'Aanhef: Beste mevrouw De Boer,',
        'Zin 1: Morgen heb ik om 11.00 uur een afspraak bij de tandarts.',
      ],
      hint: 'Zorg dat de tijd (11.00 uur) en de lesuren (3e en 4e uur) er echt in staan.',
      explanation:
        'Check in de voorbeeldtekst of je bericht beleefd en compleet is.',
      modelAnswer:
        'Beste mevrouw De Boer,\n\nMorgen heb ik om 11.00 uur een afspraak bij de tandarts. Hierdoor mis ik het 3e en 4e lesuur. Ik vraag aan een klasgenoot welk huiswerk ik moet inhalen.\n\nMet vriendelijke groet,\n[Jouw naam]',
      modelFeedbackPoints: [
        'Alle details staan erin: reden, tijd en lesuren.',
        'Je laat zien dat je zelf verantwoordelijkheid neemt voor het gemiste werk.',
      ],
    },
    {
      id: 'sch-3',
      moduleId: 'schrijven',
      topic: 'Verzoek om informatie',
      difficulty: 'makkelijk',
      kind: 'writing',
      prompt: 'Vraag informatie over een bijbaan in de supermarkt.',
      situation:
        'Je hebt op een poster gezien dat Supermarkt Groen nieuwe vakkenvullers zoekt. Je wilt graag weten voor hoeveel uur per week het is en vanaf welke leeftijd je mag solliciteren. Je stuurt een bericht naar de teamleider (mevrouw Bakker).',
      recipient: 'Mevrouw Bakker (teamleider)',
      requirements: [
        'Noem waarom je mailt (de poster over vakkenvullers).',
        'Vraag hoeveel uur per week je werkt.',
        'Vraag vanaf welke leeftijd je kunt solliciteren.',
        'Gebruik een nette aanhef en afsluiting.',
      ],
      starterHints: [
        'Beste mevrouw Bakker,',
        'Ik zag op de poster in de winkel dat u nieuwe vakkenvullers zoekt.',
      ],
      hint: 'Gebruik korte vragen met een vraagteken aan het eind.',
      explanation:
        'Vergelijk je bericht met de checklist: staan beide vragen erin en zijn je zinnen volledig?',
      modelAnswer:
        'Beste mevrouw Bakker,\n\nIk zag in de winkel dat u nieuwe vakkenvullers zoekt. Het lijkt mij leuk om bij Supermarkt Groen te werken.\n\nIk heb twee vragen. Voor hoeveel uur per week is deze bijbaan? En vanaf welke leeftijd mag ik solliciteren?\n\nIk hoor graag van u.\n\nMet vriendelijke groet,\n[Jouw naam]',
      modelFeedbackPoints: [
        'Vriendelijke, enthousiaste toon die past bij solliciteren.',
        'Beide vragen staan helder onder elkaar met vraagtekens.',
      ],
    },
    {
      id: 'sch-4',
      moduleId: 'schrijven',
      topic: 'Reactie op een situatie (te laat op stage)',
      difficulty: 'gemiddeld',
      kind: 'writing',
      prompt: 'Stuur een bericht naar je stagebegeleider omdat je trein uitvalt.',
      situation:
        'Je bent onderweg naar je stage bij Kringloopwinkel De Brug, maar je trein is uitgevallen. Je komt ongeveer 25 minuten later. Je begeleider is meneer Jansen.',
      recipient: 'Meneer Jansen',
      requirements: [
        'Meld direct dat je later komt.',
        'Leg kort uit waarom (trein is uitgevallen).',
        'Zeg hoe laat of hoeveel minuten later je verwacht aan te komen (ongeveer 25 minuten).',
        'Bied netjes je excuses aan.',
      ],
      starterHints: [
        'Beste meneer Jansen,',
        'Mijn trein is helaas uitgevallen, waardoor ik ongeveer 25 minuten later kom.',
      ],
      hint: 'Houd dit bericht kort en duidelijk, zodat meneer Jansen het snel kan lezen.',
      explanation:
        'Goed gedaan als je meteen duidelijk maakt hoe laat je er bent en netjes excuses aanbiedt.',
      modelAnswer:
        'Beste meneer Jansen,\n\nHelaas is mijn trein vanochtend uitgevallen. Ik neem de volgende trein en ben daardoor ongeveer 25 minuten later op mijn stage. Mijn excuses voor het ongemak.\n\nTot straks.\n\nMet vriendelijke groet,\n[Jouw naam]',
      modelFeedbackPoints: [
        'Directe en duidelijke melding.',
        'Beleefde toon ("Mijn excuses voor het ongemak").',
      ],
    },
    {
      id: 'sch-5',
      moduleId: 'schrijven',
      topic: 'Afmelden voor de sporttraining',
      difficulty: 'gemiddeld',
      kind: 'writing',
      prompt: 'Schrijf een bericht naar je trainer om je af te melden.',
      situation:
        'Je hebt vanavond training bij je sportclub, maar je hebt last van je enkel en kunt niet meedoen. Wel wil je zaterdag weer kijken bij de wedstrijd. Je trainer heet Tim.',
      recipient: 'Trainer Tim',
      requirements: [
        'Gebruik een passende aanhef (je kent je trainer goed, dus "Hoi Tim," of "Beste Tim," mag).',
        'Meld je af voor de training van vanavond.',
        'Geef de reden (last van je enkel).',
        'Vertel dat je zaterdag wel komt kijken bij de wedstrijd.',
      ],
      starterHints: [
        'Hoi Tim,',
        'Ik kan vanavond helaas niet meedoen met de training, want...',
      ],
      hint: 'Gebruik een vriendelijke toon die past bij een sporttrainer, maar schrijf wel in hele zinnen met punten en hoofdletters.',
      explanation:
        'Ook bij een iets losser bericht aan je trainer blijven hoofdletters, punten en goede werkwoorden belangrijk!',
      modelAnswer:
        'Hoi Tim,\n\nIk wil mij afmelden voor de training van vanavond. Ik heb sinds gisteren last van mijn enkel en wil even rust houden. Zaterdag kom ik wel langs om het team aan te moedigen bij de wedstrijd.\n\nGroeten,\n[Jouw naam]',
      modelFeedbackPoints: [
        'Vriendelijke aanhef ("Hoi Tim,") en afsluiting ("Groeten,") passend bij een trainer.',
        'Volledige, correcte zinnen zonder spreektaalfouten.',
      ],
    },
    {
      id: 'sch-6',
      moduleId: 'schrijven',
      topic: 'Ziekmelden bij je bijbaan',
      difficulty: 'gemiddeld',
      kind: 'writing',
      prompt: 'Stuur een bericht om je ziek te melden voor je werk.',
      situation:
        'Je moet vanmiddag van 16.00 tot 20.00 uur werken bij de snackbar, maar je bent ziek en hebt koorts. Je stuurt een bericht naar je baas, mevrouw Demir.',
      recipient: 'Mevrouw Demir',
      requirements: [
        'Meld duidelijk dat je vandaag niet kunt werken omdat je ziek bent.',
        'Noem de dienst die je zou werken (16.00 tot 20.00 uur).',
        'Zeg dat je laat weten wanneer je weer beter bent.',
        'Sluit netjes af.',
      ],
      starterHints: [
        'Beste mevrouw Demir,',
        'Helaas moet ik mij ziek melden voor mijn dienst van vandaag (16.00 tot 20.00 uur).',
      ],
      hint: 'Controleer goed of je schrijft: "ik meld mij ziek" of "ik moet mij ziek melden".',
      explanation:
        'Let op werkwoorden: "ik meld" (stam), "ik moet melden" (hele werkwoord).',
      modelAnswer:
        'Beste mevrouw Demir,\n\nHelaas moet ik mij vandaag ziek melden. Ik heb koorts en kan vanmiddag niet werken van 16.00 tot 20.00 uur. Zodra ik mij weer beter voel, laat ik het u meteen weten.\n\nMet vriendelijke groet,\n[Jouw naam]',
      modelFeedbackPoints: [
        'Heldere ziekmelding met de exacte werktijden.',
        'Correct gebruik van werkwoorden ("meld" / "voel").',
      ],
    },
    {
      id: 'sch-7',
      moduleId: 'schrijven',
      topic: 'Kort stukje voor je stageverslag',
      difficulty: 'gemiddeld',
      kind: 'writing',
      prompt: 'Schrijf een korte alinea (4 tot 6 zinnen) over een taak tijdens je stage.',
      situation:
        'Voor school schrijf je een stageverslag. Vertel over een dag op je stage (of verzin een realistische werkdag in een winkel, garage, keuken of kantoor). Leg uit wat je deed, wie je hielp en wat je ervan hebt geleerd.',
      recipient: 'Docent Nederlands / stagebegeleider',
      requirements: [
        'Schrijf 4 tot 6 duidelijke zinnen in de verleden tijd (of tegenwoordige tijd, houd dezelfde tijd aan!).',
        'Vertel welke taak je hebt gedaan.',
        'Noem wat er goed ging of wat je hebt geleerd.',
        'Let op werkwoorden met d/t in de verleden tijd.',
      ],
      starterHints: [
        'Op dinsdag heb ik samen met mijn begeleider...',
        'In het begin vond ik het best spannend, maar...',
      ],
      hint: 'Houd je zinnen kort. Elke zin krijgt één duidelijk onderwerp en een punt aan het eind.',
      explanation:
        'Kijk in de voorbeeldtekst hoe de verleden tijd en voltooide deelwoorden zijn geschreven (bijvoorbeeld "werkte", "uitgelegd", "geleerd").',
      modelAnswer:
        'Vorige week dinsdag heb ik op mijn stage geholpen in het magazijn. Samen met mijn collega controleerde ik de nieuwe bestellingen op de lijst. Daarna zette ik alle dozen op de juiste plank in het schap. In het begin moest ik goed zoeken, maar na een uur ging het al veel sneller. Ik heb geleerd hoe belangrijk het is om netjes en nauwkeurig te werken.',
      modelFeedbackPoints: [
        'Alle zinnen staan netjes in dezelfde tijd (verleden tijd / voltooid verleden).',
        'Duidelijke opbouw: wat deed je, hoe ging het en wat heb je geleerd.',
      ],
    },
    {
      id: 'sch-8',
      moduleId: 'schrijven',
      topic: 'Verzoek om een gesprek met docent',
      difficulty: 'uitdagend',
      kind: 'writing',
      prompt: 'Vraag aan je docent Nederlands om extra uitleg voor het examen.',
      situation:
        'Je merkt dat je werkwoordspelling nog best lastig vindt en wilt voor het examen een keer 15 minuten extra oefenen met je docent, meneer Smit.',
      recipient: 'Meneer Smit (docent Nederlands)',
      requirements: [
        'Gebruik een beleefde aanhef.',
        'Leg uit wat je lastig vindt (werkwoordspelling).',
        'Vraag of jullie deze week 15 minuten kunnen afspreken voor extra uitleg.',
        'Noem een moment waarop jij kunt (bijvoorbeeld na de les of in een tussenuur).',
        'Sluit netjes af.',
      ],
      starterHints: [
        'Beste meneer Smit,',
        'Ik ben aan het oefenen voor het examen Nederlands en merk dat ik werkwoordspelling nog lastig vind.',
      ],
      hint: 'Geef zelf al een voorstel voor een tijdstip; dat maakt het voor je docent makkelijker om ja te zeggen.',
      explanation:
        'Controleer of je vraagteken goed staat en of "Nederlands" met een hoofdletter is geschreven.',
      modelAnswer:
        'Beste meneer Smit,\n\nIk ben druk aan het oefenen voor het examen Nederlands. De leesteksten gaan steeds beter, maar werkwoordspelling vind ik nog lastig.\n\nZou ik deze week misschien een kwartier extra uitleg van u mogen krijgen? Ik ben bijvoorbeeld donderdag het 6e uur vrij.\n\nAlvast bedankt!\n\nMet vriendelijke groet,\n[Jouw naam]',
      modelFeedbackPoints: [
        'Concrete vraag met zelf een voorstel voor een tijdstip.',
        '"Nederlands" is netjes met een hoofdletter geschreven.',
      ],
    },
    {
      id: 'sch-9',
      moduleId: 'schrijven',
      topic: 'Reactie op een roosterwijziging',
      difficulty: 'uitdagend',
      kind: 'writing',
      prompt: 'Reageer op een mail over een verschoven stagedag.',
      situation:
        'Je stagebegeleider (mevrouw Vermeer) mailt dat het volgende week donderdag erg druk is. Ze vraagt of jij die week een keer op vrijdag kunt komen in plaats van donderdag. Jij hebt vrijdag echter school. Stuur een nette reactie.',
      recipient: 'Mevrouw Vermeer',
      requirements: [
        'Bedank voor haar bericht.',
        'Leg vriendelijk uit dat vrijdag niet lukt omdat je dan school hebt.',
        'Doe eventueel een ander voorstel (bijvoorbeeld woensdag of langer blijven op donderdag).',
        'Sluit beleefd af.',
      ],
      starterHints: [
        'Beste mevrouw Vermeer,',
        'Bedankt voor uw bericht. Helaas kan ik volgende week vrijdag niet komen, omdat...',
      ],
      hint: 'Zeg niet alleen "nee, kan niet", maar leg rustig uit waarom en denk mee.',
      explanation:
        'Professioneel reageren betekent dat je vriendelijk blijft en meedenkt over een oplossing.',
      modelAnswer:
        'Beste mevrouw Vermeer,\n\nBedankt voor uw bericht. Helaas kan ik volgende week vrijdag niet komen werken, omdat ik op vrijdag verplichte lessen op school heb.\n\nAls het helpt, kan ik volgende week wel op donderdag een uurtje eerder beginnen. Laat gerust weten of dat handig voor u is.\n\nMet vriendelijke groet,\n[Jouw naam]',
      modelFeedbackPoints: [
        'Beleefde afwijzing met duidelijke reden ("omdat ik...").',
        'Meedenkend alternatief voorgesteld.',
      ],
    },
    {
      id: 'sch-10',
      moduleId: 'schrijven',
      topic: 'Bedankbericht na je stage',
      difficulty: 'uitdagend',
      kind: 'writing',
      prompt: 'Schrijf een bedankmail aan je stagebegeleider na je laatste dag.',
      situation:
        'Je stageweek bij Sportcentrum Actief zit erop. Je hebt veel geleerd van je begeleider (meneer Groot) en wilt hem nog even bedanken via de mail.',
      recipient: 'Meneer Groot',
      requirements: [
        'Bedank meneer Groot voor de fijne stageperiode.',
        'Noem één concreet ding dat je leuk vond of hebt geleerd.',
        'Wens hem en het team succes verder.',
        'Gebruik een nette aanhef en afsluiting.',
      ],
      starterHints: [
        'Beste meneer Groot,',
        'Via dit bericht wil ik u bedanken voor de leuke en leerzame stageperiode.',
      ],
      hint: 'Een klein detail noemen (zoals helpen bij de balie of een les voorbereiden) maakt je bedankje extra persoonlijk.',
      explanation:
        'Controleer op het eind nog één keer alle werkwoorden (bijvoorbeeld "heb geleerd", "vond") en je punten.',
      modelAnswer:
        'Beste meneer Groot,\n\nVia dit bericht wil ik u en alle collega’s nog hartelijk bedanken voor de fijne stage bij Sportcentrum Actief. Ik heb veel geleerd, vooral over hoe je klanten vriendelijk ontvangt bij de balie.\n\nIk vond het een erg leuke week en wens u en het team heel veel succes verder.\n\nMet vriendelijke groet,\n[Jouw naam]',
      modelFeedbackPoints: [
        'Persoonlijk compliment met een concreet voorbeeld.',
        'Nette en verzorgde afsluiting.',
      ],
    },
  ],
};
