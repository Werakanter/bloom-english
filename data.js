window.COURSE_DATA = {
  lessons: [
    {
      id: "l1",
      unit: 1,
      level: "B2",
      category: "Komunikacja",
      title: "Say it with precision",
      subtitle: "Wyrażaj opinię pewnie, ale bez przesady",
      minutes: 22,
      accent: "purple",
      objectives: ["łagodzić i wzmacniać opinię", "rozpoznawać ton wypowiedzi", "używać precyzyjnych określeń"],
      readingTitle: "Why careful language sounds more convincing",
      reading: [
        "People often assume that confident speakers use absolute statements. In reality, effective communicators tend to leave room for doubt. A phrase such as ‘The evidence strongly suggests…’ may sound more credible than ‘This proves…’, especially when the facts are incomplete.",
        "This technique is called hedging. It does not necessarily make an argument weak. On the contrary, it shows that the speaker understands complexity. At the same time, boosters such as ‘clearly’ or ‘undoubtedly’ can highlight a point that is well supported.",
        "The key is balance. Too many cautious expressions can make you sound uncertain, whereas too many strong claims may appear aggressive. Skilled speakers adjust the strength of their language to the quality of their evidence."
      ],
      grammar: {
        title: "Hedging and boosting",
        intro: "Hedging łagodzi twierdzenie, a boosting je wzmacnia. Dobierz siłę wypowiedzi do jakości dowodów.",
        patterns: [
          ["Hedging", "It seems that… · tends to… · may well… · is likely to…"],
          ["Boosting", "Clearly… · there is no doubt that… · undoubtedly…"],
          ["Kontrast", "The plan may be costly; nevertheless, it is clearly worth considering."]
        ]
      },
      vocabulary: [
        ["compelling", "przekonujący", "She made a compelling argument for change."],
        ["to acknowledge", "przyznać; uznać", "We should acknowledge the limits of the study."],
        ["plausible", "wiarygodny; prawdopodobny", "That is a plausible explanation."],
        ["to undermine", "podważać", "The error undermined his main claim."],
        ["nuanced", "uwzględniający niuanse", "Her answer was thoughtful and nuanced."],
        ["assertion", "twierdzenie", "The assertion requires stronger evidence."]
      ],
      exercises: [
        { id: "l1e1", type: "choice", prompt: "The results ___ suggest that the new method works.", options: ["strongly", "barely ever", "hardly no", "much likely"], answer: "strongly", explanation: "‘Strongly suggest’ to naturalne połączenie wyrazów." },
        { id: "l1e2", type: "choice", prompt: "Wybierz najbardziej wyważone zdanie.", options: ["This proves the policy will fail.", "The evidence appears to indicate that the policy may fail.", "The policy obviously always fails.", "Everyone knows the policy will fail."], answer: "The evidence appears to indicate that the policy may fail.", explanation: "‘Appears to indicate’ i ‘may’ sygnalizują właściwą ostrożność." },
        { id: "l1e3", type: "text", prompt: "Uzupełnij: Regular exercise ___ to improve concentration.", answer: ["tends"], displayAnswer: "tends", explanation: "Po ‘tends’ używamy bezokolicznika z ‘to’." },
        { id: "l1e4", type: "choice", prompt: "Which word means ‘przekonujący’?", options: ["plausible", "compelling", "nuanced", "cautious"], answer: "compelling", explanation: "‘Compelling’ opisuje coś bardzo przekonującego." },
        { id: "l1e5", type: "text", prompt: "Przetłumacz jednym słowem: podważać", answer: ["undermine", "to undermine"], displayAnswer: "undermine", explanation: "To undermine an argument = podważyć argument." }
      ]
    },
    {
      id: "l2",
      unit: 2,
      level: "B2",
      category: "Praca",
      title: "Better ways of working",
      subtitle: "Rozmawiaj o zmianach, warunkach i konsekwencjach",
      minutes: 24,
      accent: "green",
      objectives: ["stosować okresy warunkowe", "omawiać kulturę pracy", "formułować sugestie"],
      readingTitle: "The four-day week: less time, better results?",
      reading: [
        "A growing number of organisations are experimenting with a four-day working week. If employees receive the same salary for fewer hours, critics argue that productivity will fall. Early trials, however, paint a more complex picture.",
        "When teams have introduced shorter meetings and protected periods of focused work, many have maintained their output. Employees report that if they had continued with the old schedule, they would have been more likely to burn out.",
        "A shorter week is not suitable for every workplace. If customer support must remain available, companies need rotating schedules. Yet the experiments raise an important question: would we work differently if time, rather than presence, were treated as the scarce resource?"
      ],
      grammar: {
        title: "Conditionals in real discussion",
        intro: "Okresy warunkowe opisują fakty, realne możliwości, hipotetyczne sytuacje oraz alternatywną przeszłość.",
        patterns: [
          ["Real future", "If the trial succeeds, we will extend it."],
          ["Hypothetical now", "If I worked fewer hours, I would focus better."],
          ["Alternative past", "If they had planned ahead, they would have avoided delays."]
        ]
      },
      vocabulary: [
        ["workload", "obciążenie pracą", "Her workload has increased significantly."],
        ["output", "wynik; wydajność", "The team maintained its output."],
        ["to streamline", "usprawnić", "We streamlined the approval process."],
        ["burnout", "wypalenie", "Flexible hours may reduce burnout."],
        ["viable", "wykonalny; opłacalny", "Is the proposal financially viable?"],
        ["to retain", "zatrzymać", "The company wants to retain skilled staff."]
      ],
      exercises: [
        { id: "l2e1", type: "choice", prompt: "If the pilot ___ successful, we will expand it.", options: ["is", "will be", "would be", "had been"], answer: "is", explanation: "W first conditional po ‘if’ stosujemy Present Simple." },
        { id: "l2e2", type: "text", prompt: "Uzupełnij: If I had known, I ___ have warned you.", answer: ["would", "could"], displayAnswer: "would / could", explanation: "Third conditional: if + Past Perfect, would/could have + III forma." },
        { id: "l2e3", type: "choice", prompt: "‘Streamline a process’ oznacza:", options: ["wydłużyć proces", "usprawnić proces", "opisać proces", "zatrzymać proces"], answer: "usprawnić proces", explanation: "‘To streamline’ oznacza uczynić coś prostszym i wydajniejszym." },
        { id: "l2e4", type: "choice", prompt: "If we ___ shorter meetings, we might get more done.", options: ["had", "will have", "have had", "would have"], answer: "had", explanation: "Hipotetyczna sytuacja obecna: if + Past Simple, might/would + bezokolicznik." },
        { id: "l2e5", type: "text", prompt: "Przetłumacz: obciążenie pracą", answer: ["workload", "the workload"], displayAnswer: "workload", explanation: "Workload = ilość pracy przypadająca na osobę lub zespół." }
      ]
    },
    {
      id: "l3",
      unit: 3,
      level: "B2+",
      category: "Media",
      title: "Read between the headlines",
      subtitle: "Oceniaj źródła i upraszczaj rozbudowane zdania",
      minutes: 25,
      accent: "orange",
      objectives: ["oceniać wiarygodność informacji", "skracać relative clauses", "opisywać stronniczość"],
      readingTitle: "A headline is not the whole story",
      reading: [
        "News stories, designed to attract immediate attention, often compress complicated events into a few emotional words. A headline shared thousands of times can shape public opinion even when few people have read the article itself.",
        "Readers seeking reliable information should look beyond the headline. Who produced the story? Which sources are quoted, and which voices are missing? Claims supported by named experts and original data are generally easier to verify.",
        "This does not mean that every biased article contains false information. Bias can appear through selection: a writer may present accurate facts while leaving out relevant context. Media literacy therefore involves both checking what is present and noticing what is absent."
      ],
      grammar: {
        title: "Participle clauses",
        intro: "Imiesłowy pozwalają skrócić zdania względne i uniknąć powtórzeń.",
        patterns: [
          ["Active", "Readers who seek facts → Readers seeking facts"],
          ["Passive", "Claims which are supported by data → Claims supported by data"],
          ["Reason/result", "Having checked the source, she shared the article."]
        ]
      },
      vocabulary: [
        ["misleading", "wprowadzający w błąd", "The headline was technically true but misleading."],
        ["bias", "stronniczość", "Every source may contain some bias."],
        ["to verify", "zweryfikować", "Verify the claim before sharing it."],
        ["source", "źródło", "The article links to its original source."],
        ["to omit", "pominąć", "The report omitted a crucial detail."],
        ["credible", "wiarygodny", "Look for credible, independent evidence."]
      ],
      exercises: [
        { id: "l3e1", type: "choice", prompt: "Articles ___ to provoke anger spread quickly.", options: ["designed", "designing", "were design", "have designing"], answer: "designed", explanation: "‘Designed’ ma znaczenie bierne: artykuły zaprojektowane, by…" },
        { id: "l3e2", type: "text", prompt: "Skróć fragment: People who seek reliable news → People ___ reliable news", answer: ["seeking"], displayAnswer: "seeking", explanation: "Czynne relative clause skracamy za pomocą formy -ing." },
        { id: "l3e3", type: "choice", prompt: "Informacja ‘credible’ jest:", options: ["wiarygodna", "emocjonalna", "krótka", "stronnicza"], answer: "wiarygodna", explanation: "Credible = believable and trustworthy." },
        { id: "l3e4", type: "choice", prompt: "___ checked the original report, Marta corrected her post.", options: ["Having", "Have", "Had", "Being"], answer: "Having", explanation: "‘Having checked’ pokazuje czynność wcześniejszą." },
        { id: "l3e5", type: "text", prompt: "Przetłumacz jednym słowem: pominąć", answer: ["omit", "to omit"], displayAnswer: "omit", explanation: "To omit = celowo lub przypadkowo czegoś nie uwzględnić." }
      ]
    },
    {
      id: "l4",
      unit: 4,
      level: "B2+",
      category: "Środowisko",
      title: "Small choices, real impact",
      subtitle: "Mów o odpowiedzialności i podkreślaj najważniejsze informacje",
      minutes: 26,
      accent: "teal",
      objectives: ["używać cleft sentences", "dyskutować o konsumpcji", "rozróżniać impact i outcome"],
      readingTitle: "Beyond the perfect green lifestyle",
      reading: [
        "Environmental advice can feel overwhelming. Consumers are told to avoid plastic, fly less, buy local food and replace old appliances. What many people need, however, is not another list of perfect choices but a realistic place to begin.",
        "It is repeated behaviour that creates lasting change. A person who cycles to work twice a week may achieve more over a year than someone who follows an ambitious plan for ten days and then gives up.",
        "Individual action alone cannot solve a systemic problem. What governments and businesses do matters enormously. Still, personal choices can change demand, influence social norms and demonstrate public support for wider reforms."
      ],
      grammar: {
        title: "Cleft sentences for emphasis",
        intro: "Cleft sentences przenoszą nacisk na najważniejszy element zdania.",
        patterns: [
          ["It-cleft", "It is repeated behaviour that creates change."],
          ["What-cleft", "What people need is a realistic plan."],
          ["The thing that…", "The thing that matters most is consistency."]
        ]
      },
      vocabulary: [
        ["sustainable", "zrównoważony", "We need a more sustainable transport system."],
        ["to phase out", "stopniowo wycofywać", "The city will phase out diesel buses."],
        ["incentive", "zachęta; bodziec", "Tax cuts provide an incentive to invest."],
        ["consumption", "konsumpcja; zużycie", "Energy consumption fell by ten per cent."],
        ["lasting", "trwały", "Small habits can create lasting change."],
        ["trade-off", "kompromis koszt–korzyść", "Every policy involves a trade-off."]
      ],
      exercises: [
        { id: "l4e1", type: "choice", prompt: "___ people need is a realistic starting point.", options: ["What", "It", "That", "Which"], answer: "What", explanation: "What-cleft: What + zdanie + forma ‘be’." },
        { id: "l4e2", type: "text", prompt: "Uzupełnij: It is consistency ___ makes the habit effective.", answer: ["that", "which"], displayAnswer: "that", explanation: "W konstrukcji it-cleft najczęściej używamy ‘that’." },
        { id: "l4e3", type: "choice", prompt: "‘Phase out’ oznacza:", options: ["wprowadzić natychmiast", "stopniowo wycofać", "ponownie wykorzystać", "zwiększyć cenę"], answer: "stopniowo wycofać", explanation: "To phase something out = zakończyć używanie etapami." },
        { id: "l4e4", type: "choice", prompt: "Every environmental policy involves a ___ between cost and impact.", options: ["trade-off", "workload", "headline", "assertion"], answer: "trade-off", explanation: "Trade-off to kompromis, w którym zyskujemy coś kosztem czegoś innego." },
        { id: "l4e5", type: "text", prompt: "Przetłumacz jednym słowem: trwały", answer: ["lasting", "durable", "permanent"], displayAnswer: "lasting", explanation: "Lasting change = trwała zmiana." }
      ]
    },
    {
      id: "l5",
      unit: 5,
      level: "C1",
      category: "Historie",
      title: "The story behind the mistake",
      subtitle: "Opowiadaj o przeszłości z większą precyzją",
      minutes: 27,
      accent: "purple",
      objectives: ["wyrażać przypuszczenia o przeszłości", "budować napięcie", "stosować inwersję"],
      readingTitle: "The map that sent us the wrong way",
      reading: [
        "We should have noticed that the road was becoming narrower. The map app had promised a quick route through the hills, and none of us questioned it until the asphalt disappeared. Had we checked a paper map, we might have avoided the next three hours entirely.",
        "The track could not have been intended for cars. Branches scraped both sides, while the rain turned the ground into mud. Only when we reached a locked gate did we admit that we were completely lost.",
        "Rarely have I felt so relieved to see a stranger. A farmer appeared behind the gate, listened to our story and laughed. The route may have ruined our schedule, but it gave us the most memorable afternoon of the trip."
      ],
      grammar: {
        title: "Past modals and inversion",
        intro: "Past modals oceniają przeszłość; inwersja nadaje opowieści bardziej formalny lub dramatyczny ton.",
        patterns: [
          ["Criticism", "We should have checked the map."],
          ["Deduction", "The track can’t have been intended for cars."],
          ["Inversion", "Rarely have I felt… · Had we checked…, we might have…"]
        ]
      },
      vocabulary: [
        ["to overlook", "przeoczyć", "We overlooked an important warning sign."],
        ["setback", "niepowodzenie; przeszkoda", "The delay was only a temporary setback."],
        ["to unfold", "rozwijać się", "We watched the strange scene unfold."],
        ["reluctant", "niechętny", "She was reluctant to admit the mistake."],
        ["vivid", "wyrazisty", "I still have a vivid memory of that day."],
        ["in hindsight", "z perspektywy czasu", "In hindsight, the risk was obvious."]
      ],
      exercises: [
        { id: "l5e1", type: "choice", prompt: "The road was blocked. We ___ have taken the other route.", options: ["should", "must", "can", "may to"], answer: "should", explanation: "‘Should have’ wyraża krytykę lub żal dotyczący przeszłości." },
        { id: "l5e2", type: "text", prompt: "Uzupełnij inwersję: Rarely ___ I seen such heavy rain.", answer: ["have", "had"], displayAnswer: "have", explanation: "Po wyrażeniu negatywnym na początku zdania następuje inwersja." },
        { id: "l5e3", type: "choice", prompt: "___ we left earlier, we might have caught the train.", options: ["Had", "Have", "Were", "Should"], answer: "Had", explanation: "‘Had we left…’ = ‘If we had left…’." },
        { id: "l5e4", type: "choice", prompt: "‘In hindsight’ oznacza:", options: ["bez wahania", "z perspektywy czasu", "przez przypadek", "na pierwszy rzut oka"], answer: "z perspektywy czasu", explanation: "Zwrot służy do późniejszej oceny minionej sytuacji." },
        { id: "l5e5", type: "text", prompt: "Przetłumacz jednym słowem: przeoczyć", answer: ["overlook", "to overlook", "miss"], displayAnswer: "overlook", explanation: "To overlook a detail = przeoczyć szczegół." }
      ]
    },
    {
      id: "l6",
      unit: 6,
      level: "C1",
      category: "Argumentacja",
      title: "Build a stronger argument",
      subtitle: "Pisz formalnie, spójnie i rzeczowo",
      minutes: 29,
      accent: "green",
      objectives: ["stosować nominalizację", "budować akapity argumentacyjne", "łączyć dowód z wnioskiem"],
      readingTitle: "Why evidence needs an explanation",
      reading: [
        "Including a statistic does not automatically make an argument persuasive. Evidence becomes meaningful only when the writer explains its relevance. Without that connection, the reader is left to guess how the figure supports the claim.",
        "The evaluation of evidence also matters. A large survey may appear authoritative, yet its findings can be limited by the wording of its questions. Similarly, a personal story can illustrate an issue vividly but cannot demonstrate how common an experience is.",
        "Strong academic writing combines sources rather than listing them. The comparison of different findings allows the writer to identify patterns, contradictions and gaps. This synthesis is often where the most original thinking appears."
      ],
      grammar: {
        title: "Nominalisation",
        intro: "Nominalizacja zamienia czasownik lub przymiotnik w rzeczownik. Jest typowa dla stylu formalnego, ale nie należy jej nadużywać.",
        patterns: [
          ["Verb → noun", "We evaluated the data → The evaluation of the data"],
          ["Adjective → noun", "The result is relevant → The relevance of the result"],
          ["Use", "Nominalisation can shift focus from the actor to the process."]
        ]
      },
      vocabulary: [
        ["to substantiate", "poprzeć dowodami", "The claim must be substantiated with evidence."],
        ["inference", "wniosek wynikający z przesłanek", "The data does not support that inference."],
        ["relevance", "znaczenie; trafność", "Explain the relevance of each example."],
        ["shortcoming", "niedoskonałość; wada", "The study has several methodological shortcomings."],
        ["coherent", "spójny", "The essay presents a coherent argument."],
        ["to account for", "uwzględniać; wyjaśniać", "The model fails to account for age differences."]
      ],
      exercises: [
        { id: "l6e1", type: "choice", prompt: "Wybierz nominalizację czasownika ‘evaluate’.", options: ["evaluation", "evaluative", "evaluable", "evaluator"], answer: "evaluation", explanation: "Evaluate → evaluation." },
        { id: "l6e2", type: "text", prompt: "Uzupełnij: The ___ of the findings was unclear. (relevant)", answer: ["relevance"], displayAnswer: "relevance", explanation: "Rzeczownik od ‘relevant’ to ‘relevance’." },
        { id: "l6e3", type: "choice", prompt: "To substantiate a claim means to:", options: ["poprzeć je dowodami", "powtórzyć je", "skrócić je", "odrzucić je"], answer: "poprzeć je dowodami", explanation: "Substantiate = provide evidence supporting something." },
        { id: "l6e4", type: "choice", prompt: "This explanation does not ___ for regional differences.", options: ["account", "consider of", "explain on", "substantiate to"], answer: "account", explanation: "Stałe połączenie: account for something." },
        { id: "l6e5", type: "text", prompt: "Przetłumacz jednym słowem: spójny", answer: ["coherent", "consistent", "cohesive"], displayAnswer: "coherent", explanation: "A coherent argument = spójny, logiczny argument." }
      ]
    },
    {
      id: "l7",
      unit: 7,
      level: "C1",
      category: "Negocjacje",
      title: "Find common ground",
      subtitle: "Negocjuj rozwiązania i reaguj dyplomatycznie",
      minutes: 28,
      accent: "orange",
      objectives: ["stosować mixed conditionals", "formułować ustępstwa", "reagować na zastrzeżenia"],
      readingTitle: "Negotiation is not a battle",
      reading: [
        "People sometimes enter a negotiation determined to win every point. If they were less focused on victory, they might notice opportunities that benefit both sides. The most durable agreements usually address interests rather than positions.",
        "A position is what someone says they want; an interest is the reason behind it. A colleague may insist on working from home on Fridays, for example, because they need uninterrupted time. Had the manager asked about the underlying need earlier, the conflict might not be so difficult now.",
        "Good negotiators also make conditional proposals: ‘Supposing we moved the deadline, would you be able to include the extra analysis?’ This invites cooperation without making an immediate concession."
      ],
      grammar: {
        title: "Mixed conditionals",
        intro: "Mixed conditionals łączą przeszłą przyczynę z obecnym skutkiem albo obecny stan z przeszłym skutkiem.",
        patterns: [
          ["Past → present", "If we had asked earlier, the conflict would be easier now."],
          ["Present → past", "If she were more flexible, she would have accepted yesterday."],
          ["Negotiating", "Supposing we changed the scope, could you lower the price?"]
        ]
      },
      vocabulary: [
        ["common ground", "wspólna płaszczyzna", "We finally found some common ground."],
        ["concession", "ustępstwo", "Both sides will need to make concessions."],
        ["to address", "zająć się; uwzględnić", "The proposal addresses our main concern."],
        ["underlying", "leżący u podstaw", "We need to identify the underlying problem."],
        ["deadlock", "impas", "The talks ended in deadlock."],
        ["mutually beneficial", "korzystny dla obu stron", "They reached a mutually beneficial agreement."]
      ],
      exercises: [
        { id: "l7e1", type: "choice", prompt: "If we had prepared better, we ___ in a stronger position now.", options: ["would be", "would have been", "will be", "were"], answer: "would be", explanation: "Przeszła przyczyna, obecny skutek: mixed conditional." },
        { id: "l7e2", type: "text", prompt: "Uzupełnij: If she were less stubborn, she ___ have agreed yesterday.", answer: ["would", "might", "could"], displayAnswer: "would / might / could", explanation: "Obecna cecha wpływa na alternatywny skutek w przeszłości." },
        { id: "l7e3", type: "choice", prompt: "‘Find common ground’ oznacza:", options: ["znaleźć wspólną płaszczyznę", "przerwać rozmowy", "odrzucić kompromis", "zmienić temat"], answer: "znaleźć wspólną płaszczyznę", explanation: "Common ground to wspólne interesy lub poglądy." },
        { id: "l7e4", type: "choice", prompt: "Supposing we ___ the deadline, could you add the analysis?", options: ["extended", "will extend", "had extend", "would extending"], answer: "extended", explanation: "Po ‘supposing’ w hipotetycznej propozycji używamy Past Simple." },
        { id: "l7e5", type: "text", prompt: "Przetłumacz jednym słowem: impas", answer: ["deadlock", "a deadlock"], displayAnswer: "deadlock", explanation: "Reach a deadlock = znaleźć się w impasie." }
      ]
    },
    {
      id: "l8",
      unit: 8,
      level: "C1",
      category: "Społeczeństwo",
      title: "Ideas that shape society",
      subtitle: "Łącz złożone argumenty w płynną całość",
      minutes: 30,
      accent: "teal",
      objectives: ["stosować zaawansowane łączniki", "oceniać skutki społeczne", "podsumowywać złożone stanowiska"],
      readingTitle: "Convenience has a hidden cost",
      reading: [
        "Digital services have made daily life remarkably convenient. Nevertheless, convenience is rarely free of consequences. Recommendation systems save us time; at the same time, they influence which products, stories and ideas receive our attention.",
        "Some critics argue that personalisation narrows our perspective. That said, people have always selected media that matched their interests. The difference lies in scale: automated systems can adapt to thousands of tiny signals that users themselves may not notice.",
        "Whether regulation is the right response remains contested. On the one hand, transparency could help users make informed choices. On the other hand, rigid rules might prevent useful innovation. What is clear is that convenience should not remove meaningful choice."
      ],
      grammar: {
        title: "Advanced discourse markers",
        intro: "Łączniki pokazują relację między myślami: kontrast, ustępstwo, konsekwencję albo doprecyzowanie.",
        patterns: [
          ["Contrast", "Nevertheless… · Even so… · Conversely…"],
          ["Concession", "That said… · Admittedly… · Be that as it may…"],
          ["Result/focus", "Consequently… · Crucially… · By the same token…"]
        ]
      },
      vocabulary: [
        ["to shape", "kształtować", "Technology shapes how we communicate."],
        ["far-reaching", "dalekosiężny", "The decision may have far-reaching consequences."],
        ["to outweigh", "przeważać nad", "Do the benefits outweigh the risks?"],
        ["accountability", "odpowiedzialność za działania", "The reform should increase accountability."],
        ["contentious", "budzący spory", "Data privacy remains a contentious issue."],
        ["informed", "świadomy; oparty na wiedzy", "Users should be able to make informed choices."]
      ],
      exercises: [
        { id: "l8e1", type: "choice", prompt: "The service is convenient. ___, it collects a great deal of data.", options: ["Nevertheless", "Consequently only", "For instance of", "Similarly not"], answer: "Nevertheless", explanation: "‘Nevertheless’ wprowadza kontrast." },
        { id: "l8e2", type: "text", prompt: "Uzupełnij: The benefits may ___ the risks.", answer: ["outweigh"], displayAnswer: "outweigh", explanation: "Outweigh = mieć większe znaczenie lub wartość niż coś innego." },
        { id: "l8e3", type: "choice", prompt: "Który łącznik sygnalizuje ustępstwo?", options: ["That said", "Consequently", "For example", "In addition"], answer: "That said", explanation: "‘That said’ przyznaje rację poprzedniej myśli, po czym ją ogranicza." },
        { id: "l8e4", type: "choice", prompt: "A ‘contentious issue’ to kwestia:", options: ["budząca spory", "nieistotna", "łatwa do rozwiązania", "dobrze udokumentowana"], answer: "budząca spory", explanation: "Contentious = likely to cause disagreement." },
        { id: "l8e5", type: "text", prompt: "Przetłumacz: dalekosiężne konsekwencje", answer: ["far-reaching consequences", "far reaching consequences"], displayAnswer: "far-reaching consequences", explanation: "Far-reaching opisuje skutki o szerokim i długotrwałym wpływie." }
      ]
    }
  ],
  tests: [
    {
      id: "t1",
      title: "Test etapowy B2 → B2+",
      subtitle: "Powtórka lekcji 1–4",
      units: "1–4",
      minutes: 12,
      questions: [
        { id: "t1q1", prompt: "The evidence ___ to suggest a gradual improvement.", options: ["appears", "proves always", "is tend", "may indicates"], answer: "appears" },
        { id: "t1q2", prompt: "If the company ___ the schedule, staff might be less tired.", options: ["changed", "will change", "would change", "had changing"], answer: "changed" },
        { id: "t1q3", prompt: "Claims ___ by independent data are more credible.", options: ["supported", "supporting by", "which support", "have support"], answer: "supported" },
        { id: "t1q4", prompt: "___ consumers need is clear information.", options: ["What", "It", "That", "Which"], answer: "What" },
        { id: "t1q5", prompt: "Which word means ‘wiarygodny’?", options: ["credible", "lasting", "viable", "nuanced"], answer: "credible" },
        { id: "t1q6", prompt: "We need to ___ the approval process.", options: ["streamline", "omit", "undermine", "retain of"], answer: "streamline" },
        { id: "t1q7", prompt: "A compromise between two competing benefits is a ___.", options: ["trade-off", "burnout", "bias", "workload"], answer: "trade-off" },
        { id: "t1q8", prompt: "If they had prepared, they ___ have avoided the delay.", options: ["could", "will", "are", "did"], answer: "could" }
      ]
    },
    {
      id: "t2",
      title: "Test końcowy C1",
      subtitle: "Powtórka lekcji 5–8",
      units: "5–8",
      minutes: 14,
      questions: [
        { id: "t2q1", prompt: "Rarely ___ we encountered such resistance.", options: ["have", "we have", "did have", "we did"], answer: "have" },
        { id: "t2q2", prompt: "Had I known, I ___ have acted differently.", options: ["would", "will", "am", "had"], answer: "would" },
        { id: "t2q3", prompt: "The noun form of ‘relevant’ is ___.", options: ["relevance", "relativity", "relevancy to", "relevantness"], answer: "relevance" },
        { id: "t2q4", prompt: "If we had listened earlier, the situation ___ easier now.", options: ["would be", "would have been", "will be", "were"], answer: "would be" },
        { id: "t2q5", prompt: "To provide evidence for a claim is to ___ it.", options: ["substantiate", "overlook", "unfold", "phase out"], answer: "substantiate" },
        { id: "t2q6", prompt: "‘That said’ most often introduces ___.", options: ["a concession", "a cause", "an example only", "a timeline"], answer: "a concession" },
        { id: "t2q7", prompt: "The talks stopped because both sides reached a ___.", options: ["deadlock", "setback on", "common benefit", "shortcoming of"], answer: "deadlock" },
        { id: "t2q8", prompt: "Do the advantages ___ the potential harm?", options: ["outweigh", "account", "shape to", "address for"], answer: "outweigh" }
      ]
    }
  ],
  writingPrompts: [
    {
      id: "w1",
      label: "Essay opiniujący",
      task: "Some people believe that a four-day working week should become the standard. Write an essay discussing both the potential benefits and drawbacks, and give your own opinion. Write 220–260 words.",
      checklist: ["jasne stanowisko", "argumenty po obu stronach", "łączniki C1", "220–260 słów"]
    },
    {
      id: "w2",
      label: "Raport",
      task: "Your local community centre wants to attract more adult learners. Write a report evaluating its current language courses and recommending two practical improvements. Write 220–260 words.",
      checklist: ["nagłówki", "formalny styl", "ocena obecnej sytuacji", "dwie konkretne rekomendacje"]
    },
    {
      id: "w3",
      label: "E-mail formalny",
      task: "You recently attended an online training course that did not match its description. Write an email to the organiser explaining the problems and suggesting a fair solution. Write 180–220 words.",
      checklist: ["uprzejmy ton", "precyzyjny opis problemów", "oczekiwane rozwiązanie", "właściwe otwarcie i zakończenie"]
    }
  ]
};
