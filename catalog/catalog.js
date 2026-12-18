(() => {
  const STRINGS = {
    en: {
      title: "Automotive STL Files for ECU Mounts & Dash Panels | JG3D Works",
      description: "Find ECU mounts, dash panels and accessories for FuelTech, Injepro and other brands. Search by vehicle or device and download STL files on Cults3D.",
      eyebrow: "FULL CATALOG",
      heading: ["designs.", "Ready to print."],
      intro: "Every model we publish on Cults3D. Buy there and download the file instantly.",
      searchPlaceholder: "Search by equipment, car or part (e.g. FT450 Gol)",
      searchLabel: "Search the catalog", sortAria: "Sort catalog", filtersAria: "Quick filters",
      sortLabel: "SORT",
      sort: { recent: "NEWEST", "price-asc": "PRICE ↑", "price-desc": "PRICE ↓", name: "A–Z" },
      chipAll: "ALL", chipSpares: "SPARE PARTS", chipShop: "SHOP · HOME",
      count: (shown, total) => `SHOWING ${shown} OF ${total} DESIGNS`,
      photos: n => `${n} PHOTO${n === 1 ? "" : "S"}`,
      isNew: "NEW", free: "FREE",
      cta: "VIEW ON CULTS3D", ctaFree: "DOWNLOAD",
      emptyTitle: q => q ? `No results for “${q}”` : "No results with these filters",
      emptyText: "Try the equipment brand (FuelTech, Injepro, ECUMaster…) or the car model (Gol, Chevette…). If what you need doesn't exist yet, we can design it for you.",
      emptyCta: "REQUEST A CUSTOM DESIGN", emptyClear: "Clear search",
      whatsappMsg: "Hello JG3D, I would like to ask about a custom model",
      types: { "SOPORTES": "MOUNTS", "PANELES · CONSOLAS": "PANELS · CONSOLES", "CONECTORES": "CONNECTORS", "REPUESTOS": "SPARE PARTS", "TALLER · HOGAR": "SHOP · HOME", "HERRAMIENTAS": "TOOLS", "EXTERIOR": "EXTERIOR" }
    },
    es: {
      title: "Catálogo STL de soportes y paneles para autos | JG3D Works",
      description: "Buscá por vehículo o equipo y descargá en Cults3D archivos STL para imprimir soportes de ECU, paneles y accesorios para FuelTech, Injepro y otras marcas.",
      eyebrow: "CATÁLOGO COMPLETO",
      heading: ["diseños.", "Listos para imprimir."],
      intro: "Todos los modelos publicados en Cults3D. Compralos ahí y descargá el archivo al instante.",
      searchPlaceholder: "Buscá por equipo, auto o pieza (ej: FT450 Gol)",
      searchLabel: "Buscar en el catálogo", sortAria: "Ordenar catálogo", filtersAria: "Filtros rápidos",
      sortLabel: "ORDENAR",
      sort: { recent: "MÁS RECIENTES", "price-asc": "PRECIO ↑", "price-desc": "PRECIO ↓", name: "A–Z" },
      chipAll: "TODOS", chipSpares: "REPUESTOS", chipShop: "TALLER · HOGAR",
      count: (shown, total) => `MOSTRANDO ${shown} DE ${total} DISEÑOS`,
      photos: n => `${n} FOTO${n === 1 ? "" : "S"}`,
      isNew: "NUEVO", free: "GRATIS",
      cta: "VER EN CULTS3D", ctaFree: "DESCARGAR",
      emptyTitle: q => q ? `Sin resultados para «${q}»` : "Sin resultados con estos filtros",
      emptyText: "Probá con la marca del equipo (FuelTech, Injepro, ECUMaster…) o el modelo del auto (Gol, Chevette…). Si lo que buscás no existe todavía, lo diseñamos a medida.",
      emptyCta: "PEDIR DISEÑO PERSONALIZADO", emptyClear: "Limpiar búsqueda",
      whatsappMsg: "Hola JG3D, quiero consultar por un modelo personalizado",
      types: { "SOPORTES": "SOPORTES", "PANELES · CONSOLAS": "PANELES · CONSOLAS", "CONECTORES": "CONECTORES", "REPUESTOS": "REPUESTOS", "TALLER · HOGAR": "TALLER · HOGAR", "HERRAMIENTAS": "HERRAMIENTAS", "EXTERIOR": "EXTERIOR" }
    },
    pt: {
      title: "Catálogo STL de suportes e painéis automotivos | JG3D Works",
      description: "Busque por veículo ou equipamento e baixe no Cults3D arquivos STL para imprimir suportes de ECU, painéis e acessórios para FuelTech, Injepro e outras marcas.",
      eyebrow: "CATÁLOGO COMPLETO",
      heading: ["projetos.", "Prontos para imprimir."],
      intro: "Todos os modelos publicados no Cults3D. Compre lá e baixe o arquivo na hora.",
      searchPlaceholder: "Busque por equipamento, carro ou peça (ex: FT450 Gol)",
      searchLabel: "Buscar no catálogo", sortAria: "Ordenar catálogo", filtersAria: "Filtros rápidos",
      sortLabel: "ORDENAR",
      sort: { recent: "MAIS RECENTES", "price-asc": "PREÇO ↑", "price-desc": "PREÇO ↓", name: "A–Z" },
      chipAll: "TODOS", chipSpares: "PEÇAS", chipShop: "OFICINA · CASA",
      count: (shown, total) => `MOSTRANDO ${shown} DE ${total} PROJETOS`,
      photos: n => `${n} FOTO${n === 1 ? "" : "S"}`,
      isNew: "NOVO", free: "GRÁTIS",
      cta: "VER NO CULTS3D", ctaFree: "BAIXAR",
      emptyTitle: q => q ? `Nenhum resultado para “${q}”` : "Nenhum resultado com esses filtros",
      emptyText: "Tente a marca do equipamento (FuelTech, Injepro, ECUMaster…) ou o modelo do carro (Gol, Chevette…). Se o que você procura ainda não existe, criamos sob medida.",
      emptyCta: "PEDIR PROJETO PERSONALIZADO", emptyClear: "Limpar busca",
      whatsappMsg: "Olá JG3D, gostaria de consultar sobre um modelo personalizado",
      types: { "SOPORTES": "SUPORTES", "PANELES · CONSOLAS": "PAINÉIS · CONSOLES", "CONECTORES": "CONECTORES", "REPUESTOS": "PEÇAS", "TALLER · HOGAR": "OFICINA · CASA", "HERRAMIENTAS": "FERRAMENTAS", "EXTERIOR": "EXTERIOR" }
    }
  };

  const featured = typeof FEATURED === "undefined" ? {} : FEATURED;
  const headings = {
    en: ["FEATURED", "Featured designs", "View details", "Explore the gallery and check fitment before buying the STL files on Cults3D."],
    es: ["DESTACADOS", "Diseños destacados", "Ver ficha", "Mirá las fotos y comprobá la compatibilidad antes de comprar los archivos STL en Cults3D."],
    pt: ["DESTAQUES", "Projetos em destaque", "Ver detalhes", "Confira as fotos e a compatibilidade antes de comprar os arquivos STL no Cults3D."]
  };
  const assetPrefix = "";
  // A shared batch link can show one group of finished galleries.
  // Product links open a new catalog entry, without the previous history.state.
  const returnKey = "jg3d-catalog-return";
  function readReturn() {
    try {
      const previous = JSON.parse(sessionStorage.getItem(returnKey));
      sessionStorage.removeItem(returnKey);
      if (previous && !history.state?.catalog && !location.search && !location.hash &&
          previous.product === document.referrer) return previous;
    } catch { /* Storage is optional. */ }
  }
  const returning = readReturn();
  const batch = Number(new URLSearchParams(location.search).get("tanda") ??
    history.state?.catalog?.batch ?? returning?.batch);
  const hasBatch = batch > 0 && Object.values(featured).some(p => p.batch === batch);
  const batchLabel = () => ({es:"Selección", pt:"Seleção", en:"Selection"})[state.lang] + " " + batch;
  const hasFeatured = CATALOG.some(p => featured[p.s]) && CATALOG.some(p => !featured[p.s]);
  const CHIPS = [
    { id: "all", match: () => true },
    ...(hasFeatured ? [{ id: "featured", match: p => !!featured[p.s] }] : []),
    ...(hasBatch ? [{id: "batch", match: p => featured[p.s]?.batch === batch}] : []),
    { id: "FUELTECH", match: p => p.b === "FUELTECH" },
    { id: "INJEPRO", match: p => p.b === "INJEPRO" },
    { id: "OCTTANE", match: p => p.b === "OCTTANE" },
    { id: "ECUMASTER", match: p => p.b === "ECUMASTER" },
    { id: "VW GOL", match: p => p.v === "VW GOL" },
    { id: "CHEVETTE", match: p => p.v === "CHEVETTE" },
    { id: "spares", match: p => p.t === "REPUESTOS" },
    { id: "shop", match: p => p.t === "TALLER · HOGAR" || p.t === "HERRAMIENTAS" }
  ];

  const CATEGORY_KEYWORDS = {
    "SOPORTES": { en: "Mounts", es: "Soportes", pt: "Suportes" },
    "PANELES · CONSOLAS": { en: "Panels", es: "Paneles", pt: "Painéis" },
    "CONECTORES": { en: "Connectors", es: "Conectores", pt: "Conectores" }
  };

  // Search vocabulary only. Groups use exact catalog slugs, not inferred fitment.
  // Keep the same vocabulary available in all three interface languages.
  const SEARCH_TERMS = [
    // ventMount
    ["difusor saída de ar salida de aire rejilla de ventilación soporte de ventilación air vent pod air vent mount", [
      "vent-pod-audi-a3-s3-8l-1999-2003-fueltech-wideband-nano-pro-nano-v2",
      "gauge-air-vent-pod-52mm-audi-a3-s3-rs3-8v-2013-2020",
      "fueltech-wideband-nano-pro-air-vent-pod-vw-golf-mk7-mk7-5-gti-tsi",
      "fueltech-wideband-nano-pro-nano-v2-air-vent-pod-civic-eg-1992-1995",
      "suporte-manometro-52mm-difusor-de-ar-central-chevette-marajo-chevy-1983-1995",
      "fueltech-wideband-nano-pro-nano-v2-vent-pod-audi-a3-8v-2013-2016",
      "fueltech-ft300-ft350-ft400-ft450-ft500-ft500-lite-ft550-air-vent-mount-vw-gol-g1",
      "fueltech-wideband-nano-pro-nano-v2-air-vent-mount-chevrolet-chevette",
      "octtane-w4-o2-wideband-vent-pod-golf-mk3-gti-air-vent-mount-1991-1999",
      "fueltech-wideband-nano-pro-vent-pod-golf-mk3-gti-air-vent-mount-1991-1999",
      "octtane-w4-o2-wideband-vent-pod-vw-gol-g1-gol-quadrado-air-vent-mount",
      "fueltech-wideband-nano-wb-o2-vent-pod-vw-gol-g1-gol-quadrado",
      "fueltech-wideband-nano-pro-vent-pod-vw-gol-g1-compatible-with-wb-o2-nano-v2",
      "injepro-support-rectangular-air-diffuser-chevette-t3k-t4k-t5k-t3000-t4000-t5000",
      "suporte-injepro-t3000-t4000-t5000-ford-escort-mk5-ventilacao-central",
      "ventilation-bracket-vw-up-amarok-for-fueltech-wb-o2-nano-v2-and-nano-pro-ven",
      "suporte-fueltech-difusor-de-ar-retangular-chevette-ft450-ft550-ft-600-wide",
      "suporte-fueltech-difusor-de-ar-retangular-chevette-ft250-ft300-ft350-ft4",
      "vent-pod-wideband-octtane-w4-vw-golf-mk4-bora-volkswagen",
      "soporte-de-ventilacion-para-wideband-octtane-w4-vw-gol-g4-volkswagen",
      "soporte-de-ventilacion-vw-gol-g4-para-fueltech-wb-o2-nano-v2-y-nano-pro",
      "vent-grille-pod-for-fueltech-wb-o2-nano-v2-nano-pro-volkswagen-golf-mk5-200",
      "center-vent-grille-mount-for-wb-o2-nano-v2-nano-pro-audi-a4-s4-b8-b8-5-2008",
      "soporte-de-ventilacion-vw-gol-g3-g4-para-fueltech-wb02-wideband-air-vent-mount-joacogelos",
      "bmw-e34-1988-1995-center-vent-pod-for-fueltech-wb-o2-nano-v2-nano-pro-wideba-joacogelos-2",
      "bmw-e30-vent-pod-fueltech-wb-o2-nano-v2-nano-pro-wideband-mount",
      "pod-for-fueltech-wideband-nano-vw-golf-gti-mk3-jetta",
      "civic-ep3-vent-gauge-pod-ventilation-grill-air-vent-mount-civic-type-r",
      "gauge-pod-corsa-vent-52mm",
      "pod-for-fueltech-wideband-nano-vw-golf-gti-mk4-bora",
      "pod-gauge-central-vw-golf-mk4-bora-52mm-joacogelos",
    ]],
    // ventGrille
    ["grade de saída de ar rejilla de ventilación salida de aire air vent grille", [
      "subaru-impreza-gc8-gf8-center-a-c-air-vent-grille-66062fc530oe",
    ]],
    // console
    ["console central consola central center console", [
      "octtane-t1-t2-t3-center-console-mount-vw-gol-g3",
      "suporte-fueltech-ft470-console-central-vw-gol-g3-com-textura",
      "suporte-fueltech-ft300-ft350-ft400-ft500-ft500-lite-console-central-vw-gol-g3",
      "injepro-t3000-t4000-t5000-center-console-mount-vw-gol-g3-with-optional-micro-usb",
      "fueltech-ft450-ft550-center-console-mount-vw-gol-g3",
      "suporte-injepro-t3000-t4000-t5000-gol-g3-console-central-ecu-painel-racing",
      "fueltech-ft450-ft550-mount-vw-gol-g3-center-console-ecu-support-dashboard-racing",
    ]],
    // ashtray
    ["cinzeiro cenicero ashtray", [
      "fueltech-ft250-ft300-ft350-ft400-ft500-nano-nano-pro-ashtray-mount-vw-gol-g1",
      "ashtray-mount-vw-gol-g1-octtane-t1-g3-t1s-g3-t2-g2-t2s-g2-t3-t3s-t3sr",
      "support-for-injepro-t3000-t4000-t5000-ashtray-for-gol-g1-gl-gts-gti-1988-t",
      "wideband-compact-w4-o2-support-ashtray-mount-gol-g1-satellite-panel",
      "suporte-wideband-injepro-wb-mini-cinzeiro-chevette-tubarao-1973-a-1982",
      "suporte-fueltech-ft450-ft550-ft600-cinzeiro-gol-quadrado-wideband-nano-pro-n",
      "suporte-wideband-nano-wb-02-cinzeiro-gol-g1-painel-satelite",
      "suporte-wideband-nanopro-nano-wb02-cinzeiro-gol-g1-painel-satelite",
    ]],
    // dashboard
    ["painel tablero salpicadero dashboard dash panel", [
      "fueltech-ft450-ft550-nano-pro-nano-v2-wb-o2-dashboard-panel-jeep-cherokee-xj-1",
      "painel-octtane-t1-t2-t3-wideband-w4-chevette-1991-1994",
      "fueltech-ft450-ft550-nano-pro-dashboard-panel-vw-gol-g2-parati-saveiro",
      "painel-chevette-injepro-t3k-t4k-t5k-t3000-t4000-t5000-chevette-1991-1994",
      "painel-chevette-injepro-t3k-t4k-t5k-t3000-t4000-t5000-chevette-1991-1994-joacogelos",
      "painel-fueltech-ft450-ft550-wideband-nano-pro-nano-v2-chevette-1973-a-1993",
      "painel-fueltech-chevette-ft450-ft550-wideband-nano-pro-chevette-1991-1994",
      "fueltech-wideband-nano-button-mount-vw-gol-g3-1999-2005-dashboard-panel-suppor",
      "panel-de-instrumentos-chevette-1982-1993-fueltech-ft300-ft350-ft400-ft500-gear",
      "racing-car-mount-motec-c125-c127-c185-c187",
      "fueltech-ft450-550-600-bracket-bracket-wideband-wb-o2-nano-dash-bracket-joacogelos",
      "fueltech-ft450-550-600-bracket-bracket-wideband-nano-pro-dash-bracket",
      "articulated-fueltech-450-550-600-support-dash-bracket-adjustable-bottom-moun",
    ]],
    // dashButton
    ["botão painel botón tablero dashboard button", [
      "fueltech-wideband-nano-button-mount-vw-gol-g3-1999-2005-dashboard-panel-suppor",
    ]],
    // adjustable
    ["suporte articulado regulável ajustável soporte articulado regulable ajustable articulable adjustable articulated mount", [
      "injepro-t5k-wide-t4k-wide-t20k-universal-adjustable-mount-with-sun-visor",
      "universal-adjustable-fueltech-ecu-wideband-mount-ft300-ft350-ft400-ft450-ft500-f",
      "universal-adjustable-octtane-w4-wideband-mount-with-sun-visor",
      "universal-adjustable-fueltech-wideband-nano-pro-wb-o2-mount-with-sun-visor",
      "articulated-mount-for-fueltech-8-button-racing-switch-panel-emergency-stop-but",
      "soporte-articulable-racetec-r1000-r750-wideband-con-para-sol",
      "adjustable-mount-with-sunshade-for-fueltech-ft200-ft250-ft300-ft350",
      "adjustable-mount-for-injepro-t3000-t4000-t5000-wideband-mini-race-car-ecu-ho",
      "articulated-gopro-mount-for-38mm-1-5-roll-cage-racing-track-use",
      "articulated-mount-for-ecu-master-adu-7-7-inch-display-joacogelos",
      "racing-car-mount-motec-c125-c127-c185-c187",
      "fueltech-ft450-550-600-bracket-bracket-wideband-wb-o2-nano-dash-bracket-joacogelos",
      "support-for-wideband-fueltech-nano-wb-02",
      "articulated-fueltech-450-550-600-support-dash-bracket-adjustable-bottom-moun",
    ]],
    // visor
    ["visor solar para-sol parasol sun visor sunshade", [
      "injepro-t5k-wide-t4k-wide-t20k-universal-adjustable-mount-with-sun-visor",
      "universal-adjustable-octtane-w4-wideband-mount-with-sun-visor",
      "universal-adjustable-fueltech-wideband-nano-pro-wb-o2-mount-with-sun-visor",
      "soporte-articulable-racetec-r1000-r750-wideband-con-para-sol",
      "adjustable-mount-with-sunshade-for-fueltech-ft200-ft250-ft300-ft350",
    ]],
    // connectorCover
    ["capa do conector cubierta del conector backshell connector cover connector boot", [
      "fueltech-ft470-split-connector-backshell-amp-superseal-1-0-44-pin-1376886-1",
      "amp-superseal-1-0-26-34-pin-split-backshell-kit-straight-45-90-degree-connector",
      "sicma-delphi-24-pin-split-backshell-kit-ecumaster-emu-black-straight-45-degree",
      "molex-mx120g-backshell-connector-cover-fueltech-nano-pro-wb-o2",
      "superseal-1-0-26-and-34-pin-connector-backshell-boot-wire-protection-cover",
    ]],
    // pin44
    ["44 vias 44 pinos 44 pines 44 pin", [
      "fueltech-ft470-split-connector-backshell-amp-superseal-1-0-44-pin-1376886-1",
    ]],
    // pin24
    ["24 vias 24 pinos 24 pines 24 pin", [
      "sicma-delphi-24-pin-split-backshell-kit-ecumaster-emu-black-straight-45-degree",
    ]],
    // pin26and34
    ["26 vias 34 vias 26 pinos 34 pinos 26 pines 34 pines", [
      "gabarito-montagem-chicote-fueltech-ft450-ft550-ft600-superseal-26-34-vias",
      "amp-superseal-1-0-26-34-pin-split-backshell-kit-straight-45-90-degree-connector",
      "superseal-1-0-26-and-34-pin-connector-backshell-boot-wire-protection-cover",
    ]],
    // gauge
    ["manômetro manómetro gauge", [
      "gauge-air-vent-pod-52mm-audi-a3-s3-rs3-8v-2013-2020",
      "suporte-manometro-52mm-difusor-de-ar-central-chevette-marajo-chevy-1983-1995",
      "suporte-2-manometros-52mm-wideband-nano-pro-nano-v2-fueltech-console-gol-g1-qu",
      "suporte-2-manometros-52mm-wideband-nano-fueltech-console-gol-g1-quadrado",
      "civic-ep3-vent-gauge-pod-ventilation-grill-air-vent-mount-civic-type-r",
      "gauge-pod-corsa-vent-52mm",
      "pod-gauge-central-vw-golf-mk4-bora-52mm-joacogelos",
    ]],
    // clock
    ["relógio reloj clock", [
      "fueltech-wideband-nano-wb-o2-mount-bmw-e36-clock-storage-compartment",
      "fueltech-wideband-nano-pro-nano-v2-mount-bmw-e36-clock-storage-compartment",
    ]],
    // steeringColumn
    ["coluna de direção columna de dirección steering column", [
      "steering-column-mount-for-motec-c125-5-inch-display",
    ]],
    // cage
    ["gaiola antivuelco roll cage", [
      "soporte-de-volante-para-autos-de-competicion-para-canos-de-38-mm-1-5-y-44-m",
      "articulated-gopro-mount-for-38mm-1-5-roll-cage-racing-track-use",
    ]],
    // doubleDIN
    ["duplo din doble din double din", [
      "soporte-doble-din-para-fueltech-volkswagen-gol-g3-ft450-ft550",
      "double-din-mount-for-fueltech-ft450-400-550-nissan-300zx",
    ]],
    // wiring
    ["chicote ramal mazo de cables wiring harness", [
      "gabarito-montagem-chicote-fueltech-ft450-ft550-ft600-superseal-26-34-vias",
    ]],
    // supports
    ["suporte soportes soporte mount bracket", [
      "suporte-fueltech-ft470-console-central-vw-gol-g3-com-textura",
      "injepro-t3000-t4000-t5000-center-console-mount-vw-gol-g3-with-optional-micro-usb",
      "suporte-injepro-t3000-t4000-t5000-gol-g3-console-central-ecu-painel-racing",
      "fueltech-wideband-nano-button-mount-vw-gol-g3-1999-2005-dashboard-panel-suppor",
      "wideband-compact-w4-o2-support-ashtray-mount-gol-g1-satellite-panel",
      "suporte-wideband-nano-wb-02-cinzeiro-gol-g1-painel-satelite",
      "suporte-wideband-nanopro-nano-wb02-cinzeiro-gol-g1-painel-satelite",
      "soporte-de-techo-para-la-antena-starlink-mini-mastil-integrado-uso-exterior",
      "adaptador-starlink-mini-para-cano-directv-soporte-para-starlink-mini",
      "angle-grinder-125mm-holder-for-wall",
      "montaje-de-accesorios-para-hidrolavadoras-karcher-k2-k3",
      "soporte-baterias-milwaukee-m18",
      "soporte-para-herramientas-makita-12v-cxt",
      "makita-18v-holder",
      "soporte-de-bateria-makita-12v",
    ]],
    // widebandMini
    ["wb mini wideband mini sonda de banda ancha mini", [
      "suporte-wideband-injepro-wb-mini-cinzeiro-chevette-tubarao-1973-a-1982",
      "suporte-injepro-t20k-wideband-mini-com-display",
      "soporte-universal-para-injepro-t3000-t4000-t5000-wideband-mini",
      "wideband-mini-injepro-mount-compact-racing-bracket-for-custom-installs-joacogelos",
      "adjustable-mount-for-injepro-t3000-t4000-t5000-wideband-mini-race-car-ecu-ho",
    ]],
    // ECU-only Chevette: do not index the unsupported module as a positive match.
    ["so ecu solo ecu ecu only", [
      "painel-chevette-injepro-t3k-t4k-t5k-t3000-t4000-t5000-chevette-1991-1994",
    ]],
    // withWideband
    ["com wideband con wideband with wideband", [
      "painel-chevette-injepro-t3k-t4k-t5k-t3000-t4000-t5000-chevette-1991-1994-joacogelos",
    ]],
    // actuatorGear
    ["engrenagem atuador engranaje actuador actuator gear blend door gear", [
      "grand-cherokee-blend-door-actuator-gear-68214880aa",
      "gear-remplacement-for-heater-air-door-actuator-acdelco-15-74122",
      "ford-mustang-fiesta-a-c-blend-door-actuator-gear-replacement-6r33-19e616-ba",
      "engranaje-del-actuador-de-ventilacion-971542e200-para-kia-sportage-y-hyundai-tuc-joacogelos",
      "engranaje-actuador-aire-acondicionado-ford-fiesta-joacogelos",
    ]],
    // climateActuator
    ["atuador climatização atuador ar condicionado actuador climatizador climate control actuator", [
      "grand-cherokee-blend-door-actuator-gear-68214880aa",
      "gear-remplacement-for-heater-air-door-actuator-acdelco-15-74122",
      "ford-mustang-fiesta-a-c-blend-door-actuator-gear-replacement-6r33-19e616-ba",
      "engranaje-del-actuador-de-ventilacion-971542e200-para-kia-sportage-y-hyundai-tuc-joacogelos",
      "engranaje-actuador-aire-acondicionado-ford-fiesta-joacogelos",
      "citroen-c4-peugeot-307-ds-actuador-climatizador5e2222700-5e2222300-5e2222400",
    ]],
    // gear
    ["engrenagem engranaje gear", [
      "seadoo-tooth-supercharger-gear-wrench-529036025",
      "engranaje-para-hidrolavadora-karcher-k2-5-352-093",
    ]],
    // radioTrim
    ["moldura rádio marco radio radio trim", [
      "soporte-wideband-fueltech-wb-02-nano-para-moldura-radio-volkswagen-gol-g2",
    ]],
    // sideMirror
    ["retrovisor espejo lateral side mirror", [
      "citroen-c4-picasso-side-wing-mirror-inner-tube-bdp1010",
    ]],
    // supportFixed
    ["suporte fixo soporte fijo fixed mount", [
      "suporte-para-wideband-w4-octtane-montagem-fixa-joacogelos",
    ]],
    // toolsHolder
    ["suporte para ferramentas soporte para herramientas tool holder", [
      "soporte-para-herramientas-makita-12v-cxt",
      "makita-18v-holder",
    ]],
    // batteryHolder
    ["suporte bateria suporte pilhas portabatería portapilas battery holder", [
      "milwaukee-m12-battery-holder-joacogelos",
      "soporte-baterias-milwaukee-m18",
      "dewalt-battery-holder-joacogelos",
      "soporte-de-bateria-makita-12v",
    ]],
    // pressureWasher
    ["lavadora lavadora de alta pressão hidrolavadora pressure washer", [
      "karcher-outlet-elbow-part-4-063-914-0",
      "karcher-trigger-c-clip-50371850",
      "montaje-de-accesorios-para-hidrolavadoras-karcher-k2-k3",
      "engranaje-para-hidrolavadora-karcher-k2-5-352-093",
    ]],
    // storageBox
    ["caixa armazenamento caja almacenamiento storage box", [
      "rugged-box-storage",
      "ultra-resistant-screwless-box-storage",
    ]],
    // waterPumpImpeller
    ["rotor bomba água impulsor bomba agua water pump impeller", [
      "seadoo-impeller-impulsor-water-pump-420922801",
    ]],
    // gearShiftCap
    ["tampa alavanca câmbio tapa palanca cambios shifter cap", [
      "johnson-evinrude-323797-0323797-control-box-shift-throttle-lever-cover-1979-81",
    ]],
    // antiImpactThermos
    ["protetor base garrafa térmica protector base termo thermos base protector", [
      "protector-para-la-base-de-termo-stanley-1-4l",
    ]],
    // componentForHinge
    ["dobradiça caja herramientas toolbox hinge caixa ferramentas", [
      "universal-hinges-for-tool-boxes-repair-your-toolbox",
    ]],
    // acElbow
    ["cotovelo codo elbow", [
      "karcher-outlet-elbow-part-4-063-914-0",
    ]],
    // trigger
    ["gatilho gatillo trigger", [
      "karcher-trigger-c-clip-50371850",
    ]],
    // keychain
    ["chaveiro llavero keychain", [
      "keychain-for-johnson-evinrude-outboard-motors-nautical-accessory",
    ]],
    // canards
    ["para-choque paragolpes front bumper", [
      "canards-side-grill-abarth-500-595-front-bumper-prerestyling-restyling-air-vent-o",
    ]],
    // angleGrinder
    ["esmerilhadeira amoladora angle grinder suporte parede wall mount", [
      "angle-grinder-125mm-holder-for-wall",
    ]],
    // roof
    ["teto techo roof", [
      "soporte-de-techo-para-la-antena-starlink-mini-mastil-integrado-uso-exterior",
    ]],
    // tube
    ["tubo caño pipe", [
      "adaptador-starlink-mini-para-cano-directv-soporte-para-starlink-mini",
    ]],
    // sprocketCover
    ["tampa pinhão cubre piñón sprocket cover", [
      "yamaha-yz-150-cubre-pinon",
    ]],
    // supplyCase
    ["caixa fonte bancada caja fuente laboratorio bench power supply case", [
      "caja-para-fuente-de-alimentacion-de-laboratorio-dps3003-o-dps3005-usb-c",
    ]],
    // gearbox
    ["caixa engrenagem caja engranaje gearbox", [
      "caja-velocidad-makita-hp457d-pieza-de-remplazo",
    ]],
    // pushbuttons
    ["botões botão emergência botones botón emergencia emergency buttons", [
      "articulated-mount-for-fueltech-8-button-racing-switch-panel-emergency-stop-but",
    ]],
    // wb02Legacy
    ["nano antigo nano viejo old nano", [
      "fueltech-wideband-nano-wb-o2-mount-bmw-e36-clock-storage-compartment",
      "fueltech-wideband-nano-wb-o2-vent-pod-vw-gol-g1-gol-quadrado",
      "suporte-wideband-nano-wb-o2-fueltech-console-gol-g1-quadrado",
      "suporte-fueltech-wideband-wb-02-nano-chevette-1982-1993",
      "suporte-wideband-nano-wb-02-cinzeiro-gol-g1-painel-satelite",
      "suporte-wideband-nanopro-nano-wb02-cinzeiro-gol-g1-painel-satelite",
      "soporte-de-ventilacion-vw-gol-g3-g4-para-fueltech-wb02-wideband-air-vent-mount-joacogelos",
      "bracket-fueltech-ft-250-350-400-500-bracket-wideband-wb-o2-nano",
      "fueltech-ft-250-350-400-500-bracket-bracket-wideband-wb-o2-nano",
      "support-for-wideband-fueltech-nano-wb-02",
    ]],
    // withVisor
    ["com visor con visor with visor", ["injepro-t5k-wide-t4k-wide-t20k-universal-adjustable-mount-with-sun-visor", "universal-adjustable-octtane-w4-wideband-mount-with-sun-visor", "universal-adjustable-fueltech-wideband-nano-pro-wb-o2-mount-with-sun-visor", "soporte-articulable-racetec-r1000-r750-wideband-con-para-sol", "adjustable-mount-with-sunshade-for-fueltech-ft200-ft250-ft300-ft350"]],
    // golQuadrado
    ["gol g1 gol quadrado", ["suporte-2-manometros-52mm-wideband-nano-pro-nano-v2-fueltech-console-gol-g1-qu", "octtane-w4-o2-wideband-vent-pod-vw-gol-g1-gol-quadrado-air-vent-mount", "fueltech-wideband-nano-wb-o2-vent-pod-vw-gol-g1-gol-quadrado", "fueltech-wideband-nano-pro-vent-pod-vw-gol-g1-compatible-with-wb-o2-nano-v2", "suporte-wideband-nano-wb-o2-fueltech-console-gol-g1-quadrado", "suporte-wideband-nano-pro-fueltech-console-gol-g1-quadrado", "suporte-2-manometros-52mm-wideband-nano-fueltech-console-gol-g1-quadrado", "fueltech-ft250-ft300-ft350-ft400-ft500-nano-nano-pro-ashtray-mount-vw-gol-g1", "suporte-fueltech-ft450-ft550-ft600-cinzeiro-gol-quadrado-wideband-nano-pro-n"]],
    // oldModel
    ["modelo antigo modelo viejo modelo anterior old model", ["mount-for-ecu-master-emu-black-stl-file-for-3d-printing"]],
    // knownFTModels
    ["ft450 ft550 ft600", ["articulated-fueltech-450-550-600-support-dash-bracket-adjustable-bottom-moun"]],
    // knownFT450550
    ["ft450 ft550", ["support-fueltech-450-550-600"]],
    // reinforcedBox
    ["reforçada robusta reforzada rugged reinforced", ["rugged-box-storage"]],
    // noScrews
    ["sem parafusos sin tornillos screwless without screws", ["ultra-resistant-screwless-box-storage"]],
    // pressureWasherAccessories
    ["acessórios accesorios accessories", ["montaje-de-accesorios-para-hidrolavadoras-karcher-k2-k3"]],
    // Terms confirmed on the W4 and pool-parts listings.
    ["octtane", ["wideband-compact-w4-o2-support-ashtray-mount-gol-g1-satellite-panel"]],
    ["horquilha piscina limpa-fundo horqueta pileta limpiafondo pool vacuum fork", ["repuesto-de-mango-horqueta-para-piletas-vulcano"]],
    // Exact kit with separate wideband bracket for both Nano generations.
    ["nano pro nano v2 wb-o2 wb-02 wb o2 wbo2 nano antigo nano viejo old nano visor solar parasol sun visor", ["universal-adjustable-fueltech-ecu-wideband-mount-ft300-ft350-ft400-ft450-ft500-f"]],
    ["coluna de direção columna de dirección steering column",["octtane-w4-wideband-universal-steering-column-mount","fueltech-nano-pro-nano-v2-wb-o2-universal-steering-column-wideband-mount"]],
    ["console central consola central center console",["mount-vw-gol-g3-center-console-fueltech-ft300-ft350-ft400-ft500-ft500-lite-gear"]],
    ["gol bola painel de instrumentos tablero de instrumentos cuadro de instrumentos instrument cluster",["injepro-t3k-t4k-t5k-dashboard-instrument-panel-vw-gol-g2-parati-saveiro"]],
    ["nano antigo nano antiguo nano viejo old nano",["fueltech-nano-pro-nano-v2-wb-o2-universal-steering-column-wideband-mount"]],
  ];
  const searchTermsBySlug = new Map();
  for (const [terms, slugs] of SEARCH_TERMS) {
    for (const slug of slugs) {
      searchTermsBySlug.set(slug, `${searchTermsBySlug.get(slug) || ""} ${terms}`);
    }
  }

  const NEW_LIMIT = 4;
  const newestSlugs = new Set(CATALOG.slice().sort((a, b) => b.d.localeCompare(a.d)).slice(0, NEW_LIMIT).map(p => p.s));
  const state = { lang: "en", chip: "all", query: "", sort: "recent" };
  const $ = s => document.querySelector(s);

  const normalize = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const categoryByKeyword = new Map(Object.entries(CATEGORY_KEYWORDS).flatMap(([category, keywords]) =>
    Object.values(keywords).map(keyword => [normalize(keyword), category])
  ));
  // Normalize only known reference spellings; do not infer car generations
  // or treat every WB-O2 as the original Nano.
  const normalizeSearch = s => normalize(s)
    .replace(/\b([12])[\s-]*din\b/g, "$1din")
    .replace(/\b(?:(?:single|simples?)[\s-]+din|din[\s-]+simples?)\b/g, "1din")
    .replace(/\b(?:(?:double|doble|duplo)[\s-]+din|din[\s-]+(?:double|doble|duplo))\b/g, "2din")
    .replace(/\bwb[\s-]*02\b/g, "wb02")
    .replace(/\bft[\s-]+(\d{3})\b/g, "ft$1")
    .replace(/\badu[\s-]+([57])\b/g, "adu$1")
    .replace(/\b(\d+)[\s-]+mm\b/g, "$1mm");
  const SEARCH_LINK_WORDS = new Set(["de", "do", "da", "del", "para", "for", "the"]);
  const searchIndex = new Map(CATALOG.map(p => [
    p.s, normalizeSearch([(p.s === "painel-chevette-injepro-t3k-t4k-t5k-t3000-t4000-t5000-chevette-1991-1994" ? p.n.replace(/\b(?:without|sem|sin)\s+wideband\b/gi, "") : p.n), p.s, p.b, p.v, p.t, ...["en","es","pt"].map(lang => featured[p.s]?.[lang]?.title ?? ""), featured[p.s]?.tag ?? "", featured[p.s]?.keywords ?? "", searchTermsBySlug.get(p.s) || ""].join(" "))
  ]));
  const t = () => STRINGS[state.lang] || STRINGS.en;

  function chipLabel(chip) {
    if (chip.id === "batch") return batchLabel().toUpperCase();
    if (chip.id === "featured") return headings[state.lang][0];
    if (chip.id === "all") return t().chipAll;
    if (chip.id === "spares") return t().chipSpares;
    if (chip.id === "shop") return t().chipShop;
    return chip.id;
  }

  function filtered() {
    const chip = CHIPS.find(c => c.id === state.chip) || CHIPS[0];
    const raw = normalize(state.query.trim());
    const q = normalizeSearch(raw);
    let items = CATALOG.filter(chip.match);
    if (q) {
      const exact = items.find(p => normalize(p.s) === raw);
      if (exact) return [exact];
      const words = q.split(/\s+/);
      const significant = words.length > 1 ? words.filter(word => !SEARCH_LINK_WORDS.has(word)) : words;
      const terms = (significant.length ? significant : words).map(word => ({ word, category: categoryByKeyword.get(word) }));
      items = items.filter(p => {
        const hay = searchIndex.get(p.s);
        return terms.every(({ word, category }) =>
          (category && p.t === category) ||
          (["suporte", "soporte", "mount"].includes(word) && p.t === "SOPORTES") ||
          ((!category || terms.length > 1) && hay.includes(word))
        );
      });
    }
    const sorters = {
      recent: (a, b) => b.d.localeCompare(a.d),
      "price-asc": (a, b) => a.p - b.p,
      "price-desc": (a, b) => b.p - a.p,
      name: (a, b) => a.n.localeCompare(b.n, undefined, { sensitivity: "base" })
    };
    return items.slice().sort(sorters[state.sort] || sorters.recent);
  }

  function isNew(p) {
    return newestSlugs.has(p.s);
  }

  function cardHTML(p) {
    const s = t();
    const label = [p.b, s.types[p.t] || p.t].filter(Boolean).join(" · ");
    const card = featured[p.s];
    if (card) {
      const { title, path } = card[state.lang];
      const href = assetPrefix + path;
      return `<article class="cat-card has-detail">
        <a class="cat-img" href="${href}">
          ${isNew(p) ? `<span class="cat-badge">${s.isNew}</span>` : ""}
          <span class="cat-photos">${s.photos(card.count)}</span>
          <img src="${assetPrefix}${card.img}" alt="${title}" loading="lazy">
        </a>
        <div class="cat-body">
          <small>${label}</small>
          <h3><a href="${href}">${title}</a></h3>
          <div class="cat-meta">${card.tag}</div>
          <div class="cat-foot"><span class="cat-price"><i></i>US$ ${p.p}</span>
            <a class="cat-cta view-detail" href="${href}">${headings[state.lang][2]} <svg width="12" height="12" viewBox="0 0 16 16" style="vertical-align:middle" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M1 8h13M9 3l5 5-5 5"/></svg></a>
          </div>
          <a class="cat-cta buy-direct" href="${p.u}" target="_blank" rel="noopener noreferrer">${s.cta} <svg width="12" height="12" viewBox="0 0 16 16" style="vertical-align:middle" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 13 13 3M4 3h9v9"/></svg></a>
        </div>
      </article>`;
    }
    const price = p.p > 0
      ? `<span class="cat-price"><i></i>$${p.p.toFixed(2)}</span>`
      : `<span class="cat-price free">${s.free}</span>`;
    const cta = p.p > 0 ? s.cta : s.ctaFree;
    return `<article class="cat-card">
      <a class="cat-img" href="${p.u}" target="_blank" rel="noreferrer">
        ${isNew(p) ? `<span class="cat-badge">${s.isNew}</span>` : ""}
        <span class="cat-photos">${s.photos(p.g)}</span>
        <img src="${assetPrefix}${p.img}" alt="${p.n.replace(/"/g, "&quot;")}" loading="lazy">
      </a>
      <div class="cat-body">
        <small>${label}</small>
        <h3>${p.n}</h3>
        <div class="cat-meta">${p.v || " "}</div>
        <div class="cat-foot">${price}<a class="cat-cta" href="${p.u}" target="_blank" rel="noreferrer">${cta} »</a></div>
      </div>
    </article>`;
  }

  function renderChips() {
    $("#cat-chips").innerHTML = CHIPS.map(chip => {
      const n = CATALOG.filter(chip.match).length;
      return `<button type="button" class="cat-chip${state.chip === chip.id ? " on" : ""}" data-chip="${chip.id}" aria-pressed="${state.chip === chip.id}">${chipLabel(chip)} <b>${n}</b></button>`;
    }).join("");
    document.querySelectorAll(".cat-chip").forEach(b => b.addEventListener("click", () => {
      const wasFeatured = ["batch", "featured"].includes(state.chip);
      state.chip = b.dataset.chip;
      if (wasFeatured || ["batch", "featured"].includes(state.chip)) {
        const url = new URL(location.href);
        if (state.chip === "featured") url.searchParams.set("destacados", "1");
        else url.searchParams.delete("destacados");
        if (state.chip === "batch") url.searchParams.set("tanda", String(batch));
        else url.searchParams.delete("tanda");
        history.replaceState(history.state, "", url);
      }
      render();
    }));
  }

  function renderStatics() {
    const s = t();
    document.title = s.title;
    $('meta[name="description"]').content = s.description;
    $("#cat-eyebrow-text").textContent = s.eyebrow;
    $("#cat-title").innerHTML = `${CATALOG.length} ${s.heading[0]}<br>${s.heading[1]}`;
    $("#cat-intro").textContent = s.intro;
    const selected = ["batch", "featured"].includes(state.chip);
    $(".cat-section").classList.toggle("is-featured", selected);
    if (selected) {
      $("#cat-title").textContent = state.chip === "batch" ? batchLabel() : headings[state.lang][1];
      $("#cat-intro").textContent = headings[state.lang][3];
    }
    $("#cat-search").placeholder = s.searchPlaceholder;
    $("#cat-search").setAttribute("aria-label", s.searchLabel);
    $("#cat-sort").setAttribute("aria-label", s.sortAria);
    $("#cat-chips").setAttribute("aria-label", s.filtersAria);
    $("#cat-sort-label").textContent = s.sortLabel;
    document.querySelectorAll("#cat-sort option").forEach(o => { o.textContent = s.sort[o.value]; });
    $("#cat-empty-cta").firstChild.textContent = s.emptyCta + " ";
    $("#cat-empty-cta").href = `https://wa.me/5493512147683?text=${encodeURIComponent(s.whatsappMsg)}`;
    $("#cat-empty-clear").firstChild.textContent = s.emptyClear + " ";
  }

  function render() {
    const s = t();
    // Keep each history entry independent, including when the browser rebuilds the page.
    const { query, chip, sort } = state;
    try {
      history.replaceState({ ...history.state, catalog: { query, chip, sort, batch } }, "");
    } catch { /* Browsers may throttle history writes during rapid input. */ }
    const items = filtered();
    renderStatics();
    renderChips();
    $("#cat-count").textContent = s.count(items.length, CATALOG.length);
    $("#cat-grid").innerHTML = items.map(cardHTML).join("");
    const empty = items.length === 0;
    $("#cat-empty").hidden = !empty;
    $("#cat-grid").hidden = empty;
    $("#cat-count").hidden = empty;
    if (empty) {
      $("#cat-empty-title").textContent = s.emptyTitle(state.query.trim());
      $("#cat-empty-text").textContent = s.emptyText;
    }
  }

  function setSearchQuery(input, query) {
    const category = categoryByKeyword.get(normalize(query.trim()));
    input.value = CATEGORY_KEYWORDS[category]?.[state.lang] ?? query;
    state.query = input.value;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    if (hasFeatured && params.get("destacados") === "1") state.chip = "featured";
    if (hasBatch) state.chip = "batch";
    try { state.lang = ["en", "es", "pt"].includes(localStorage.getItem("jg3d-language")) ? localStorage.getItem("jg3d-language") : "en"; } catch { /* file:// */ }
    const search = $("#cat-search");
    const saved = history.state?.catalog ?? returning;
    const sort = $("#cat-sort");
    if (CHIPS.some(c => c.id === saved?.chip)) state.chip = saved.chip;
    if ([...sort.options].some(o => o.value === saved?.sort)) state.sort = saved.sort;
    sort.value = state.sort;
    const query = saved?.query ?? params.get("q") ?? "";
    setSearchQuery(search, query);
    // i18n.js ya maneja nav/menú; acá solo reaccionamos para re-renderizar los textos del catálogo
    document.querySelectorAll("[data-language]").forEach(b => b.addEventListener("click", () => {
      state.lang = b.dataset.language;
      try { localStorage.setItem('jg3d-language-confirmed-v1', '1'); } catch { /* Private browsing */ }
      setSearchQuery(search, state.query);
      render();
    }));
    search.addEventListener("input", () => { state.query = search.value; render(); });
    sort.addEventListener("change", e => { state.sort = e.target.value; render(); });
    $("#cat-empty-clear").addEventListener("click", e => {
      e.preventDefault();
      if (!["batch", "featured"].includes(state.chip)) state.chip = "all";
      setSearchQuery(search, "");
      render();
    });
    $("#cat-grid").addEventListener("click", event => {
      const link = event.target.closest("a");
      if (!link || link.origin !== location.origin || event.metaKey || event.ctrlKey || event.shiftKey) return;
      try {
        sessionStorage.setItem(returnKey, JSON.stringify({
          product: link.href, query: state.query, chip: state.chip, sort: state.sort,
          batch: state.chip === "batch" ? batch : 0, y: window.scrollY
        }));
      } catch { /* Browser Back still uses history.state. */ }
    });
    render();
    if (returning) window.scrollTo({ top: returning.y, behavior: "instant" });
  });
})();
