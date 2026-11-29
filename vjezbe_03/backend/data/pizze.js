let pizze = [
  {
    id: 1,
    naziv: "Margherita",
    opis: "Jednostavna kombinacija rajčice i sira za ljubitelje klasične pizze.",
    sastojci: ["rajčica", "sir"],
    cijene: { mala: 7.3, srednja: 9.2, jumbo: 16.2 },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 2,
    naziv: "Napolitana",
    opis: "Rajčica i sir uz slane inćune i kapare za izražen mediteranski okus.",
    sastojci: ["rajčica", "sir", "slani inćuni", "kapari"],
    cijene: { mala: 8.2, srednja: 10.7, jumbo: 19.1 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 3,
    naziv: "Funghi",
    opis: "Klasična pizza s rajčicom, sirom i gljivama blagog, zemljastog okusa.",
    sastojci: ["rajčica", "sir", "gljive"],
    cijene: { mala: 7.7, srednja: 9.7, jumbo: 17.7 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 4,
    naziv: "Šunka",
    opis: "Poznata kombinacija šunke, sira i rajčice za jednostavan i ukusan izbor.",
    sastojci: ["rajčica", "sir", "šunka"],
    cijene: { mala: 7.7, srednja: 9.7, jumbo: 17.7 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 5,
    naziv: "Poli",
    opis: "Pizza s purećom ili pilećom šunkom na podlozi od rajčice i sira.",
    sastojci: ["rajčica", "sir", "pureća/pileća šunka"],
    cijene: { mala: 7.7, srednja: 9.7, jumbo: 17.7 },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 6,
    naziv: "Capricciosa",
    opis: "Šunka i gljive spajaju se s rajčicom i sirom u omiljenu klasičnu kombinaciju.",
    sastojci: ["rajčica", "sir", "gljive", "šunka"],
    cijene: { mala: 7.9, srednja: 9.9, jumbo: 18 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 7,
    naziv: "Salami",
    opis: "Salamin daje puniji mesni okus klasičnoj podlozi od rajčice i sira.",
    sastojci: ["rajčica", "sir", "salamin"],
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 19.2 },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 8,
    naziv: "Vegetarijana",
    opis: "Šarena kombinacija raznog povrća i gljiva uz rajčicu i sir.",
    sastojci: ["rajčica", "sir", "gljive", "povrće razno"],
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 19.2 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 9,
    naziv: "Quattro Formaggi",
    opis: "Četiri vrste sira na podlozi od rajčice za bogat i kremast okus.",
    sastojci: ["rajčica", "četiri vrste sira"],
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 19.2 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 10,
    naziv: "Sette Formaggi",
    opis: "Bogata kombinacija sedam sireva uz rajčicu, namijenjena ljubiteljima sirnih pizza.",
    sastojci: ["rajčica", "sedam sireva"],
    cijene: { mala: 9.2, srednja: 12.7, jumbo: 21.7 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 11,
    naziv: "Quattro Stagioni-Mix",
    opis: "Raznolika kombinacija šunke, gljiva, tunjevine i artičoka uz rajčicu i sir.",
    sastojci: ["rajčica", "sir", "gljive", "šunka", "tunjevina", "artičoki"],
    cijene: { mala: 9.2, srednja: 12.7, jumbo: 21.7 },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 12,
    naziv: "Al Tonno",
    opis: "Tunjevina u jednostavnoj kombinaciji s rajčicom i sirom.",
    sastojci: ["rajčica", "sir", "tunjevina"],
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 21.9 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 13,
    naziv: "Frutti di Mare",
    opis: "Plodovi mora i slani inćuni donose morske okuse na podlozi od rajčice i sira.",
    sastojci: ["rajčica", "sir", "plodovi mora", "slani inćuni"],
    cijene: { mala: 9.9, srednja: 13.7, jumbo: 23.8 },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 14,
    naziv: "Fantasia",
    opis: "Bogata pizza sa šunkom, pancetom, gljivama i paprikom, zaokružena vrhnjem.",
    sastojci: ["rajčica", "sir", "gljive", "šunka", "paprika", "panceta", "vrhnje"],
    cijene: { mala: 9.4, srednja: 12.7, jumbo: 22.2 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 15,
    naziv: "Mozzarella i rukola",
    opis: "Mozzarella, rukola i cherry rajčica daju kremastu, paprenu i osvježavajuću kombinaciju.",
    sastojci: ["rajčica", "sir", "mozzarella", "rukola", "cherry rajčica"],
    cijene: { mala: 9.9, srednja: 13.7, jumbo: 23.8 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 16,
    naziv: "Istriana",
    opis: "Ombolo, kobasice i masline donose istarski karakter uz rajčicu i sir.",
    sastojci: ["rajčica", "sir", "ombolo", "kobasice", "masline"],
    cijene: { mala: 10.4, srednja: 13.7, jumbo: 23.7 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 17,
    naziv: "Pršut",
    opis: "Slani pršut uz blagu skutu i mozzarellu na podlozi od rajčice.",
    sastojci: ["rajčica", "mozzarella", "skuta", "pršut"],
    cijene: { mala: 10.4, srednja: 13.7, jumbo: 23.7 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 18,
    naziv: "Contadina",
    opis: "Rustikalna kombinacija pancete, gljiva, luka i češnjaka uz rajčicu i sir.",
    sastojci: ["rajčica", "sir", "gljive", "panceta", "luk", "češnjak"],
    cijene: { mala: 9.4, srednja: 12.7, jumbo: 22.2 },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 19,
    naziv: "Pepperone",
    opis: "Pikantna pizza s kulenom i ljutim feferonima za ljubitelje snažnijih okusa.",
    sastojci: ["rajčica", "sir", "feferoni ljuti", "kulen"],
    cijene: { mala: 9.5, srednja: 12.8, jumbo: 22.2 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 20,
    naziv: "Slavonska",
    opis: "Izdašna kombinacija kulena i pancete s paprikom i ljutim feferonima.",
    sastojci: ["rajčica", "sir", "kulen", "panceta", "feferoni ljuti", "paprika"],
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 21,
    naziv: "Kebab pizza",
    opis: "Junetina, zelena salata, luk i cherry rajčica uz osvježavajući jogurt dressing.",
    sastojci: ["rajčica", "sir", "junetina", "zelena salata", "jogurt dressing", "luk", "cherry rajčica"],
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 22,
    naziv: "Kukuriku",
    opis: "Piletina s cherry rajčicom, krastavcima i jogurt dressingom na podlozi od rajčice i sira.",
    sastojci: ["rajčica", "sir", "piletina", "cherry rajčica", "krastavci", "jogurt dressing"],
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 23,
    naziv: "Caprese",
    opis: "Jednostavna mediteranska kombinacija mozzarelle, cherry rajčice i mirisnog bosiljka.",
    sastojci: ["rajčica", "mozzarella", "cherry rajčica", "bosiljak"],
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 24,
    naziv: "Hawai",
    opis: "Slatko-slana kombinacija ananasa i šunke uz rajčicu i sir.",
    sastojci: ["rajčica", "sir", "šunka", "ananas"],
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 25,
    naziv: "Tivoli",
    opis: "Bogata kućna kombinacija ombola, kobasica, gljiva, kukuruza i češnjaka.",
    sastojci: ["rajčica", "sir", "gljive", "ombolo", "češnjak", "kukuruz", "kobasice"],
    cijene: { mala: 11.5, srednja: 11.5, jumbo: 24.7 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 26,
    naziv: "Bufalina",
    opis: "Mozzarella di bufala uz rajčicu i bosiljak za jednostavan, kremast zalogaj.",
    sastojci: ["rajčica", "mozzarella di bufala", "bosiljak"],
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 23.7 },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 27,
    naziv: "Mexicana",
    opis: "Pikantna kombinacija mljevene junetine, graha, kukuruza, paprike i chilija.",
    sastojci: ["rajčica", "sir", "mljeveno juneće meso", "luk", "kukuruz", "paprika", "grah", "chili"],
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 23.7 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 28,
    naziv: "Bijela a la Chef",
    opis: "Bijela pizza s vrhnjem, piletinom, porilukom, mozzarellom di bufala i sirom grana padano.",
    sastojci: ["vrhnje", "mozzarella di bufala", "piletina", "poriluk", "grana padano"],
    cijene: { mala: 10.9, srednja: 14.2, jumbo: 23.7 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 29,
    naziv: "Losos pizza",
    opis: "Losos i kapari uz skutu, mozzarellu di bufala i luk na podlozi od rajčice.",
    sastojci: ["rajčica", "skuta", "mozzarella di bufala", "luk", "losos", "kapari"],
    cijene: { mala: 11.5, srednja: 14.7, jumbo: 25.7 },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 30,
    naziv: "Pizzburger",
    opis: "Spoj pizze i burger okusa s 240 g mljevene junetine, zelenom salatom i cherry rajčicom.",
    sastojci: ["rajčica", "sir", "mljeveno juneće meso 240 g", "zelena salata", "cherry rajčica"],
    cijene: { mala: null, srednja: 15.9, jumbo: null },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 31,
    naziv: "Chicken Burger Pizza",
    opis: "Piletina, zelena salata i cherry rajčica u kombinaciji nadahnutoj pilećim burgerom.",
    sastojci: ["rajčica", "sir", "piletina", "cherry rajčica", "zelena salata"],
    cijene: { mala: null, srednja: 15.9, jumbo: null },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  },
  {
    id: 32,
    naziv: "Pistacchio Mortadella",
    opis: "Mortadella i pistacije uz pesto genovese, dvije mozzarelle, masline i bosiljak.",
    sastojci: ["pesto genovese", "mozzarella", "mozzarella di bufala", "mortadella", "pistacchio", "masline", "bosiljak"],
    cijene: { mala: 11.5, srednja: 14.7, jumbo: 24.7 },
    image_url: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop"
  },
  {
    id: 33,
    naziv: "Pizza Burrata",
    opis: "Kremasta burrata i mozzarella uz pršut, rukolu, masline i rajčicu.",
    sastojci: ["rajčica", "mozzarella", "burrata", "rukola", "pršut", "masline"],
    cijene: { mala: 12.2, srednja: 15.7, jumbo: null },
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop"
  },
  {
    id: 34,
    naziv: "Nutella",
    opis: "Slatka desertna pizza s Nutellom i lješnjacima.",
    sastojci: ["nutella", "lješnjaci"],
    cijene: { mala: 8.4, srednja: 10.9, jumbo: null },
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop"
  }
];

export default pizze;