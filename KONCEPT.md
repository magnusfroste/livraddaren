# Livräddaren – koncept och testplan

**Mål (en sak):** att kunna lägga åtgärderna i rätt ordning när någon skadats – säkerhet först, sedan larm, sedan åtgärd.
**Målgrupp:** idrott och hälsa åk 7–9 (13–15 år). Texten är skriven för att läsas av eleven själv.
**Kärnmekanik:** en tom kedja och 4–5 blandade stegkort. Tryck på nästa steg; rätt kort flyttar in, ett fel kort ger en ledtråd och efter två fel pulserar rätt kort. Stjärna bara om kedjan läggs utan felgissning.
**Session:** 15 kedjor i tre nivåer (Vid olyckan, Hjärtstopp och HLR, Vid vattnet), ca 5–8 minuter per nivå.
**Belöning barnet kan berätta om:** "Jag kan 30 tryck och 2 inblåsningar" och "ropa, kasta, ro – hoppa inte i".
**Vad eleven lär:** tryck mot blödning, kylning 20 min, ögonsköljning, svimning, förgiftning; HLR 30:2 med 100–120 tryck/min och 5–6 cm djup, hjärtstartarens fyra steg, barn-HLR som börjar med fem inblåsningar, stabilt sidoläge; isvaka, livboj, badvett, flytväst och kontroll efter drunkning.

**Lgr22, idrott och hälsa åk 7–9**
- IDH.7-9.3.8 – "Första hjälpen och hjärt- och lungräddning samt hur larmning sker vid olycksfall."
- IDH.7-9.2.5 – "Badvett och säkerhet vid vatten vintertid."

**Varför iPad:** allt är touch, korten är 52 px eller högre, ingen text behöver skrivas, ingen klocka och inget som tar slut.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: alla 15 kedjor går att spela igenom med touch/klick, inget kort utanför skärmen.
2. Allt ryms: `scrollHeight - innerHeight == 0` och `scrollWidth - innerWidth == 0` vid 1024×768, 768×1024, 390×844, 1440×900, mätt i spelvyn.
3. Träffytor: minsta knapp ≥ 44 px.
4. Återkoppling: rätt/fel besked, förklaring skriven och uppläst, "Nästa" i egen rad.
5. Ingen inloggning, ingen reklam, inga länkar ut, ingen talsyntes – bara mp3.
6. Korrekt fakta: HLR-rådets 30:2, 100–120/min, 5–6 cm; 20 min kylning; "ropa, kasta, ro".
7. Slutskärm: "Alla tre nivåerna är klara!" med antal stjärnor av 15.

## Genomfört
- `node verify.cjs`: OK – 15 uppgifter, 3 nivåer, 38 repliker med mp3, 0 speechSynthesis, inga länkar ut. Svarsnyckeln i verify.cjs är skriven för hand och skild från data.js.
- Full session i Chromium: alla 15 kedjor till slutskärmen, 15 av 15 stjärnor, mp3 begärs (2 filer vid start, `performance.getEntriesByType('resource')`).
- 0 px scroll i alla fyra storlekar, minsta knapp 52 px.
- Kortbild: 1200×900, tagen i spelvyn med två steg ifyllda, inget pålagt.

## Version 2 (2026-12-09)
- Varje kedja har nu en ordning som går att försvara (1177, HLR-rådet, Svenska Livräddningssällskapet): steg som kunde byta plats eller var förbud ("Ta inte bort …", "Framkalla inte kräkning") har bytts mot steg som följer på varandra, och förbuden står i förklaringen.
- Dubbeltryck räknas inte två gånger; hyllan göms när kedjan är klar och spelvyn rullar så att Nästa alltid nås.
