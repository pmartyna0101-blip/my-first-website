/* OFERTY: każda oferta to jeden blok { ... }.
   Aby dodać nową, skopiuj blok, zmień treść i nadaj inny "kod".
   region: "wybrzeze" albo "warszawa";  trudna: true dla trudnych nieruchomości
   zdjecia: nazwy plików z folderu "zdjecia" (pierwsze jest główne)
   UWAGA: wszystkie poniższe oferty są PRZYKŁADOWE. */
window.OFERTY_PRZYKLADOWE = true;   // zmień na false, gdy wpiszesz prawdziwe oferty
window.OFERTY = [
  { kod: "KO-01", nazwa: "Dom za wydmą", typ: "Dom", miejsce: "Grzybowo", region: "wybrzeze",
    metraz: "186 m²", cena: "3 450 000 zł", pokoje: "5", rok: "2021",
    opis: "Parterowe skrzydło dzienne z dużą jadalnią i trzy sypialnie na piętrze. Na plażę idzie się ścieżką przez wydmy.",
    zdjecia: ["jadalnia.jpg", "salon-okno.jpg", "wydmy.jpg"] },
  { kod: "KO-02", nazwa: "Apartament Horyzont", typ: "Apartament", miejsce: "Kołobrzeg", region: "wybrzeze",
    metraz: "74 m²", cena: "1 890 000 zł", pokoje: "3", rok: "2023",
    opis: "Jasny apartament z sypialnią od wschodu. Wykończony w lnie, drewnie i bieli, gotowy do zamieszkania.",
    zdjecia: ["sypialnia.jpg", "fotel.jpg", "brzeg.jpg"] },
  { kod: "KO-03", nazwa: "Działka przy kładce", typ: "Działka", miejsce: "Dźwirzyno", region: "wybrzeze",
    metraz: "1 240 m²", cena: "1 150 000 zł", pokoje: "", rok: "",
    opis: "Działka budowlana na skraju zabudowy, z drewnianą kładką prowadzącą na plażę.",
    zdjecia: ["kladka.jpg", "wydmy.jpg", "piasek.jpg"] },
  { kod: "KO-04", nazwa: "Dom w starych drzewach", typ: "Dom", miejsce: "Ustronie Morskie", region: "wybrzeze",
    metraz: "132 m²", cena: "2 280 000 zł", pokoje: "4", rok: "1978",
    opis: "Przeszklony dom na palach, z tarasem biegnącym wokół całej bryły. Wymaga odświeżenia instalacji.",
    zdjecia: ["las.jpg", "fotel.jpg", "detal.jpg"] },
  { kod: "WA-01", nazwa: "Loft z betonowym sufitem", typ: "Loft", miejsce: "Warszawa, Wola", region: "warszawa",
    metraz: "96 m²", cena: "2 390 000 zł", pokoje: "3", rok: "2016",
    opis: "Otwarta strefa dzienna, surowy beton i ciemna podłoga. Okna wychodzą na zachód.",
    zdjecia: ["loft.jpg", "salon-okno.jpg", "detal.jpg"] },
  { kod: "WA-02", nazwa: "Inwestycja Pion", typ: "Inwestycja deweloperska", miejsce: "Warszawa, Mokotów", region: "warszawa",
    metraz: "38–112 m²", cena: "od 890 000 zł", pokoje: "2–5", rok: "2028",
    opis: "Kameralny budynek mieszkalny. Prowadzimy sprzedaż i cały marketing inwestycji, od nazwy po przekazanie kluczy.",
    zdjecia: ["fasada.jpg", "architektura.jpg", "salon-okno.jpg"] },
  { kod: "WA-03", nazwa: "Narożnik na Żoliborzu", typ: "Apartament", miejsce: "Warszawa, Żoliborz", region: "warszawa",
    metraz: "118 m²", cena: "3 120 000 zł", pokoje: "4", rok: "2019",
    opis: "Narożne mieszkanie na ostatnim piętrze, z oknami na trzy strony świata.",
    zdjecia: ["naroznik.jpg", "jadalnia.jpg", "sypialnia.jpg"] },
  { kod: "WA-04", nazwa: "Udział w kamienicy", typ: "Kamienica", miejsce: "Warszawa, Praga-Północ", region: "warszawa", trudna: true,
    metraz: "410 m²", cena: "1 640 000 zł", pokoje: "", rok: "1911",
    opis: "Połowa udziałów w kamienicy z nieuregulowanym spadkiem po jednym ze współwłaścicieli. Stan prawny i możliwe scenariusze omawiamy przed prezentacją.",
    zdjecia: ["kamienica.jpg", "architektura.jpg"] }
];
