/* BESTON demo — sample listings (demo data, not real properties) */
(function () {
  // Base URL of the site (works on GitHub Pages sub-paths and custom domains)
  const BASE = (document.currentScript && document.currentScript.src || "").replace(/assets\/js\/data\.js.*$/, "");
  const I = (n) => BASE + "assets/img/" + n + ".webp";
  const IMG = {
    living: I("alquiler"), poolvilla: I("compra"), white: I("g-blanca"), wood: I("g-madera"),
    modern: I("g-moderna"), garden: I("g-piscina"), lounge: I("g-sala"), hero: I("hero-villa-1600"),
    night: I("venta"), house1: I("fl-casa1"), house2: I("fl-casa2"),
  };

  const AREAS = {
    "golden-mile":    { name: "Golden Mile, Marbella", lat: 36.5065, lng: -4.9300 },
    "puerto-banus":   { name: "Puerto Banús", lat: 36.4875, lng: -4.9530 },
    "nueva-andalucia":{ name: "Nueva Andalucía", lat: 36.5005, lng: -4.9660 },
    "benahavis":      { name: "Benahavís", lat: 36.5230, lng: -5.0460 },
    "la-zagaleta":    { name: "La Zagaleta", lat: 36.5450, lng: -5.0600 },
    "estepona":       { name: "Estepona", lat: 36.4270, lng: -5.1460 },
    "sierra-blanca":  { name: "Sierra Blanca, Marbella", lat: 36.5180, lng: -4.9050 },
    "marbella-centro":{ name: "Marbella Old Town", lat: 36.5100, lng: -4.8850 },
    "elviria":        { name: "Elviria, Marbella East", lat: 36.4930, lng: -4.7720 },
    "mijas":          { name: "Mijas Costa", lat: 36.4870, lng: -4.7000 },
    "fuengirola":     { name: "Fuengirola", lat: 36.5400, lng: -4.6250 },
    "malaga":         { name: "Málaga City", lat: 36.7200, lng: -4.4200 },
    "sotogrande":     { name: "Sotogrande", lat: 36.2900, lng: -5.2770 },
    "benalmadena":    { name: "Benalmádena", lat: 36.5960, lng: -4.5730 },
  };

  // op: rent (long-term, price = per month) | sale (price = total)
  let L = [
    { id: "BST-1001", op: "sale", type: "villa", area: "nueva-andalucia", price: 3450000, beds: 5, baths: 5, size: 520, plot: 1350,
      f: ["pool", "seaview", "garden", "parking", "ac", "security", "golf", "terrace"], img: [IMG.hero, IMG.lounge, IMG.living, IMG.modern], rating: 9.6, reviews: 18, year: 2023, energy: "A", featured: true,
      t: { en: "Contemporary villa with infinity pool in the Golf Valley", es: "Villa contemporánea con piscina infinita en el Valle del Golf" },
      d: { en: "Brand-new villa designed for indoor-outdoor living: double-height lounge, glass walls opening onto a heated infinity pool, home cinema, gym and a rooftop terrace with panoramic views of La Concha and the Mediterranean. Walking distance to Las Brisas and Aloha golf courses.",
           es: "Villa a estrenar pensada para vivir dentro y fuera: salón a doble altura, paredes de cristal que se abren a una piscina infinita climatizada, cine, gimnasio y solárium con vistas panorámicas a La Concha y al Mediterráneo. A pocos pasos de los campos de golf Las Brisas y Aloha." } },
    { id: "BST-1002", op: "rent", type: "apartment", area: "puerto-banus", price: 3200, beds: 2, baths: 2, size: 115, plot: 0,
      f: ["pool", "seaview", "parking", "ac", "furnished", "security", "terrace", "beach"], img: [IMG.living, IMG.lounge, IMG.white], rating: 9.2, reviews: 41, year: 2019, energy: "B", featured: true,
      t: { en: "Frontline-beach apartment steps from the marina", es: "Apartamento en primera línea de playa junto al puerto" },
      d: { en: "Fully furnished two-bedroom apartment in a gated beachfront complex with tropical gardens, two pools and 24h security. Large terrace facing the sea, garage space and storage room. Available for long-term rental (12 months, renewable).",
           es: "Apartamento de dos dormitorios totalmente amueblado en urbanización cerrada en primera línea de playa, con jardines tropicales, dos piscinas y seguridad 24 h. Gran terraza frente al mar, plaza de garaje y trastero. Disponible para alquiler de larga duración (12 meses, renovable)." } },
    { id: "BST-1003", op: "sale", type: "mansion", area: "la-zagaleta", price: 14500000, beds: 8, baths: 10, size: 1450, plot: 9800,
      f: ["pool", "seaview", "garden", "parking", "ac", "security", "golf", "gym", "terrace"], img: [IMG.modern, IMG.hero, IMG.lounge, IMG.garden], rating: 9.9, reviews: 6, year: 2021, energy: "A", featured: true,
      t: { en: "Estate in La Zagaleta with views to Africa", es: "Mansión en La Zagaleta con vistas a África" },
      d: { en: "A signature estate within Europe's most exclusive gated community. Eight suites, staff quarters, spa with indoor pool, wine cellar, 12-car garage and nearly one hectare of landscaped gardens. Access to two private golf courses, equestrian centre and helipad.",
           es: "Una propiedad única dentro de la urbanización privada más exclusiva de Europa. Ocho suites, zona de servicio, spa con piscina interior, bodega, garaje para 12 coches y casi una hectárea de jardines. Acceso a dos campos de golf privados, club hípico y helipuerto." } },
    { id: "BST-1004", op: "rent", type: "villa", area: "benahavis", price: 9500, beds: 4, baths: 4, size: 380, plot: 1100,
      f: ["pool", "garden", "parking", "ac", "furnished", "pets", "security", "golf", "terrace"], img: [IMG.white, IMG.living, IMG.garden], rating: 9.4, reviews: 12, year: 2020, energy: "B", featured: true,
      t: { en: "Family villa with garden — pets welcome", es: "Villa familiar con jardín — se admiten mascotas" },
      d: { en: "Bright modern villa on a quiet cul-de-sac, ten minutes from international schools. Private pool, flat garden for kids and pets, outdoor kitchen and a self-contained guest apartment. Long-term rental, minimum 12 months.",
           es: "Villa moderna y luminosa en una calle tranquila, a diez minutos de colegios internacionales. Piscina privada, jardín llano para niños y mascotas, cocina exterior y apartamento de invitados independiente. Alquiler de larga duración, mínimo 12 meses." } },
    { id: "BST-1005", op: "sale", type: "penthouse", area: "golden-mile", price: 2150000, beds: 3, baths: 3, size: 210, plot: 0,
      f: ["pool", "seaview", "parking", "ac", "security", "terrace", "gym", "beach"], img: [IMG.lounge, IMG.living, IMG.white], rating: 9.5, reviews: 9, year: 2018, energy: "B", featured: true,
      t: { en: "Duplex penthouse with 180° sea views", es: "Ático dúplex con vistas al mar de 180°" },
      d: { en: "Duplex penthouse with a 150 m² rooftop solarium, private plunge pool and sweeping views from Gibraltar to Marbella. Gated complex with spa, gym and concierge, a short walk to the beach and Puente Romano.",
           es: "Ático dúplex con solárium de 150 m², piscina privada y vistas desde Gibraltar hasta Marbella. Complejo cerrado con spa, gimnasio y conserjería, a un corto paseo de la playa y de Puente Romano." } },
    { id: "BST-1006", op: "rent", type: "apartment", area: "malaga", price: 1650, beds: 1, baths: 1, size: 68, plot: 0,
      f: ["ac", "furnished", "terrace", "parking"], img: [IMG.lounge, IMG.living], rating: 8.9, reviews: 57, year: 2016, energy: "C", featured: false,
      t: { en: "Designer loft in Soho, Málaga", es: "Loft de diseño en el Soho de Málaga" },
      d: { en: "One-bedroom loft with high ceilings and large windows in Málaga's art district, five minutes' walk to the port and the old town. Ideal for professionals and digital nomads. Fibre internet included.",
           es: "Loft de un dormitorio con techos altos y grandes ventanales en el barrio de las artes de Málaga, a cinco minutos a pie del puerto y del centro histórico. Ideal para profesionales y nómadas digitales. Fibra incluida." } },
    { id: "BST-1007", op: "sale", type: "apartment", area: "estepona", price: 465000, beds: 2, baths: 2, size: 98, plot: 0,
      f: ["pool", "seaview", "parking", "ac", "terrace", "gym"], img: [IMG.living, IMG.white, IMG.lounge], rating: 9.0, reviews: 22, year: 2024, energy: "A", featured: true,
      t: { en: "New-build apartment with sea-view terrace", es: "Apartamento de obra nueva con terraza y vistas al mar" },
      d: { en: "Key-ready apartment in a new resort with infinity pool, coworking and gym. South-facing terrace with open sea views, underfloor heating, home automation and two parking spaces. Ten minutes to Estepona's old town.",
           es: "Apartamento llave en mano en un nuevo residencial con piscina infinita, coworking y gimnasio. Terraza orientada al sur con vistas abiertas al mar, suelo radiante, domótica y dos plazas de garaje. A diez minutos del casco antiguo de Estepona." } },
    { id: "BST-1008", op: "rent", type: "house", area: "mijas", price: 2400, beds: 3, baths: 2, size: 165, plot: 420,
      f: ["pool", "garden", "parking", "pets", "terrace", "ac"], img: [IMG.house1, IMG.living, IMG.garden], rating: 8.7, reviews: 15, year: 2008, energy: "D", featured: false,
      t: { en: "Townhouse with shared pool near the beach", es: "Adosado con piscina comunitaria cerca de la playa" },
      d: { en: "Three-bedroom townhouse on a quiet urbanisation with communal pool and gardens. Private patio, barbecue area and garage. Close to Cala de Mijas beach, shops and La Cala golf.",
           es: "Adosado de tres dormitorios en urbanización tranquila con piscina y jardines comunitarios. Patio privado, zona de barbacoa y garaje. Cerca de la playa de La Cala de Mijas, comercios y La Cala Golf." } },
    { id: "BST-1009", op: "sale", type: "plot", area: "benahavis", price: 1250000, beds: 0, baths: 0, size: 0, plot: 2300,
      f: ["seaview", "golf"], img: [IMG.modern, IMG.garden], rating: 0, reviews: 0, year: 0, energy: "—", featured: false,
      t: { en: "Building plot with licence & villa project", es: "Parcela con licencia y proyecto de villa" },
      d: { en: "South-facing plot of 2,300 m² with sea views, sold with an approved licence and architectural project for a 600 m² contemporary villa (render shown). All utilities at the boundary.",
           es: "Parcela de 2.300 m² orientada al sur con vistas al mar, se vende con licencia aprobada y proyecto de arquitectura para una villa contemporánea de 600 m² (render). Todos los suministros en linde." } },
    { id: "BST-1010", op: "rent", type: "penthouse", area: "sierra-blanca", price: 6800, beds: 3, baths: 3, size: 240, plot: 0,
      f: ["pool", "seaview", "parking", "ac", "furnished", "security", "terrace", "gym"], img: [IMG.white, IMG.lounge, IMG.living], rating: 9.3, reviews: 8, year: 2022, energy: "A", featured: false,
      t: { en: "Penthouse with private pool above Marbella", es: "Ático con piscina privada sobre Marbella" },
      d: { en: "Turn-key penthouse in Marbella's prime hillside, with private rooftop pool, outdoor dining and views over the whole bay. Luxury complex with spa and 24h security. Long-term lease, furnished.",
           es: "Ático listo para entrar a vivir en la mejor ladera de Marbella, con piscina privada en la azotea, comedor exterior y vistas a toda la bahía. Complejo de lujo con spa y seguridad 24 h. Alquiler de larga duración, amueblado." } },
    { id: "BST-1011", op: "sale", type: "house", area: "elviria", price: 895000, beds: 4, baths: 3, size: 240, plot: 800,
      f: ["pool", "garden", "parking", "terrace", "beach", "pets"], img: [IMG.garden, IMG.lounge, IMG.living], rating: 8.8, reviews: 11, year: 2005, energy: "C", featured: false,
      t: { en: "Andalusian house 800 m from the beach", es: "Casa andaluza a 800 m de la playa" },
      d: { en: "Charming family home with mature garden, private pool and covered porches, walking distance to Elviria's beaches and beach clubs. Renovated kitchen and bathrooms, separate guest studio.",
           es: "Encantadora casa familiar con jardín maduro, piscina privada y porches cubiertos, a poca distancia a pie de las playas y chiringuitos de Elviria. Cocina y baños reformados y estudio de invitados independiente." } },
    { id: "BST-1012", op: "rent", type: "apartment", area: "fuengirola", price: 1450, beds: 2, baths: 1, size: 80, plot: 0,
      f: ["seaview", "ac", "furnished", "terrace", "beach"], img: [IMG.living, IMG.lounge], rating: 8.5, reviews: 33, year: 2012, energy: "C", featured: false,
      t: { en: "Bright apartment on the promenade", es: "Apartamento luminoso en el paseo marítimo" },
      d: { en: "Renovated two-bedroom apartment on Fuengirola's seafront promenade, with sea-facing balcony, lift and all amenities on the doorstep. Train to Málaga airport in 20 minutes.",
           es: "Apartamento reformado de dos dormitorios en el paseo marítimo de Fuengirola, con balcón frente al mar, ascensor y todos los servicios a la puerta. Tren al aeropuerto de Málaga en 20 minutos." } },
    { id: "BST-1013", op: "sale", type: "villa", area: "sotogrande", price: 4200000, beds: 6, baths: 6, size: 610, plot: 2600,
      f: ["pool", "garden", "parking", "ac", "security", "golf", "terrace", "gym"], img: [IMG.wood, IMG.lounge, IMG.living, IMG.garden], rating: 9.7, reviews: 5, year: 2022, energy: "A", featured: true,
      t: { en: "Architect-designed villa on the golf course", es: "Villa de autor en primera línea de golf" },
      d: { en: "Timber-and-stone villa by an award-winning studio, overlooking the fairways of one of Europe's top golf courses. Six en-suite bedrooms, wellness area, wine room and landscaped gardens with a 20 m pool.",
           es: "Villa de madera y piedra de un estudio premiado, con vistas a uno de los mejores campos de golf de Europa. Seis dormitorios en suite, zona wellness, bodega y jardines con piscina de 20 m." } },
    { id: "BST-1014", op: "rent", type: "house", area: "benalmadena", price: 2900, beds: 4, baths: 3, size: 210, plot: 500,
      f: ["pool", "garden", "parking", "pets", "seaview", "terrace"], img: [IMG.house2, IMG.lounge, IMG.garden], rating: 8.6, reviews: 9, year: 2010, energy: "D", featured: false,
      t: { en: "Detached house with sea views and garden", es: "Casa independiente con jardín y vistas al mar" },
      d: { en: "Spacious four-bedroom house with private pool and panoramic sea views, close to international schools. Unfurnished, ideal for families relocating to the Costa del Sol.",
           es: "Amplia casa de cuatro dormitorios con piscina privada y vistas panorámicas al mar, cerca de colegios internacionales. Sin amueblar, ideal para familias que se mudan a la Costa del Sol." } },
    { id: "BST-1015", op: "sale", type: "villa", area: "marbella-centro", price: 1890000, beds: 4, baths: 4, size: 330, plot: 900,
      f: ["pool", "garden", "parking", "ac", "terrace", "beach"], img: [IMG.poolvilla, IMG.living, IMG.lounge], rating: 9.1, reviews: 14, year: 2017, energy: "B", featured: true,
      t: { en: "White modern villa walking to the Old Town", es: "Villa blanca moderna a pie del casco antiguo" },
      d: { en: "Minimalist villa with rooftop terrace, saltwater pool and open-plan living, a short walk to Marbella's Old Town, the beach and restaurants. Smart-home system and solar panels.",
           es: "Villa minimalista con azotea, piscina de agua salada y salón diáfano, a un corto paseo del casco antiguo de Marbella, la playa y restaurantes. Domótica y placas solares." } },
    { id: "BST-1016", op: "rent", type: "villa", area: "golden-mile", price: 18500, beds: 6, baths: 7, size: 750, plot: 2200,
      f: ["pool", "seaview", "garden", "parking", "ac", "furnished", "security", "gym", "beach", "terrace"], img: [IMG.night, IMG.lounge, IMG.living, IMG.garden], rating: 9.8, reviews: 4, year: 2021, energy: "A", featured: false,
      t: { en: "Luxury villa on the Golden Mile — yearly lease", es: "Villa de lujo en la Milla de Oro — alquiler anual" },
      d: { en: "Exceptional six-bedroom villa between Marbella and Puerto Banús, minutes from the beach. Heated pool, spa, cinema, staff apartment and full concierge service available. Yearly lease.",
           es: "Villa excepcional de seis dormitorios entre Marbella y Puerto Banús, a minutos de la playa. Piscina climatizada, spa, cine, apartamento de servicio y conserjería completa disponible. Alquiler anual." } },
    { id: "BST-1017", op: "sale", type: "apartment", area: "puerto-banus", price: 749000, beds: 3, baths: 2, size: 140, plot: 0,
      f: ["pool", "parking", "ac", "security", "terrace", "beach", "gym"], img: [IMG.lounge, IMG.white, IMG.living], rating: 9.0, reviews: 19, year: 2015, energy: "B", featured: false,
      t: { en: "Three-bed apartment next to Puerto Banús", es: "Apartamento de 3 dormitorios junto a Puerto Banús" },
      d: { en: "Renovated corner apartment in a prestigious complex with lush gardens, two pools and padel court, a five-minute walk to the marina, beach and La Cañada shopping.",
           es: "Apartamento esquinero reformado en un prestigioso complejo con jardines, dos piscinas y pista de pádel, a cinco minutos a pie del puerto, la playa y el centro comercial." } },
    { id: "BST-1018", op: "rent", type: "apartment", area: "nueva-andalucia", price: 2200, beds: 2, baths: 2, size: 105, plot: 0,
      f: ["pool", "garden", "parking", "ac", "furnished", "golf", "pets"], img: [IMG.living, IMG.garden], rating: 8.9, reviews: 27, year: 2014, energy: "C", featured: false,
      t: { en: "Garden apartment in the Golf Valley", es: "Apartamento con jardín en el Valle del Golf" },
      d: { en: "Ground-floor apartment with private garden overlooking the communal pool, in a pet-friendly complex near Los Naranjos golf. Furnished, available from next month for 12+ months.",
           es: "Planta baja con jardín privado frente a la piscina comunitaria, en un complejo que admite mascotas cerca del golf Los Naranjos. Amueblado, disponible a partir del próximo mes por 12 meses o más." } },
  ];

  L.forEach((x) => { x.status = x.status || "published"; });

  // Demo "backend": the /admin panel saves edits in this browser (localStorage)
  try {
    const saved = JSON.parse(localStorage.getItem("bst_listings"));
    if (Array.isArray(saved) && saved.length) L = saved;
  } catch (e) {}
  let SITE = {};
  try { SITE = JSON.parse(localStorage.getItem("bst_site")) || {}; } catch (e) {}
  SITE = Object.assign({ phone: "+34 685 52 99 25", whatsapp: "34685529925", email: "info@beston.es", address: "Marbella, Málaga · Spain", text: {} }, SITE);

  window.BESTON_DATA = { BASE, IMG, AREAS, ALL: L, LISTINGS: L.filter((x) => x.status !== "draft"), SITE };
})();
