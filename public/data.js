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
             "Ta av ringar och klocka innan handen svullnar",
             "Täck med ett rent, löst förband"],
      forklaring: "Kylning i 20 minuter stoppar skadan från att bli djupare. Is, smör och salva ska aldrig läggas på en färsk brännskada." },

    { niva: 0, fraga: "Någon har fått något i ögat", amne: "Ögat",
      steg: ["Låt personen blunda och inte gnugga sig",
             "Skölj ögat med svalt vatten från innerkanten och utåt",
             "Ta inte bort något som sitter fast i ögat",
             "Sök vård om det fortfarande gör ont"],
      forklaring: "Gnuggning kan skrapa hornhinnan. Sköljningen ska gå utåt så att det som sitter i ögat inte hamnar i det andra ögat." },

    { niva: 0, fraga: "Någon har svimmat men andas", amne: "Svimning",
      steg: ["Lägg personen på rygg",
             "Lyft benen en aning så att blodet når hjärnan",
             "Lossa kläder vid halsen",
             "Håll koll på andningen och ring 112 om hen inte vaknar"],
      forklaring: "Vid svimning räcker det ofta att blodet kommer tillbaka till hjärnan. Vaknar personen inte, eller andas onormalt, är det 112 som gäller." },

    { niva: 0, fraga: "Ett barn har fått i sig något okänt", amne: "Förgiftning",
      steg: ["Ring 112 eller Giftinformationscentralen",
             "Ha förpackningen eller flaskan framme",
             "Framkalla inte kräkning",
             "Följ råden du får av dem du pratar med"],
      forklaring: "Kräkning kan skada mer än det hjälper, särskilt om ämnet fräter. Den som svarar behöver veta vad barnet fått i sig och hur mycket." },

    /* ---------- nivå 2: hjärtstopp och HLR ---------- */
    { niva: 1, fraga: "En vuxen har segnat ihop på golvet", amne: "Hjärtstopp",
      steg: ["Kontrollera att platsen är säker",
             "Ropa och skaka försiktigt – svarar personen?",
             "Ring 112 på högtalare och be någon hämta hjärtstartaren",
             "Öppna luftvägen och kontrollera andningen i tio sekunder"],
      forklaring: "Att larma tidigt och få en hjärtstartare på plats ger den bästa chansen. Andningen kontrolleras genom att luta huvudet bakåt, lyfta hakan och se, lyssna och känna." },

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
      steg: ["Ring 112 och sätt på högtalare",
             "Ge fem inblåsningar först",
             "Tryck 15 gånger och blås 2, om och om igen",
             "Fortsätt tills hjälp kommer eller barnet andas"],
      forklaring: "Barn får oftare hjärtstopp av syrebrist, därför börjar man med inblåsningar. Trycken görs med en eller två händer beroende på barnets storlek." },

    { niva: 1, fraga: "Personen är medvetslös men andas normalt", amne: "Sidoläge",
      steg: ["Kontrollera att personen andas normalt",
             "Ring 112",
             "Lägg personen i stabilt sidoläge",
             "Håll luftvägen fri och kontrollera andningen med jämna mellanrum"],
      forklaring: "I sidoläget rinner maginnehåll ut i stället för ner i luftvägarna. Personen ska aldrig lämnas ensam." },

    /* ---------- nivå 3: vid vattnet ---------- */
    { niva: 2, fraga: "Någon har gått genom isen", amne: "Isvaka",
      steg: ["Ropa att personen ska sprida ut armarna och hålla sig kvar vid kanten",
             "Ring 112",
             "Kravla fram med en pinne, lina eller stege – gå aldrig rest",
             "Dra upp personen liggande och håll hen varm"],
      forklaring: "En person som gått genom isen orkar bara några minuter. Den som hjälper ska sprida ut sin vikt och aldrig resa sig på isen." },

    { niva: 2, fraga: "Någon kämpar i vattnet vid bryggan", amne: "Drunkningstillbud",
      steg: ["Ropa lugnande och säg åt personen att flyta på rygg",
             "Ring 112 eller be någon annan ringa",
             "Kasta livboj eller lina – hoppa inte i själv",
             "Dra personen in mot land och håll hen varm"],
      forklaring: "En person som drunknar kan få panik och dra ner den som försöker rädda. Ropa, kasta, ro – inte hoppa i." },

    { niva: 2, fraga: "Du badar med ett mindre syskon", amne: "Badvett",
      steg: ["Bada bara där en vuxen ser dig hela tiden",
             "Håll koll på den som är minst",
             "Ha livboj eller annan flythjälp nära",
             "Gå upp direkt om du fryser eller blir trött"],
      forklaring: "De flesta drunkningstillbud sker tyst och nära land, ofta med ett litet barn som tappat fotfästet. Kylan tar kraft långt före tröttheten." },

    { niva: 2, fraga: "Ni ska ut med båt", amne: "Båt",
      steg: ["Ta på flytväst innan båten lämnar bryggan",
             "Sitt ner när båten rör sig",
             "Berätta var ni ska och när ni är tillbaka",
             "Ring 112 om någon hamnar i vattnet"],
      forklaring: "Flytvästen ska vara på, inte ligga i båten. Att någon vet var ni är gör att räddningen kan börja direkt." },

    { niva: 2, fraga: "Någon har räddats upp ur vattnet", amne: "Efter drunkning",
      steg: ["Ring alltid 112, även om personen verkar pigg",
             "Håll personen varm och låt hen vila",
             "Låt personen hosta upp vattnet själv – tryck inte på magen",
             "Följ med till sjukhus för kontroll"],
      forklaring: "Vatten i lungorna kan ge andningsproblem flera timmar senare. Därför ska alla som varit under vatten undersökas, även den som mår bra." }
  ]
};
