/* Tidsstegen – data. Förr, nu och sedan i vardagen, historia åk 1–3.
 * Korten i varje uppgift ligger i rätt ordning: äldst först. */
(function () {
  "use strict";

  var NIVAER = [
    { n: 1, titel: "Förr eller nu", intro: "Nivå ett. Förr eller nu. Tryck först på det som är äldst." },
    { n: 2, titel: "Tre i rad", intro: "Nivå två. Tre saker. Tryck på dem i ordning, den äldsta först." },
    { n: 3, titel: "Ända in i framtiden", intro: "Nivå tre. Förr, nu och kanske i framtiden. Den äldsta först." }
  ];

  var U = [
    /* ---------- Nivå 1: två kort, äldst först ---------- */
    { niva: 1, fraga: "Tvätten. Vilket är äldst?",
      kort: [{ namn: "Balja och tvättbräda", rit: "balja" }, { namn: "Tvättmaskin", rit: "tvattmaskin" }],
      forklaring: "Förr tvättade man kläderna för hand i en balja med tvättbräda. Tvättmaskinen i hemmet kom först på 1900-talet." },

    { niva: 1, fraga: "Vattnet. Vilket är äldst?",
      kort: [{ namn: "Hink vid brunnen", rit: "hink" }, { namn: "Kran inomhus", rit: "kran" }],
      forklaring: "Förr fick man hämta vatten i en hink och bära in det. Vattenledningar med kran inomhus kom till städerna i slutet av 1800-talet." },

    { niva: 1, fraga: "Ljuset. Vilket är äldst?",
      kort: [{ namn: "Ljus", rit: "ljus" }, { namn: "Glödlampa", rit: "glodlampa" }],
      forklaring: "Innan det fanns el lyste man med ljus och oljelampor. Glödlampan kom på 1800-talet, men el i alla hem kom långt senare." },

    { niva: 1, fraga: "Skolan. Vilket är äldst?",
      kort: [{ namn: "Griffeltavla", rit: "griffeltavla" }, { namn: "Surfplatta", rit: "surfplatta" }],
      forklaring: "Förr skrev barnen på en griffeltavla med en griffel och suddade med en trasa. I dag kan man läsa och skriva på en surfplatta." },

    /* ---------- Nivå 2: tre kort ---------- */
    { niva: 2, fraga: "Ljuset i hemmet. Vilken ordning?",
      kort: [{ namn: "Ljus", rit: "ljus" }, { namn: "Glödlampa", rit: "glodlampa" }, { namn: "LED-lampa", rit: "ledlampa" }],
      forklaring: "Först ljus och olja. Sedan glödlampan, som blir varm och använder mycket el. I dag LED-lampan, som ger mycket ljus av lite el." },

    { niva: 2, fraga: "Matlagningen. Vilken ordning?",
      kort: [{ namn: "Öppen eld", rit: "eld" }, { namn: "Vedspis", rit: "vedspis" }, { namn: "Mikrovågsugn", rit: "mikro" }],
      forklaring: "Maten lagades över öppen eld, sedan på en vedspis med järnplattor. Mikrovågsugnen i hemmen kom på 1970-talet." },

    { niva: 2, fraga: "Att skicka ett meddelande. Vilken ordning?",
      kort: [{ namn: "Brev", rit: "brev" }, { namn: "Telefon med sladd", rit: "telefon" }, { namn: "Mobil", rit: "mobil" }],
      forklaring: "Ett brev kunde ta flera dagar. Telefonen gick snabbare men satt fast i en sladd. Mobilen kan du bära med dig vart du vill." },

    { niva: 2, fraga: "Att ta en bild. Vilken ordning?",
      kort: [{ namn: "Kamera med film", rit: "filmkamera" }, { namn: "Digitalkamera", rit: "digikamera" }, { namn: "Mobilkamera", rit: "mobilkamera" }],
      forklaring: "Förr satt bilden på en film som måste framkallas. Digitalkameran visade bilden direkt, och i dag tar de flesta bilden med mobilen." },

    /* ---------- Nivå 3: förr, nu och kanske i framtiden ---------- */
    { niva: 3, fraga: "Att resa. Vilken ordning?",
      kort: [{ namn: "Häst och vagn", rit: "vagn" }, { namn: "Buss", rit: "buss" }, { namn: "Buss som kör själv", rit: "sjalvbus" }],
      forklaring: "Hästen drog vagnen. Bussen går efter tidtabell. Bussar som kör själva har prövats i några städer – ingen vet hur vanliga de blir." },

    { niva: 3, fraga: "Att tvätta. Vilken ordning?",
      kort: [{ namn: "Balja och tvättbräda", rit: "balja" }, { namn: "Tvättmaskin", rit: "tvattmaskin" }, { namn: "Maskin som sköter sig själv", rit: "smarttvatt" }],
      forklaring: "Först för hand i balja. Sedan tvättmaskinen som snurrar och sköljer. Kanske en maskin i framtiden som sorterar och doserar åt oss." },

    { niva: 3, fraga: "Vattnet i huset. Vilken ordning?",
      kort: [{ namn: "Hink vid brunnen", rit: "hink" }, { namn: "Kran inomhus", rit: "kran" }, { namn: "Kran som varnar", rit: "smartkran" }],
      forklaring: "Vatten bars in i hinkar. Sedan kom kranen inomhus. I framtiden kanske kranen själv säger till när vattnet håller på att ta slut." },

    { niva: 3, fraga: "Att handla mat. Vilken ordning?",
      kort: [{ namn: "Gå till affären", rit: "affar" }, { namn: "Handla på nätet", rit: "natbutik" }, { namn: "Leverans med drönare", rit: "dronare" }],
      forklaring: "Man gick till affären och handlade. Sedan kunde man beställa på nätet och få det hemkört. Drönare som levererar varor prövas på några håll i världen." }
  ];

  window.TIDS = {
    NIVAER: NIVAER,
    UPPGIFTER: U,
    RATT: "Rätt!",
    FEL1: "Inte den. Tänk efter: vad fanns först?",
    FEL2: "Titta på det som pulserar. Tryck på det.",
    NIVA_KLAR: "Nivån är klar!",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Nu kan du berätta vad som fanns förr och vad som finns nu."
  };
})();
