/* Livräddaren – data. Varje runda är en kedja av åtgärder som ska komma i rätt ordning. */
window.LIV = {
  RATT: "Rätt!",
  FEL1: "Inte riktigt. Tänk på vad som måste göras allra först.",
  FEL2: "Titta på kortet som pulserar – det är nästa steg.",
  NIVA_KLAR: "Nivån är klar!",
  ALLA_KLARA: "Alla tre nivåerna är klara!",
  SLUT_RAD: "Du har lagt femton hjälpkedjor i rätt ordning.",

  NIVAER: [
    { namn: "Vid olyckan", intro: "Nivå ett. Vid olyckan. Lägg åtgärderna i rätt ordning." },
    { namn: "Hjärtstopp och HLR", intro: "Nivå två. Hjärtstopp och hjärt- och lungräddning." },
    { namn: "Vid vattnet", intro: "Nivå tre. Vid vattnet, på isen och i båten." }
  ],

  UPPGIFTER: [
    /* ---------- nivå 1: vid olyckan ---------- */
    { niva: 0, fraga: "En cyklist har fallit och blöder från armen", amne: "Blödning",
      steg: ["Kontrollera att platsen är säker för dig och den skadade",
             "Ta på handskar eller använd en ren plastpåse",
             "Tryck direkt på såret med en ren duk",
             "Lägg på ett tryckförband och håll kvar"],
      forklaring: "Ett tryck direkt på såret stoppar blödningen snabbast. Handskar skyddar både dig och den skadade." },

    { niva: 0, fraga: "Någon har bränt sig på en kastrull", amne: "Brännskada",
      steg: ["Stäng av plattan och flytta kastrullen",
             "Kyl brännskadan med svalt rinnande vatten i minst 20 minuter",
             "Täck med ett rent, löst förband",
             "Sök vård om skadan är stor eller sitter i ansiktet"],
      forklaring: "Kylning i 20 minuter stoppar skadan från att bli djupare. Ta av ringar och klocka medan du kyler, innan huden svullnar. Is, smör och salva ska inte läggas på en färsk brännskada." },

    { niva: 0, fraga: "Någon har fått något i ögat", amne: "Ögat",
      steg: ["Be personen att inte gnugga ögat",
             "Skölj ögat med rent vatten från näsan och utåt",
             "Fråga om det fortfarande skaver i ögat",
             "Sök vård om något sitter kvar eller om det fortfarande gör ont"],
      forklaring: "Gnuggning kan skrapa hornhinnan. Sköljningen ska gå från näsan och utåt, så att skräpet inte rinner över till det andra ögat. Sitter något fast i ögat ska du inte försöka ta bort det själv." },

    { niva: 0, fraga: "Någon har svimmat men andas", amne: "Svimning",
      steg: ["Lägg personen på rygg",
             "Lyft benen en aning så att blodet når hjärnan",
             "Titta om personen vaknar och andas normalt",
             "Ring 112 om hen inte vaknar inom någon minut"],
      forklaring: "Vid svimning räcker det ofta att blodet kommer tillbaka till hjärnan. Lossa gärna kläder som sitter åt runt halsen. Vaknar personen inte, eller andas onormalt, är det 112 som gäller." },

    { niva: 0, fraga: "Ett barn har fått i sig något okänt", amne: "Förgiftning",
      steg: ["Ta bort det som finns kvar i barnets mun",
             "Ta reda på vad och hur mycket barnet har fått i sig",
             "Ring 112 eller Giftinformationscentralen",
             "Följ råden du får – framkalla inte kräkning"],
      forklaring: "Den som svarar behöver veta vad barnet fått i sig och hur mycket, så ha förpackningen framme. Kräkning kan skada mer än det hjälper, särskilt om ämnet fräter. Blir barnet sjukt eller svårt att väcka, ring 112 direkt." },

    /* ---------- nivå 2: hjärtstopp och HLR ---------- */
    { niva: 1, fraga: "En vuxen har segnat ihop på golvet", amne: "Hjärtstopp",
      steg: ["Kontrollera att platsen är säker",
             "Ropa och skaka försiktigt – svarar personen?",
             "Ring 112 på högtalare och kontrollera andningen",
             "Börja med HLR om personen inte andas normalt"],
      forklaring: "Att larma tidigt och få en hjärtstartare på plats ger den bästa chansen, så be någon hämta den. Med telefonen på högtalare kan den som svarar på 112 hjälpa dig att kontrollera andningen och komma igång med HLR." },

    { niva: 1, fraga: "Personen andas inte normalt – nu börjar HLR", amne: "HLR",
      steg: ["Lägg personen på rygg på ett hårt underlag",
             "Sätt händerna mitt på bröstbenet med raka armar",
             "Tryck 30 gånger, fem till sex centimeter djupt, 100–120 gånger i minuten",
             "Ge två inblåsningar",
             "Fortsätt med 30 tryck och 2 inblåsningar tills hjälp kommer"],
      forklaring: "Trycken håller blodet i rörelse och inblåsningarna ger syre. Tempot 100–120 tryck i minuten är ungefär två tryck i sekunden." },

    { niva: 1, fraga: "Hjärtstartaren är på plats", amne: "Hjärtstartare",
      steg: ["Starta hjärtstartaren och följ röstinstruktionerna",
             "Sätt plattorna på bar hud enligt bilderna på paketet",
             "Låt ingen röra personen medan apparaten analyserar",
             "Ge stöt om apparaten säger det – och fortsätt HLR direkt"],
      forklaring: "Hjärtstartaren analyserar själv och ger bara stöt vid ett stötbart hjärtstopp. Därför behöver du aldrig vara rädd för att använda den." },

    { niva: 1, fraga: "Ett barn har slutat andas", amne: "Barn-HLR",
      steg: ["Ring 112 och sätt på högtalaren",
             "Ge fem inblåsningar",
             "Växla mellan tryck på bröstet och två inblåsningar",
             "Fortsätt tills hjälp kommer eller barnet andas normalt"],
      forklaring: "Barn får oftare hjärtstopp av syrebrist, därför börjar man med inblåsningar. Trycken görs med en eller två händer beroende på barnets storlek, och den som svarar på 112 kan leda dig." },

    { niva: 1, fraga: "Personen är medvetslös men andas normalt – någon har redan ringt 112", amne: "Sidoläge",
      steg: ["Kontrollera att personen andas normalt",
             "Lägg personen i stabilt sidoläge",
             "Böj huvudet bakåt så att luftvägen hålls fri",
             "Stanna kvar och kontrollera andningen tills ambulansen kommer"],
      forklaring: "I sidoläget rinner maginnehåll ut i stället för ner i luftvägarna. Personen ska aldrig lämnas ensam, och slutar hen andas normalt börjar du med HLR." },

    /* ---------- nivå 3: vid vattnet ---------- */
    { niva: 2, fraga: "Någon har gått genom isen", amne: "Isvaka",
      steg: ["Ring 112 och ropa att personen ska hålla sig kvar vid iskanten",
             "Leta upp en pinne, lina eller stege att räcka fram",
             "Kravla fram liggande och räck fram den – res dig inte upp",
             "Dra upp personen liggande och håll hen varm"],
      forklaring: "En person som gått genom isen orkar bara några minuter. Den som hjälper ska sprida ut sin vikt och aldrig resa sig på isen." },

    { niva: 2, fraga: "Någon kämpar i vattnet vid bryggan", amne: "Drunkningstillbud",
      steg: ["Ropa på hjälp och be någon ringa 112",
             "Kasta livboj eller lina – hoppa inte i själv",
             "Dra personen in mot land",
             "Håll personen varm tills ambulansen kommer"],
      forklaring: "En person som drunknar kan få panik och dra ner den som försöker rädda. Räck, kasta eller ro ut – men hoppa inte i själv." },

    { niva: 2, fraga: "Du ska bada med ett mindre syskon", amne: "Badvett",
      steg: ["Be en vuxen att följa med och titta på hela tiden",
             "Ta på syskonet flytväst innan ni går i vattnet",
             "Håll syskonet inom räckhåll i vattnet",
             "Gå upp och värm er när ni börjar frysa"],
      forklaring: "De flesta drunkningstillbud sker tyst och nära land, ofta med ett litet barn som tappat fotfästet. Därför ska en vuxen titta hela tiden och den som är minst vara inom räckhåll." },

    { niva: 2, fraga: "Ni ska ut med båt", amne: "Båt",
      steg: ["Berätta hemma var ni ska och när ni är tillbaka",
             "Ta på flytvästen innan båten lämnar bryggan",
             "Sitt ner medan båten rör sig",
             "Ta av flytvästen först när ni är i land igen"],
      forklaring: "Flytvästen ska vara på, inte ligga i båten. Att någon hemma vet var ni är gör att räddningen kan börja direkt om något händer." },

    { niva: 2, fraga: "Någon har räddats upp ur vattnet", amne: "Efter drunkning",
      steg: ["Ring 112, även om personen verkar pigg",
             "Byt blöta kläder mot torra och svep in personen i en filt",
             "Låt personen vila och håll koll på andningen tills ambulansen kommer",
             "Följ med till sjukhuset för kontroll"],
      forklaring: "Vatten i lungorna kan ge andningsproblem flera timmar senare. Därför ska alla som varit under vatten undersökas, även den som mår bra." }
  ]
};
