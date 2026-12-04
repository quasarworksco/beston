/* BESTON demo — interface translations (EN · ES · DE · FR) and currencies */
(function () {
  const T = {
    en: {
      nav_rent: "Rent", nav_buy: "Buy", nav_list: "List your property", nav_dash: "Agency panel", nav_saved: "Saved", nav_signin: "Sign in",
      hero_kicker: "Costa del Sol · Spain",
      hero_title: "Find your next home on the <em>Costa del Sol.</em>",
      hero_sub: "Long-term rentals and properties for sale — search, compare, reserve and pay securely online.",
      tab_rent: "Rent long-term", tab_buy: "Buy",
      f_where: "Where", f_where_ph: "Marbella, Estepona, Málaga…", f_type: "Property type", f_any: "Any", f_budget: "Max budget", f_beds: "Bedrooms", f_search: "Search",
      ai_label: "BESTON AI", ai_ph: "Try: “3-bedroom villa with pool and sea view in Marbella under €2.5M”", ai_go: "Ask AI",
      ai_hint: "Describe it in your own words — in any language.",
      t_apartment: "Apartment", t_penthouse: "Penthouse", t_house: "House", t_villa: "Villa", t_plot: "Plot", t_mansion: "Mansion",
      op_rent: "For rent", op_sale: "For sale", per_month: "/month",
      feat_title: "Featured properties", feat_sub: "Hand-picked homes, verified by our team.", see_all: "See all",
      dest_title: "Explore by destination", dest_props: "properties", dest_prop: "property",
      how_title: "How BESTON works", how_1t: "Search & compare", how_1d: "Advanced filters, map search and side-by-side comparison of up to 3 properties.",
      how_2t: "Reserve online", how_2d: "Reserve a rental or a property for sale in minutes, with clear deposits and no surprises.",
      how_3t: "Pay securely", how_3d: "Card, Apple Pay, Google Pay or bank transfer — protected by Stripe and 3-D Secure.",
      how_4t: "Move in", how_4d: "Digital contract, keys and a local agent who speaks your language.",
      trust_1: "Verified listings", trust_2: "Secure payments", trust_3: "Multilingual support", trust_4: "Local experts in Marbella",
      owner_title: "Own a property on the Costa del Sol?", owner_sub: "List it on BESTON and reach buyers and tenants from all over the world.", owner_cta: "List your property",
      res_title: "properties found", sort: "Sort by", sort_rec: "Recommended", sort_lo: "Price: low to high", sort_hi: "Price: high to low", sort_new: "Newest", sort_rate: "Top rated",
      filters: "Filters", clear: "Clear all", price: "Price", min: "Min", max: "Max", baths: "Bathrooms", size: "Size (m²)", features: "Features", area: "Area", op: "Operation",
      ft_pool: "Pool", ft_seaview: "Sea view", ft_garden: "Garden", ft_parking: "Parking", ft_furnished: "Furnished", ft_pets: "Pets allowed", ft_terrace: "Terrace", ft_ac: "Air conditioning", ft_gym: "Gym", ft_golf: "Near golf", ft_security: "24h security", ft_beach: "Near beach",
      map: "Map", list: "List", compare: "Compare", compare_n: "Compare", saved: "Saved", save: "Save", no_results: "No properties match these filters. Try widening your search.",
      beds: "beds", bath: "baths", sqm: "m²", plot: "plot", reviews: "reviews", excellent: "Excellent", very_good: "Very good", new_l: "New",
      p_overview: "Overview", p_features: "Features & amenities", p_location: "Location", p_ai: "AI summary", p_details: "Details", p_ref: "Reference", p_year: "Year built", p_energy: "Energy rating", p_type: "Type",
      p_insight: "Price insight", p_below: "below the area average", p_above: "above the area average", p_similar: "Similar properties", p_agent: "Your local agent", p_agent_langs: "Speaks English, Spanish, German",
      p_translate: "Description translated automatically by BESTON AI.",
      b_movein: "Move-in date", b_length: "Contract length", b_months: "months", b_first: "First month", b_deposit: "Security deposit (1 month)", b_fee: "Booking fee", b_today: "Due today", b_monthly: "Then monthly",
      b_reserve: "Reserve now", b_viewing: "Book a viewing", b_res_dep: "Reservation deposit", b_res_note: "Takes the property off the market for 14 days while you sign the private purchase contract. Deducted from the final price.",
      b_free: "Free cancellation for 48 hours", b_secure: "Secure payment with Stripe",
      v_inperson: "In person", v_video: "Video call", v_send: "Request viewing", v_ok: "Viewing requested! The agent will confirm by WhatsApp and email.",
      co_title: "Confirm and pay", co_your: "Your details", co_name: "Full name", co_email: "Email", co_phone: "Phone / WhatsApp", co_country: "Country of residence", co_pay: "Payment method",
      co_card: "Card", co_bank: "Bank transfer", co_paynow: "Pay securely", co_demo: "Demo mode — no real payment is made. In the final platform this step is handled by Stripe.",
      co_terms: "I accept the booking conditions and privacy policy.", co_summary: "Your reservation", co_done: "Reservation confirmed!", co_ref: "Booking reference",
      co_next: "We have sent the confirmation and the contract to your email. Your agent will contact you by WhatsApp within 1 hour.", co_back: "Back to home",
      chat_hi: "Hi! I'm the BESTON AI assistant. Tell me what you're looking for — e.g. “2-bed apartment to rent in Puerto Banús, max €3,500” — or ask me about deposits, NIE, taxes or payments.",
      chat_ph: "Type your message…", chat_found: "Here are the best matches I found:", chat_none: "I couldn't find an exact match. Here are some close alternatives:", chat_open: "Open results",
      footer_tag: "BEST properties at an affordable price.", footer_demo: "Interactive prototype prepared by DGP Global Group. Listings are sample data.",
      demo_bar: "Interactive demo of the BESTON platform", demo_proposal: "View proposal",
    },
    es: {
      nav_rent: "Alquilar", nav_buy: "Comprar", nav_list: "Publica tu propiedad", nav_dash: "Panel de agencia", nav_saved: "Guardados", nav_signin: "Entrar",
      hero_kicker: "Costa del Sol · España",
      hero_title: "Encuentra tu próximo hogar en la <em>Costa del Sol.</em>",
      hero_sub: "Alquileres de larga duración y propiedades en venta — busca, compara, reserva y paga de forma segura online.",
      tab_rent: "Alquiler larga duración", tab_buy: "Comprar",
      f_where: "Dónde", f_where_ph: "Marbella, Estepona, Málaga…", f_type: "Tipo de propiedad", f_any: "Cualquiera", f_budget: "Presupuesto máx.", f_beds: "Dormitorios", f_search: "Buscar",
      ai_label: "BESTON IA", ai_ph: "Prueba: “villa de 3 dormitorios con piscina y vistas al mar en Marbella hasta 2,5 M€”", ai_go: "Preguntar a la IA",
      ai_hint: "Descríbelo con tus palabras — en cualquier idioma.",
      t_apartment: "Apartamento", t_penthouse: "Ático", t_house: "Casa", t_villa: "Villa", t_plot: "Parcela", t_mansion: "Mansión",
      op_rent: "En alquiler", op_sale: "En venta", per_month: "/mes",
      feat_title: "Propiedades destacadas", feat_sub: "Seleccionadas y verificadas por nuestro equipo.", see_all: "Ver todas",
      dest_title: "Explora por destino", dest_props: "propiedades", dest_prop: "propiedad",
      how_title: "Cómo funciona BESTON", how_1t: "Busca y compara", how_1d: "Filtros avanzados, búsqueda en el mapa y comparación de hasta 3 propiedades.",
      how_2t: "Reserva online", how_2d: "Reserva un alquiler o una propiedad en venta en minutos, con depósitos claros y sin sorpresas.",
      how_3t: "Paga seguro", how_3d: "Tarjeta, Apple Pay, Google Pay o transferencia — protegido por Stripe y 3-D Secure.",
      how_4t: "Entra a vivir", how_4d: "Contrato digital, llaves y un agente local que habla tu idioma.",
      trust_1: "Anuncios verificados", trust_2: "Pagos seguros", trust_3: "Atención multilingüe", trust_4: "Expertos locales en Marbella",
      owner_title: "¿Tienes una propiedad en la Costa del Sol?", owner_sub: "Publícala en BESTON y llega a compradores e inquilinos de todo el mundo.", owner_cta: "Publica tu propiedad",
      res_title: "propiedades encontradas", sort: "Ordenar por", sort_rec: "Recomendadas", sort_lo: "Precio: menor a mayor", sort_hi: "Precio: mayor a menor", sort_new: "Más nuevas", sort_rate: "Mejor valoradas",
      filters: "Filtros", clear: "Borrar todo", price: "Precio", min: "Mín", max: "Máx", baths: "Baños", size: "Superficie (m²)", features: "Características", area: "Zona", op: "Operación",
      ft_pool: "Piscina", ft_seaview: "Vistas al mar", ft_garden: "Jardín", ft_parking: "Parking", ft_furnished: "Amueblado", ft_pets: "Admite mascotas", ft_terrace: "Terraza", ft_ac: "Aire acondicionado", ft_gym: "Gimnasio", ft_golf: "Cerca del golf", ft_security: "Seguridad 24 h", ft_beach: "Cerca de la playa",
      map: "Mapa", list: "Lista", compare: "Comparar", compare_n: "Comparar", saved: "Guardado", save: "Guardar", no_results: "Ninguna propiedad coincide con estos filtros. Prueba a ampliar la búsqueda.",
      beds: "dorm.", bath: "baños", sqm: "m²", plot: "parcela", reviews: "opiniones", excellent: "Excelente", very_good: "Muy bueno", new_l: "Nuevo",
      p_overview: "Descripción", p_features: "Características y servicios", p_location: "Ubicación", p_ai: "Resumen IA", p_details: "Detalles", p_ref: "Referencia", p_year: "Año de construcción", p_energy: "Certificado energético", p_type: "Tipo",
      p_insight: "Análisis de precio", p_below: "por debajo de la media de la zona", p_above: "por encima de la media de la zona", p_similar: "Propiedades similares", p_agent: "Tu agente local", p_agent_langs: "Habla inglés, español y alemán",
      p_translate: "Descripción traducida automáticamente por BESTON IA.",
      b_movein: "Fecha de entrada", b_length: "Duración del contrato", b_months: "meses", b_first: "Primer mes", b_deposit: "Fianza (1 mes)", b_fee: "Gastos de reserva", b_today: "A pagar hoy", b_monthly: "Después, cada mes",
      b_reserve: "Reservar ahora", b_viewing: "Agendar visita", b_res_dep: "Depósito de reserva", b_res_note: "Retira la propiedad del mercado durante 14 días mientras firmas el contrato de arras. Se descuenta del precio final.",
      b_free: "Cancelación gratuita durante 48 horas", b_secure: "Pago seguro con Stripe",
      v_inperson: "Presencial", v_video: "Videollamada", v_send: "Solicitar visita", v_ok: "¡Visita solicitada! El agente la confirmará por WhatsApp y correo.",
      co_title: "Confirmar y pagar", co_your: "Tus datos", co_name: "Nombre completo", co_email: "Correo", co_phone: "Teléfono / WhatsApp", co_country: "País de residencia", co_pay: "Método de pago",
      co_card: "Tarjeta", co_bank: "Transferencia", co_paynow: "Pagar de forma segura", co_demo: "Modo demo — no se realiza ningún pago real. En la plataforma final este paso lo gestiona Stripe.",
      co_terms: "Acepto las condiciones de reserva y la política de privacidad.", co_summary: "Tu reserva", co_done: "¡Reserva confirmada!", co_ref: "Referencia de reserva",
      co_next: "Te hemos enviado la confirmación y el contrato por correo. Tu agente te contactará por WhatsApp en menos de 1 hora.", co_back: "Volver al inicio",
      chat_hi: "¡Hola! Soy el asistente de IA de BESTON. Dime qué buscas — p. ej. “apartamento de 2 dormitorios en alquiler en Puerto Banús, máx. 3.500 €” — o pregúntame por fianzas, NIE, impuestos o pagos.",
      chat_ph: "Escribe tu mensaje…", chat_found: "Estas son las mejores opciones que encontré:", chat_none: "No encontré una coincidencia exacta. Aquí tienes alternativas cercanas:", chat_open: "Ver resultados",
      footer_tag: "Las MEJORES propiedades a un precio asequible.", footer_demo: "Prototipo interactivo preparado por DGP Global Group. Los anuncios son datos de ejemplo.",
      demo_bar: "Demo interactiva de la plataforma BESTON", demo_proposal: "Ver propuesta",
    },
    de: {
      nav_rent: "Mieten", nav_buy: "Kaufen", nav_list: "Immobilie inserieren", nav_dash: "Agentur-Panel", nav_saved: "Gemerkt", nav_signin: "Anmelden",
      hero_kicker: "Costa del Sol · Spanien",
      hero_title: "Finden Sie Ihr neues Zuhause an der <em>Costa del Sol.</em>",
      hero_sub: "Langzeitmieten und Immobilien zum Kauf — suchen, vergleichen, reservieren und sicher online bezahlen.",
      tab_rent: "Langzeitmiete", tab_buy: "Kaufen",
      f_where: "Wo", f_where_ph: "Marbella, Estepona, Málaga…", f_type: "Immobilientyp", f_any: "Alle", f_budget: "Max. Budget", f_beds: "Schlafzimmer", f_search: "Suchen",
      ai_label: "BESTON KI", ai_ph: "Z. B.: „Villa mit 3 Schlafzimmern, Pool und Meerblick in Marbella bis 2,5 Mio. €“", ai_go: "KI fragen",
      ai_hint: "Beschreiben Sie es in Ihren eigenen Worten — in jeder Sprache.",
      t_apartment: "Wohnung", t_penthouse: "Penthouse", t_house: "Haus", t_villa: "Villa", t_plot: "Grundstück", t_mansion: "Anwesen",
      op_rent: "Zu vermieten", op_sale: "Zu verkaufen", per_month: "/Monat",
      feat_title: "Ausgewählte Immobilien", feat_sub: "Von unserem Team geprüft.", see_all: "Alle ansehen",
      dest_title: "Nach Reiseziel entdecken", dest_props: "Immobilien", dest_prop: "Immobilie",
      how_title: "So funktioniert BESTON", how_1t: "Suchen & vergleichen", how_1d: "Erweiterte Filter, Kartensuche und Vergleich von bis zu 3 Immobilien.",
      how_2t: "Online reservieren", how_2d: "Reservieren Sie eine Miet- oder Kaufimmobilie in Minuten — transparente Anzahlungen.",
      how_3t: "Sicher bezahlen", how_3d: "Karte, Apple Pay, Google Pay oder Überweisung — geschützt durch Stripe.",
      how_4t: "Einziehen", how_4d: "Digitaler Vertrag, Schlüssel und ein lokaler Makler, der Ihre Sprache spricht.",
      trust_1: "Geprüfte Inserate", trust_2: "Sichere Zahlungen", trust_3: "Mehrsprachiger Support", trust_4: "Lokale Experten in Marbella",
      owner_title: "Besitzen Sie eine Immobilie an der Costa del Sol?", owner_sub: "Inserieren Sie bei BESTON und erreichen Sie Käufer und Mieter weltweit.", owner_cta: "Immobilie inserieren",
      res_title: "Immobilien gefunden", sort: "Sortieren", sort_rec: "Empfohlen", sort_lo: "Preis aufsteigend", sort_hi: "Preis absteigend", sort_new: "Neueste", sort_rate: "Beste Bewertung",
      filters: "Filter", clear: "Zurücksetzen", price: "Preis", min: "Min", max: "Max", baths: "Bäder", size: "Fläche (m²)", features: "Ausstattung", area: "Gebiet", op: "Angebot",
      ft_pool: "Pool", ft_seaview: "Meerblick", ft_garden: "Garten", ft_parking: "Parkplatz", ft_furnished: "Möbliert", ft_pets: "Haustiere erlaubt", ft_terrace: "Terrasse", ft_ac: "Klimaanlage", ft_gym: "Fitnessraum", ft_golf: "Golfnähe", ft_security: "24-h-Sicherheit", ft_beach: "Strandnähe",
      map: "Karte", list: "Liste", compare: "Vergleichen", compare_n: "Vergleichen", saved: "Gemerkt", save: "Merken", no_results: "Keine Treffer. Bitte erweitern Sie Ihre Suche.",
      beds: "Schlafz.", bath: "Bäder", sqm: "m²", plot: "Grundst.", reviews: "Bewertungen", excellent: "Hervorragend", very_good: "Sehr gut", new_l: "Neu",
      p_overview: "Beschreibung", p_features: "Ausstattung", p_location: "Lage", p_ai: "KI-Zusammenfassung", p_details: "Details", p_ref: "Referenz", p_year: "Baujahr", p_energy: "Energieklasse", p_type: "Typ",
      p_insight: "Preisanalyse", p_below: "unter dem Durchschnitt der Gegend", p_above: "über dem Durchschnitt der Gegend", p_similar: "Ähnliche Immobilien", p_agent: "Ihr lokaler Makler", p_agent_langs: "Spricht Englisch, Spanisch, Deutsch",
      p_translate: "Beschreibung automatisch von BESTON KI übersetzt.",
      b_movein: "Einzugsdatum", b_length: "Vertragsdauer", b_months: "Monate", b_first: "Erster Monat", b_deposit: "Kaution (1 Monat)", b_fee: "Buchungsgebühr", b_today: "Heute fällig", b_monthly: "Danach monatlich",
      b_reserve: "Jetzt reservieren", b_viewing: "Besichtigung buchen", b_res_dep: "Reservierungsanzahlung", b_res_note: "Nimmt die Immobilie 14 Tage vom Markt, während Sie den privaten Kaufvertrag unterzeichnen. Wird vom Kaufpreis abgezogen.",
      b_free: "48 Stunden kostenlos stornierbar", b_secure: "Sichere Zahlung mit Stripe",
      v_inperson: "Vor Ort", v_video: "Videoanruf", v_send: "Besichtigung anfragen", v_ok: "Besichtigung angefragt! Der Makler bestätigt per WhatsApp und E-Mail.",
      co_title: "Bestätigen und bezahlen", co_your: "Ihre Daten", co_name: "Vollständiger Name", co_email: "E-Mail", co_phone: "Telefon / WhatsApp", co_country: "Wohnsitzland", co_pay: "Zahlungsmethode",
      co_card: "Karte", co_bank: "Überweisung", co_paynow: "Sicher bezahlen", co_demo: "Demo-Modus — es erfolgt keine echte Zahlung. In der finalen Plattform übernimmt Stripe diesen Schritt.",
      co_terms: "Ich akzeptiere die Buchungsbedingungen und die Datenschutzerklärung.", co_summary: "Ihre Reservierung", co_done: "Reservierung bestätigt!", co_ref: "Buchungsnummer",
      co_next: "Bestätigung und Vertrag wurden per E-Mail gesendet. Ihr Makler meldet sich innerhalb 1 Stunde per WhatsApp.", co_back: "Zur Startseite",
      chat_hi: "Hallo! Ich bin der KI-Assistent von BESTON. Sagen Sie mir, was Sie suchen — oder fragen Sie mich zu Kaution, NIE, Steuern oder Zahlungen.",
      chat_ph: "Nachricht eingeben…", chat_found: "Das sind die besten Treffer:", chat_none: "Kein exakter Treffer. Hier sind ähnliche Alternativen:", chat_open: "Ergebnisse öffnen",
      footer_tag: "Die BESTEN Immobilien zu fairen Preisen.", footer_demo: "Interaktiver Prototyp von DGP Global Group. Inserate sind Beispieldaten.",
      demo_bar: "Interaktive Demo der BESTON-Plattform", demo_proposal: "Angebot ansehen",
    },
    fr: {
      nav_rent: "Louer", nav_buy: "Acheter", nav_list: "Publier un bien", nav_dash: "Espace agence", nav_saved: "Favoris", nav_signin: "Connexion",
      hero_kicker: "Costa del Sol · Espagne",
      hero_title: "Trouvez votre prochain chez-vous sur la <em>Costa del Sol.</em>",
      hero_sub: "Locations longue durée et biens à vendre — cherchez, comparez, réservez et payez en ligne en toute sécurité.",
      tab_rent: "Location longue durée", tab_buy: "Acheter",
      f_where: "Où", f_where_ph: "Marbella, Estepona, Málaga…", f_type: "Type de bien", f_any: "Tous", f_budget: "Budget max.", f_beds: "Chambres", f_search: "Rechercher",
      ai_label: "BESTON IA", ai_ph: "Essayez : « villa 3 chambres avec piscine et vue mer à Marbella jusqu'à 2,5 M€ »", ai_go: "Demander à l'IA",
      ai_hint: "Décrivez-le avec vos mots — dans n'importe quelle langue.",
      t_apartment: "Appartement", t_penthouse: "Penthouse", t_house: "Maison", t_villa: "Villa", t_plot: "Terrain", t_mansion: "Demeure",
      op_rent: "À louer", op_sale: "À vendre", per_month: "/mois",
      feat_title: "Biens en vedette", feat_sub: "Sélectionnés et vérifiés par notre équipe.", see_all: "Tout voir",
      dest_title: "Explorer par destination", dest_props: "biens", dest_prop: "bien",
      how_title: "Comment fonctionne BESTON", how_1t: "Cherchez et comparez", how_1d: "Filtres avancés, recherche sur carte et comparaison de 3 biens.",
      how_2t: "Réservez en ligne", how_2d: "Réservez une location ou un bien à vendre en quelques minutes, sans surprises.",
      how_3t: "Payez en sécurité", how_3d: "Carte, Apple Pay, Google Pay ou virement — protégé par Stripe.",
      how_4t: "Emménagez", how_4d: "Contrat numérique, clés et un agent local qui parle votre langue.",
      trust_1: "Annonces vérifiées", trust_2: "Paiements sécurisés", trust_3: "Support multilingue", trust_4: "Experts locaux à Marbella",
      owner_title: "Propriétaire sur la Costa del Sol ?", owner_sub: "Publiez votre bien sur BESTON et touchez acheteurs et locataires du monde entier.", owner_cta: "Publier un bien",
      res_title: "biens trouvés", sort: "Trier par", sort_rec: "Recommandés", sort_lo: "Prix croissant", sort_hi: "Prix décroissant", sort_new: "Plus récents", sort_rate: "Mieux notés",
      filters: "Filtres", clear: "Effacer", price: "Prix", min: "Min", max: "Max", baths: "Salles de bain", size: "Surface (m²)", features: "Équipements", area: "Zone", op: "Opération",
      ft_pool: "Piscine", ft_seaview: "Vue mer", ft_garden: "Jardin", ft_parking: "Parking", ft_furnished: "Meublé", ft_pets: "Animaux acceptés", ft_terrace: "Terrasse", ft_ac: "Climatisation", ft_gym: "Salle de sport", ft_golf: "Près du golf", ft_security: "Sécurité 24 h", ft_beach: "Près de la plage",
      map: "Carte", list: "Liste", compare: "Comparer", compare_n: "Comparer", saved: "Enregistré", save: "Enregistrer", no_results: "Aucun bien ne correspond. Élargissez votre recherche.",
      beds: "ch.", bath: "sdb", sqm: "m²", plot: "terrain", reviews: "avis", excellent: "Excellent", very_good: "Très bien", new_l: "Nouveau",
      p_overview: "Description", p_features: "Équipements", p_location: "Emplacement", p_ai: "Résumé IA", p_details: "Détails", p_ref: "Référence", p_year: "Année", p_energy: "Classe énergie", p_type: "Type",
      p_insight: "Analyse du prix", p_below: "sous la moyenne du secteur", p_above: "au-dessus de la moyenne du secteur", p_similar: "Biens similaires", p_agent: "Votre agent local", p_agent_langs: "Parle anglais, espagnol, allemand",
      p_translate: "Description traduite automatiquement par BESTON IA.",
      b_movein: "Date d'entrée", b_length: "Durée du bail", b_months: "mois", b_first: "Premier mois", b_deposit: "Dépôt de garantie (1 mois)", b_fee: "Frais de réservation", b_today: "À payer aujourd'hui", b_monthly: "Puis chaque mois",
      b_reserve: "Réserver", b_viewing: "Planifier une visite", b_res_dep: "Acompte de réservation", b_res_note: "Retire le bien du marché pendant 14 jours le temps de signer le compromis. Déduit du prix final.",
      b_free: "Annulation gratuite pendant 48 heures", b_secure: "Paiement sécurisé avec Stripe",
      v_inperson: "Sur place", v_video: "Appel vidéo", v_send: "Demander une visite", v_ok: "Visite demandée ! L'agent confirmera par WhatsApp et e-mail.",
      co_title: "Confirmer et payer", co_your: "Vos coordonnées", co_name: "Nom complet", co_email: "E-mail", co_phone: "Téléphone / WhatsApp", co_country: "Pays de résidence", co_pay: "Moyen de paiement",
      co_card: "Carte", co_bank: "Virement", co_paynow: "Payer en sécurité", co_demo: "Mode démo — aucun paiement réel. Dans la plateforme finale, cette étape est gérée par Stripe.",
      co_terms: "J'accepte les conditions de réservation et la politique de confidentialité.", co_summary: "Votre réservation", co_done: "Réservation confirmée !", co_ref: "Référence",
      co_next: "Confirmation et contrat envoyés par e-mail. Votre agent vous contactera par WhatsApp sous 1 heure.", co_back: "Retour à l'accueil",
      chat_hi: "Bonjour ! Je suis l'assistant IA de BESTON. Dites-moi ce que vous cherchez — ou posez-moi vos questions sur le dépôt, le NIE, les taxes ou les paiements.",
      chat_ph: "Votre message…", chat_found: "Voici les meilleures correspondances :", chat_none: "Pas de correspondance exacte. Voici des alternatives proches :", chat_open: "Voir les résultats",
      footer_tag: "Les MEILLEURS biens à prix accessible.", footer_demo: "Prototype interactif préparé par DGP Global Group. Les annonces sont des exemples.",
      demo_bar: "Démo interactive de la plateforme BESTON", demo_proposal: "Voir la proposition",
    },
  };

  Object.assign(T.en, {"all": "All", "p_share": "Share", "p_copy": "Copy reference", "p_copied": "Copied to clipboard", "p_photos": "All photos", "d_beach": "to the beach", "d_airport": "Málaga airport", "d_golf": "Nearest golf", "p_mortgage": "Mortgage & purchase costs", "m_down": "Down payment", "m_rate": "Interest rate", "m_years": "Years", "m_loan": "Mortgage amount", "m_taxes": "Taxes", "m_fees": "Notary, registry & lawyer (approx.)", "m_cash": "Cash needed", "m_monthly": "Monthly payment", "agency_fee": "Agency fee for tenants", "agency_note": "Under Spain's Housing Law 12/2023 the agency fee is paid by the owner, not the tenant.", "date": "Date", "time": "Time", "co_step1": "Details", "co_step2": "Payment", "co_step3": "Confirmation", "co_country_ph": "Select", "co_wallet": "Apple Pay / Google Pay", "co_sepa": "SEPA debit", "co_move": "Move-in", "co_contract": "Contract", "co_secure_note": "Encrypted with TLS and processed by Stripe (PCI-DSS Level 1). BESTON never stores card numbers.", "co_receipt": "Download receipt", "co_calendar": "Add to calendar", "co_wa": "Message your agent"});
  Object.assign(T.es, {"all": "Todas", "p_share": "Compartir", "p_copy": "Copiar referencia", "p_copied": "Copiado al portapapeles", "p_photos": "Ver fotos", "d_beach": "a la playa", "d_airport": "Aeropuerto de Málaga", "d_golf": "Golf más cercano", "p_mortgage": "Hipoteca y gastos de compra", "m_down": "Entrada", "m_rate": "Tipo de interés", "m_years": "Años", "m_loan": "Importe de la hipoteca", "m_taxes": "Impuestos", "m_fees": "Notaría, registro y abogado (aprox.)", "m_cash": "Ahorros necesarios", "m_monthly": "Cuota mensual", "agency_fee": "Honorarios de agencia para el inquilino", "agency_note": "Según la Ley de Vivienda 12/2023, los honorarios de agencia los paga el propietario, no el inquilino.", "date": "Fecha", "time": "Hora", "co_step1": "Datos", "co_step2": "Pago", "co_step3": "Confirmación", "co_country_ph": "Selecciona", "co_wallet": "Apple Pay / Google Pay", "co_sepa": "Domiciliación SEPA", "co_move": "Entrada", "co_contract": "Contrato", "co_secure_note": "Cifrado con TLS y procesado por Stripe (PCI-DSS nivel 1). BESTON nunca guarda números de tarjeta.", "co_receipt": "Descargar recibo", "co_calendar": "Añadir al calendario", "co_wa": "Escribir a tu agente"});
  T.de.all = "Alle"; T.fr.all = "Tous";

  const LANGS = { en: "English", es: "Español", de: "Deutsch", fr: "Français" };
  const CUR = { EUR: { s: "€", r: 1 }, GBP: { s: "£", r: 0.85 }, USD: { s: "$", r: 1.08 } };
  const LOCALE = { en: "en-GB", es: "es-ES", de: "de-DE", fr: "fr-FR" };

  const qs = new URLSearchParams(location.search);
  let lang = qs.get("lang") || localStorage.getItem("bst_lang") || "en";
  if (!T[lang]) lang = "en";
  let cur = localStorage.getItem("bst_cur") || "EUR";
  if (!CUR[cur]) cur = "EUR";

  const I18N = {
    T, LANGS, CUR,
    get lang() { return lang; },
    get cur() { return cur; },
    setLang(l) { if (T[l]) { lang = l; localStorage.setItem("bst_lang", l); } },
    setCur(c) { if (CUR[c]) { cur = c; localStorage.setItem("bst_cur", c); } },
    t(k) {
      const site = (window.BESTON_DATA && window.BESTON_DATA.SITE) || {};
      const o = site.text && site.text[lang] && site.text[lang][k];
      return o || (T[lang] && T[lang][k]) || T.en[k] || k;
    },
    money(eur, opts = {}) {
      const c = CUR[cur];
      const v = eur * c.r;
      const compact = opts.compact && v >= 1e6;
      const n = compact
        ? (v / 1e6).toLocaleString(LOCALE[lang], { maximumFractionDigits: 2 }) + "M"
        : Math.round(v).toLocaleString(LOCALE[lang]);
      return lang === "en" || cur !== "EUR" ? c.s + n : n + " " + c.s;
    },
    num(n) { return Number(n).toLocaleString(LOCALE[lang]); },
    pick(obj) { return (obj && (obj[lang] || obj.en)) || ""; },
    apply(root = document) {
      document.documentElement.lang = lang;
      root.querySelectorAll("[data-i]").forEach((el) => { el.innerHTML = I18N.t(el.dataset.i); });
      root.querySelectorAll("[data-i-ph]").forEach((el) => { el.placeholder = I18N.t(el.dataset.iPh); });
      root.querySelectorAll("[data-i-aria]").forEach((el) => { el.setAttribute("aria-label", I18N.t(el.dataset.iAria)); });
    },
  };
  window.I18N = I18N;
})();
