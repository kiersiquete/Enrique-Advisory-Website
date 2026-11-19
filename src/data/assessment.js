export const LANGUAGES = {
  en: {
    code: "en",
    short: "EN",
    name: "English"
  },
  es: {
    code: "es",
    short: "ES",
    name: "Español"
  }
};

export const UNKNOWN_ANSWER = "unknown";

export const PHONE_COUNTRY_OPTIONS = [
  { id: "af", countryCode: "AF", dialCode: "+93" },
  { id: "al", countryCode: "AL", dialCode: "+355" },
  { id: "dz", countryCode: "DZ", dialCode: "+213" },
  { id: "as", countryCode: "AS", dialCode: "+1-684" },
  { id: "ad", countryCode: "AD", dialCode: "+376" },
  { id: "ao", countryCode: "AO", dialCode: "+244" },
  { id: "ai", countryCode: "AI", dialCode: "+1-264" },
  { id: "ag", countryCode: "AG", dialCode: "+1-268" },
  { id: "ar", countryCode: "AR", dialCode: "+54" },
  { id: "am", countryCode: "AM", dialCode: "+374" },
  { id: "aw", countryCode: "AW", dialCode: "+297" },
  { id: "au", countryCode: "AU", dialCode: "+61" },
  { id: "at", countryCode: "AT", dialCode: "+43" },
  { id: "az", countryCode: "AZ", dialCode: "+994" },
  { id: "bs", countryCode: "BS", dialCode: "+1-242" },
  { id: "bh", countryCode: "BH", dialCode: "+973" },
  { id: "bd", countryCode: "BD", dialCode: "+880" },
  { id: "bb", countryCode: "BB", dialCode: "+1-246" },
  { id: "by", countryCode: "BY", dialCode: "+375" },
  { id: "be", countryCode: "BE", dialCode: "+32" },
  { id: "bz", countryCode: "BZ", dialCode: "+501" },
  { id: "bj", countryCode: "BJ", dialCode: "+229" },
  { id: "bm", countryCode: "BM", dialCode: "+1-441" },
  { id: "bt", countryCode: "BT", dialCode: "+975" },
  { id: "bo", countryCode: "BO", dialCode: "+591" },
  { id: "ba", countryCode: "BA", dialCode: "+387" },
  { id: "bw", countryCode: "BW", dialCode: "+267" },
  { id: "br", countryCode: "BR", dialCode: "+55" },
  { id: "io", countryCode: "IO", dialCode: "+246" },
  { id: "vg", countryCode: "VG", dialCode: "+1-284" },
  { id: "bn", countryCode: "BN", dialCode: "+673" },
  { id: "bg", countryCode: "BG", dialCode: "+359" },
  { id: "bf", countryCode: "BF", dialCode: "+226" },
  { id: "bi", countryCode: "BI", dialCode: "+257" },
  { id: "kh", countryCode: "KH", dialCode: "+855" },
  { id: "cm", countryCode: "CM", dialCode: "+237" },
  { id: "ca", countryCode: "CA", dialCode: "+1", phonePlaceholder: "(416) 123-4567", minDigits: 10 },
  { id: "cv", countryCode: "CV", dialCode: "+238" },
  { id: "bq", countryCode: "BQ", dialCode: "+599" },
  { id: "ky", countryCode: "KY", dialCode: "+1-345" },
  { id: "cf", countryCode: "CF", dialCode: "+236" },
  { id: "td", countryCode: "TD", dialCode: "+235" },
  { id: "cl", countryCode: "CL", dialCode: "+56" },
  { id: "cn", countryCode: "CN", dialCode: "+86" },
  { id: "cx", countryCode: "CX", dialCode: "+61" },
  { id: "cc", countryCode: "CC", dialCode: "+61" },
  { id: "co", countryCode: "CO", dialCode: "+57", phonePlaceholder: "300 123 4567", minDigits: 10 },
  { id: "km", countryCode: "KM", dialCode: "+269" },
  { id: "cg", countryCode: "CG", dialCode: "+242" },
  { id: "cd", countryCode: "CD", dialCode: "+243" },
  { id: "ck", countryCode: "CK", dialCode: "+682" },
  { id: "cr", countryCode: "CR", dialCode: "+506" },
  { id: "ci", countryCode: "CI", dialCode: "+225" },
  { id: "hr", countryCode: "HR", dialCode: "+385" },
  { id: "cu", countryCode: "CU", dialCode: "+53" },
  { id: "cw", countryCode: "CW", dialCode: "+599" },
  { id: "cy", countryCode: "CY", dialCode: "+357" },
  { id: "cz", countryCode: "CZ", dialCode: "+420" },
  { id: "dk", countryCode: "DK", dialCode: "+45" },
  { id: "dj", countryCode: "DJ", dialCode: "+253" },
  { id: "dm", countryCode: "DM", dialCode: "+1-767" },
  { id: "do", countryCode: "DO", dialCode: "+1-809" },
  { id: "ec", countryCode: "EC", dialCode: "+593" },
  { id: "eg", countryCode: "EG", dialCode: "+20" },
  { id: "sv", countryCode: "SV", dialCode: "+503" },
  { id: "gq", countryCode: "GQ", dialCode: "+240" },
  { id: "er", countryCode: "ER", dialCode: "+291" },
  { id: "ee", countryCode: "EE", dialCode: "+372" },
  { id: "sz", countryCode: "SZ", dialCode: "+268" },
  { id: "et", countryCode: "ET", dialCode: "+251" },
  { id: "fk", countryCode: "FK", dialCode: "+500" },
  { id: "fo", countryCode: "FO", dialCode: "+298" },
  { id: "fj", countryCode: "FJ", dialCode: "+679" },
  { id: "fi", countryCode: "FI", dialCode: "+358" },
  { id: "fr", countryCode: "FR", dialCode: "+33" },
  { id: "gf", countryCode: "GF", dialCode: "+594" },
  { id: "pf", countryCode: "PF", dialCode: "+689" },
  { id: "ga", countryCode: "GA", dialCode: "+241" },
  { id: "gm", countryCode: "GM", dialCode: "+220" },
  { id: "ge", countryCode: "GE", dialCode: "+995" },
  { id: "de", countryCode: "DE", dialCode: "+49" },
  { id: "gh", countryCode: "GH", dialCode: "+233" },
  { id: "gi", countryCode: "GI", dialCode: "+350" },
  { id: "gr", countryCode: "GR", dialCode: "+30" },
  { id: "gl", countryCode: "GL", dialCode: "+299" },
  { id: "gd", countryCode: "GD", dialCode: "+1-473" },
  { id: "gp", countryCode: "GP", dialCode: "+590" },
  { id: "gu", countryCode: "GU", dialCode: "+1-671" },
  { id: "gt", countryCode: "GT", dialCode: "+502" },
  { id: "gg", countryCode: "GG", dialCode: "+44-1481" },
  { id: "gn", countryCode: "GN", dialCode: "+224" },
  { id: "gw", countryCode: "GW", dialCode: "+245" },
  { id: "gy", countryCode: "GY", dialCode: "+592" },
  { id: "ht", countryCode: "HT", dialCode: "+509" },
  { id: "hn", countryCode: "HN", dialCode: "+504" },
  { id: "hk", countryCode: "HK", dialCode: "+852" },
  { id: "hu", countryCode: "HU", dialCode: "+36" },
  { id: "is", countryCode: "IS", dialCode: "+354" },
  { id: "in", countryCode: "IN", dialCode: "+91" },
  { id: "id", countryCode: "ID", dialCode: "+62" },
  { id: "ir", countryCode: "IR", dialCode: "+98" },
  { id: "iq", countryCode: "IQ", dialCode: "+964" },
  { id: "ie", countryCode: "IE", dialCode: "+353" },
  { id: "im", countryCode: "IM", dialCode: "+44-1624" },
  { id: "il", countryCode: "IL", dialCode: "+972" },
  { id: "it", countryCode: "IT", dialCode: "+39" },
  { id: "jm", countryCode: "JM", dialCode: "+1-876" },
  { id: "jp", countryCode: "JP", dialCode: "+81" },
  { id: "je", countryCode: "JE", dialCode: "+44-1534" },
  { id: "jo", countryCode: "JO", dialCode: "+962" },
  { id: "kz", countryCode: "KZ", dialCode: "+7" },
  { id: "ke", countryCode: "KE", dialCode: "+254" },
  { id: "ki", countryCode: "KI", dialCode: "+686" },
  { id: "xk", countryCode: "XK", dialCode: "+383" },
  { id: "kw", countryCode: "KW", dialCode: "+965" },
  { id: "kg", countryCode: "KG", dialCode: "+996" },
  { id: "la", countryCode: "LA", dialCode: "+856" },
  { id: "lv", countryCode: "LV", dialCode: "+371" },
  { id: "lb", countryCode: "LB", dialCode: "+961" },
  { id: "ls", countryCode: "LS", dialCode: "+266" },
  { id: "lr", countryCode: "LR", dialCode: "+231" },
  { id: "ly", countryCode: "LY", dialCode: "+218" },
  { id: "li", countryCode: "LI", dialCode: "+423" },
  { id: "lt", countryCode: "LT", dialCode: "+370" },
  { id: "lu", countryCode: "LU", dialCode: "+352" },
  { id: "mo", countryCode: "MO", dialCode: "+853" },
  { id: "mg", countryCode: "MG", dialCode: "+261" },
  { id: "mw", countryCode: "MW", dialCode: "+265" },
  { id: "my", countryCode: "MY", dialCode: "+60" },
  { id: "mv", countryCode: "MV", dialCode: "+960" },
  { id: "ml", countryCode: "ML", dialCode: "+223" },
  { id: "mt", countryCode: "MT", dialCode: "+356" },
  { id: "mh", countryCode: "MH", dialCode: "+692" },
  { id: "mq", countryCode: "MQ", dialCode: "+596" },
  { id: "mr", countryCode: "MR", dialCode: "+222" },
  { id: "mu", countryCode: "MU", dialCode: "+230" },
  { id: "yt", countryCode: "YT", dialCode: "+262" },
  { id: "mx", countryCode: "MX", dialCode: "+52", phonePlaceholder: "55 1234 5678", minDigits: 10 },
  { id: "fm", countryCode: "FM", dialCode: "+691" },
  { id: "md", countryCode: "MD", dialCode: "+373" },
  { id: "mc", countryCode: "MC", dialCode: "+377" },
  { id: "mn", countryCode: "MN", dialCode: "+976" },
  { id: "me", countryCode: "ME", dialCode: "+382" },
  { id: "ms", countryCode: "MS", dialCode: "+1-664" },
  { id: "ma", countryCode: "MA", dialCode: "+212" },
  { id: "mz", countryCode: "MZ", dialCode: "+258" },
  { id: "mm", countryCode: "MM", dialCode: "+95" },
  { id: "na", countryCode: "NA", dialCode: "+264" },
  { id: "nr", countryCode: "NR", dialCode: "+674" },
  { id: "np", countryCode: "NP", dialCode: "+977" },
  { id: "nl", countryCode: "NL", dialCode: "+31" },
  { id: "nc", countryCode: "NC", dialCode: "+687" },
  { id: "nz", countryCode: "NZ", dialCode: "+64" },
  { id: "ni", countryCode: "NI", dialCode: "+505" },
  { id: "ne", countryCode: "NE", dialCode: "+227" },
  { id: "ng", countryCode: "NG", dialCode: "+234" },
  { id: "nu", countryCode: "NU", dialCode: "+683" },
  { id: "nf", countryCode: "NF", dialCode: "+672" },
  { id: "kp", countryCode: "KP", dialCode: "+850" },
  { id: "mk", countryCode: "MK", dialCode: "+389" },
  { id: "mp", countryCode: "MP", dialCode: "+1-670" },
  { id: "no", countryCode: "NO", dialCode: "+47" },
  { id: "om", countryCode: "OM", dialCode: "+968" },
  { id: "pk", countryCode: "PK", dialCode: "+92" },
  { id: "pw", countryCode: "PW", dialCode: "+680" },
  { id: "ps", countryCode: "PS", dialCode: "+970" },
  { id: "pa", countryCode: "PA", dialCode: "+507" },
  { id: "pg", countryCode: "PG", dialCode: "+675" },
  { id: "py", countryCode: "PY", dialCode: "+595" },
  { id: "pe", countryCode: "PE", dialCode: "+51" },
  { id: "ph", countryCode: "PH", dialCode: "+63", phonePlaceholder: "999 123 4567", minDigits: 10, maxDigits: 10, localPrefixes: ["9"] },
  { id: "pl", countryCode: "PL", dialCode: "+48" },
  { id: "pt", countryCode: "PT", dialCode: "+351" },
  { id: "pr", countryCode: "PR", dialCode: "+1-787" },
  { id: "qa", countryCode: "QA", dialCode: "+974" },
  { id: "re", countryCode: "RE", dialCode: "+262" },
  { id: "ro", countryCode: "RO", dialCode: "+40" },
  { id: "ru", countryCode: "RU", dialCode: "+7" },
  { id: "rw", countryCode: "RW", dialCode: "+250" },
  { id: "bl", countryCode: "BL", dialCode: "+590" },
  { id: "sh", countryCode: "SH", dialCode: "+290" },
  { id: "kn", countryCode: "KN", dialCode: "+1-869" },
  { id: "lc", countryCode: "LC", dialCode: "+1-758" },
  { id: "mf", countryCode: "MF", dialCode: "+590" },
  { id: "pm", countryCode: "PM", dialCode: "+508" },
  { id: "vc", countryCode: "VC", dialCode: "+1-784" },
  { id: "ws", countryCode: "WS", dialCode: "+685" },
  { id: "sm", countryCode: "SM", dialCode: "+378" },
  { id: "st", countryCode: "ST", dialCode: "+239" },
  { id: "sa", countryCode: "SA", dialCode: "+966" },
  { id: "sn", countryCode: "SN", dialCode: "+221" },
  { id: "rs", countryCode: "RS", dialCode: "+381" },
  { id: "sc", countryCode: "SC", dialCode: "+248" },
  { id: "sl", countryCode: "SL", dialCode: "+232" },
  { id: "sg", countryCode: "SG", dialCode: "+65" },
  { id: "sx", countryCode: "SX", dialCode: "+1-721" },
  { id: "sk", countryCode: "SK", dialCode: "+421" },
  { id: "si", countryCode: "SI", dialCode: "+386" },
  { id: "sb", countryCode: "SB", dialCode: "+677" },
  { id: "so", countryCode: "SO", dialCode: "+252" },
  { id: "za", countryCode: "ZA", dialCode: "+27" },
  { id: "kr", countryCode: "KR", dialCode: "+82" },
  { id: "ss", countryCode: "SS", dialCode: "+211" },
  { id: "es", countryCode: "ES", dialCode: "+34", phonePlaceholder: "612 345 678", minDigits: 9 },
  { id: "lk", countryCode: "LK", dialCode: "+94" },
  { id: "sd", countryCode: "SD", dialCode: "+249" },
  { id: "sr", countryCode: "SR", dialCode: "+597" },
  { id: "sj", countryCode: "SJ", dialCode: "+47" },
  { id: "se", countryCode: "SE", dialCode: "+46" },
  { id: "ch", countryCode: "CH", dialCode: "+41" },
  { id: "sy", countryCode: "SY", dialCode: "+963" },
  { id: "tw", countryCode: "TW", dialCode: "+886" },
  { id: "tj", countryCode: "TJ", dialCode: "+992" },
  { id: "tz", countryCode: "TZ", dialCode: "+255" },
  { id: "th", countryCode: "TH", dialCode: "+66" },
  { id: "tl", countryCode: "TL", dialCode: "+670" },
  { id: "tg", countryCode: "TG", dialCode: "+228" },
  { id: "tk", countryCode: "TK", dialCode: "+690" },
  { id: "to", countryCode: "TO", dialCode: "+676" },
  { id: "tt", countryCode: "TT", dialCode: "+1-868" },
  { id: "tn", countryCode: "TN", dialCode: "+216" },
  { id: "tr", countryCode: "TR", dialCode: "+90" },
  { id: "tm", countryCode: "TM", dialCode: "+993" },
  { id: "tc", countryCode: "TC", dialCode: "+1-649" },
  { id: "tv", countryCode: "TV", dialCode: "+688" },
  { id: "vi", countryCode: "VI", dialCode: "+1-340" },
  { id: "ug", countryCode: "UG", dialCode: "+256" },
  { id: "ua", countryCode: "UA", dialCode: "+380" },
  { id: "ae", countryCode: "AE", dialCode: "+971" },
  { id: "gb", countryCode: "GB", dialCode: "+44" },
  { id: "us", countryCode: "US", dialCode: "+1", phonePlaceholder: "(555) 123-4567", minDigits: 10 },
  { id: "uy", countryCode: "UY", dialCode: "+598" },
  { id: "uz", countryCode: "UZ", dialCode: "+998" },
  { id: "vu", countryCode: "VU", dialCode: "+678" },
  { id: "va", countryCode: "VA", dialCode: "+39-06" },
  { id: "ve", countryCode: "VE", dialCode: "+58" },
  { id: "vn", countryCode: "VN", dialCode: "+84" },
  { id: "wf", countryCode: "WF", dialCode: "+681" },
  { id: "eh", countryCode: "EH", dialCode: "+212" },
  { id: "ye", countryCode: "YE", dialCode: "+967" },
  { id: "zm", countryCode: "ZM", dialCode: "+260" },
  { id: "zw", countryCode: "ZW", dialCode: "+263" }
];

export const PILLARS = [
  {
    id: "vision",
    labels: {
      en: "Family Vision, Values & Purpose",
      es: "Visión, valores y propósito familiar"
    },
    shortLabels: {
      en: "Vision",
      es: "Visión"
    },
    descriptions: {
      en: "Shared direction, purpose, and values that shape decisions.",
      es: "Dirección, propósito y valores compartidos que orientan las decisiones."
    }
  },
  {
    id: "constitution",
    labels: {
      en: "Family Constitution / Protocol",
      es: "Constitución / protocolo familiar"
    },
    shortLabels: {
      en: "Protocol",
      es: "Protocolo"
    },
    descriptions: {
      en: "Agreed rules for how the family relates to the business.",
      es: "Reglas acordadas sobre cómo la familia se relaciona con la empresa."
    }
  },
  {
    id: "family-governance",
    labels: {
      en: "Family Decision-Making Forums",
      es: "Espacios de decisión familiar"
    },
    shortLabels: {
      en: "Family forums",
      es: "Espacios familiares"
    },
    descriptions: {
      en: "Spaces for family dialogue, decisions, and follow-up.",
      es: "Espacios para conversar, decidir y dar seguimiento a temas familiares."
    }
  },
  {
    id: "ownership",
    labels: {
      en: "Ownership Decisions",
      es: "Decisiones de propiedad"
    },
    shortLabels: {
      en: "Ownership",
      es: "Propiedad"
    },
    descriptions: {
      en: "Rights, responsibilities, information, and shareholder continuity.",
      es: "Derechos, responsabilidades, información y continuidad accionarial."
    }
  },
  {
    id: "board",
    labels: {
      en: "Board Roles & Decisions",
      es: "Responsabilidades y decisiones del consejo"
    },
    shortLabels: {
      en: "Board",
      es: "Consejo"
    },
    descriptions: {
      en: "Formal oversight of strategy, risk, leadership, and decisions.",
      es: "Supervisión formal de estrategia, riesgos, liderazgo y acuerdos."
    }
  },
  {
    id: "management",
    labels: {
      en: "Management Roles & Structure",
      es: "Responsabilidades y estructura de gestión"
    },
    shortLabels: {
      en: "Management",
      es: "Gestión"
    },
    descriptions: {
      en: "Clear roles, authority, performance, and succession practices.",
      es: "Responsabilidades claras, autoridad, desempeño y prácticas de sucesión."
    }
  },
  {
    id: "next-generation",
    labels: {
      en: "Next Generation Development",
      es: "Desarrollo de las nuevas generaciones"
    },
    shortLabels: {
      en: "Next gen",
      es: "Nuevas generaciones"
    },
    descriptions: {
      en: "Preparation of future owners, leaders, and stewards.",
      es: "Preparación de futuros propietarios, líderes y custodios del legado."
    }
  },
  {
    id: "harmony",
    labels: {
      en: "Family Harmony, Conflict & Legacy",
      es: "Armonía familiar, conflicto y legado"
    },
    shortLabels: {
      en: "Harmony",
      es: "Armonía"
    },
    descriptions: {
      en: "Trust, difficult conversations, shared story, and long-term legacy.",
      es: "Confianza, conversaciones difíciles, historia compartida y legado."
    }
  }
];

const fullEn = {
  vision: [
    "Our family has clearly defined values that guide business decisions.",
    "We share a long-term vision for the future of the family business.",
    "There is clarity about the purpose of the business beyond generating profits.",
    "Family values are reflected in how decisions are made.",
    "The family has discussed its long-term intent for the business.",
    "We agree on what should remain constant as the business evolves."
  ],
  constitution: [
    "We have clear and documented family rules.",
    "Rules were agreed on collaboratively.",
    "There are policies for entry and exit of family members.",
    "There are clear criteria for leadership roles.",
    "The family protocol is reviewed periodically.",
    "Family rules are accessible and understood by relevant family members."
  ],
  "family-governance": [
    "There is an active Family Council.",
    "Meetings have agendas and follow-up.",
    "There is multigenerational representation.",
    "Family and business topics are clearly separated.",
    "Decisions are documented.",
    "Family meetings create enough space for listening and participation."
  ],
  ownership: [
    "Shareholders receive clear and timely information.",
    "There are rules for share transfers.",
    "Formal shareholder meetings are held.",
    "Shareholder rights and responsibilities are clear.",
    "There is an orderly liquidity mechanism.",
    "Owners have a shared view of dividends, reinvestment, and growth expectations."
  ],
  board: [
    "There is a formal Board of Directors.",
    "The board includes independent directors.",
    "The board evaluates the CEO regularly.",
    "Risk and long-term strategy are reviewed.",
    "Board resolutions are followed up.",
    "The board has clear boundaries between oversight and management."
  ],
  management: [
    "Roles are assigned based on merit.",
    "There are job descriptions and KPIs.",
    "There is a clear plan for leadership succession.",
    "The family respects management authority.",
    "Management is comparable to non-family firms.",
    "Performance conversations are handled with clear criteria rather than family status."
  ],
  "next-generation": [
    "The next generation receives structured development.",
    "External experience is encouraged before joining.",
    "Next generation members participate in strategic discussions.",
    "There are mentoring programs.",
    "There is clarity about their future role as owners or leaders.",
    "Next generation members understand the responsibilities that come with ownership.",
    "There are learning spaces where the next generation can ask questions safely."
  ],
  harmony: [
    "Conflicts are managed constructively.",
    "We can openly discuss difficult topics.",
    "There is trust among family members.",
    "The family legacy and story are shared.",
    "The family has reflected on the kind of legacy it wants to leave.",
    "There are agreed ways to address disagreements before they become personal.",
    "The family actively protects relationships while making business decisions."
  ]
};

const fullEs = {
  vision: [
    "Nuestra familia tiene valores claramente definidos que guían las decisiones del negocio.",
    "Compartimos una visión de largo plazo sobre el futuro de la empresa familiar.",
    "Existe claridad sobre el propósito de la empresa más allá de generar utilidades.",
    "Los valores familiares se reflejan en la forma en que se toman decisiones.",
    "La familia ha discutido su intención de largo plazo con el negocio.",
    "Estamos de acuerdo sobre aquello que debe permanecer constante mientras la empresa evoluciona."
  ],
  constitution: [
    "Contamos con reglas familiares claras y documentadas.",
    "Las reglas fueron acordadas de forma participativa.",
    "Existen políticas de entrada y salida de familiares.",
    "Hay criterios claros para ocupar posiciones de liderazgo.",
    "El protocolo familiar se revisa periódicamente.",
    "Las reglas familiares son accesibles y comprendidas por los familiares relevantes."
  ],
  "family-governance": [
    "Existe un consejo de familia activo.",
    "Las reuniones tienen agenda y seguimiento.",
    "Hay representación multigeneracional.",
    "Los temas familiares y empresariales están claramente separados.",
    "Las decisiones se documentan.",
    "Las reuniones familiares crean espacio suficiente para escuchar y participar."
  ],
  ownership: [
    "Los accionistas reciben información clara y oportuna.",
    "Existen reglas sobre transferencia de acciones.",
    "Se celebran asambleas formales de accionistas.",
    "Están claros los derechos y responsabilidades del accionista.",
    "Existe un mecanismo de liquidez ordenado.",
    "Los propietarios comparten una visión sobre dividendos, reinversión y expectativas de crecimiento."
  ],
  board: [
    "Existe un consejo de administración formal.",
    "El consejo incluye consejeros independientes.",
    "El consejo evalúa al CEO periódicamente.",
    "Se revisan riesgos y estrategia de largo plazo.",
    "Se da seguimiento a los acuerdos del consejo.",
    "El consejo tiene límites claros entre supervisión y gestión."
  ],
  management: [
    "Las responsabilidades se asignan con base en mérito.",
    "Existen descripciones de puesto y KPIs.",
    "Hay un plan claro para la sucesión del liderazgo.",
    "La familia respeta la autoridad de la dirección.",
    "La gestión es comparable a empresas no familiares.",
    "Las conversaciones de desempeño se manejan con criterios claros y no por estatus familiar."
  ],
  "next-generation": [
    "Las nuevas generaciones reciben formación estructurada.",
    "Se fomenta experiencia externa antes de integrarse.",
    "Los integrantes de las nuevas generaciones participan en conversaciones estratégicas.",
    "Existen programas de mentoría.",
    "Hay claridad sobre sus futuras responsabilidades como propietarios o líderes.",
    "Las nuevas generaciones entienden las responsabilidades que acompañan a la propiedad.",
    "Existen espacios de aprendizaje donde las nuevas generaciones pueden hacer preguntas con confianza."
  ],
  harmony: [
    "Los conflictos se gestionan de forma constructiva.",
    "Podemos hablar de temas difíciles abiertamente.",
    "Existe confianza entre los miembros de la familia.",
    "El legado y la historia familiar se comparten.",
    "La familia ha reflexionado sobre el tipo de legado que quiere dejar.",
    "Existen formas acordadas para abordar desacuerdos antes de que se vuelvan personales.",
    "La familia cuida activamente las relaciones mientras toma decisiones empresariales."
  ]
};

const makeFullQuestions = (language, source) =>
  PILLARS.flatMap((pillar) =>
    source[pillar.id].map((text, index) => ({
      id: `${language}-full-${pillar.id}-${index + 1}`,
      mode: "full",
      pillarId: pillar.id,
      number: index + 1,
      text
    }))
  );

export const FULL_QUESTIONS = {
  en: makeFullQuestions("en", fullEn),
  es: makeFullQuestions("es", fullEs)
};

export const STAGES = [
  {
    id: "foundational",
    min: 0,
    max: 25,
    level: {
      en: "Level 1",
      es: "Nivel 1"
    },
    labels: {
      en: "Foundational",
      es: "Fundacional"
    },
    descriptions: {
      en: "How the family makes decisions is mostly informal and depends on key individuals. Many rules remain understood rather than shared.",
      es: "La forma en que la familia toma decisiones es principalmente informal y depende de personas clave. Muchas reglas se sobreentienden en lugar de compartirse."
    },
    reflections: {
      en: "This result shows a family business where trust, habit, and individual leadership still carry many decisions. That is common when relationships are close. This is a useful moment to name what should stay informal and what now needs to be clear to everyone.",
      es: "Este resultado muestra una empresa familiar donde la confianza, la costumbre y el liderazgo individual todavía sostienen muchas decisiones. Es algo común cuando las relaciones son cercanas. Este es un buen momento para definir qué puede seguir siendo informal y qué necesita quedar claro para todos."
    },
    whatCanDo: {
      en: [
        "Clarify shared values and purpose",
        "Create regular family discussion spaces",
        "Begin documenting basic rules"
      ],
      es: [
        "Clarificar valores y propósito compartido",
        "Crear espacios regulares de conversación familiar",
        "Empezar a documentar reglas básicas"
      ]
    }
  },
  {
    id: "emerging",
    min: 26,
    max: 50,
    level: {
      en: "Level 2",
      es: "Nivel 2"
    },
    labels: {
      en: "Emerging",
      es: "En desarrollo"
    },
    descriptions: {
      en: "Early structures exist, but implementation is inconsistent. The family recognizes the need for more clarity and structure.",
      es: "Existen estructuras iniciales, pero se aplican de manera inconsistente. La familia reconoce que necesita mayor claridad y estructura."
    },
    reflections: {
      en: "This result suggests that the family has already begun to create structure, even if some practices still depend on timing, personalities, or informal agreements. The opportunity now is to make those early agreements easier to understand, repeat, and sustain across generations.",
      es: "Este resultado sugiere que la familia ya empezó a crear estructura, aunque algunas prácticas todavía dependen del momento, de las personas o de acuerdos informales. La oportunidad ahora es hacer que esos acuerdos iniciales sean más fáciles de entender, repetir y sostener entre generaciones."
    },
    whatCanDo: {
      en: [
        "Formalize existing rules",
        "Clarify roles and expectations",
        "Begin structured succession discussions"
      ],
      es: [
        "Formalizar reglas ya existentes",
        "Aclarar responsabilidades y expectativas",
        "Iniciar conversaciones estructuradas de sucesión"
      ]
    }
  },
  {
    id: "established",
    min: 51,
    max: 75,
    level: {
      en: "Level 3",
      es: "Nivel 3"
    },
    labels: {
      en: "Established",
      es: "Consolidado"
    },
    descriptions: {
      en: "Roles and decision-making practices are clearly defined and used consistently. Family members, owners, and business leaders share a clearer understanding of how to work together.",
      es: "Las responsabilidades y las formas de tomar decisiones están claramente definidas y se usan de manera consistente. Familiares, propietarios y líderes del negocio comparten una idea más clara de cómo trabajar juntos."
    },
    reflections: {
      en: "This result reflects a family business with important ways of working already in place. The next conversation is less about starting from zero and more about making those practices work well when decisions involve more people or carry greater consequences.",
      es: "Este resultado refleja una empresa familiar con formas importantes de trabajar ya establecidas. La siguiente conversación no consiste en empezar desde cero, sino en hacer que esas prácticas funcionen bien cuando las decisiones involucran a más personas o tienen mayores consecuencias."
    },
    whatCanDo: {
      en: [
        "Strengthen how decision-making groups work",
        "Bring clearer roles and structure to management",
        "Prepare concrete generational transitions"
      ],
      es: [
        "Fortalecer cómo trabajan los grupos que toman decisiones",
        "Dar mayor claridad y estructura a las responsabilidades de gestión",
        "Preparar transiciones generacionales concretas"
      ]
    }
  },
  {
    id: "advanced",
    min: 76,
    max: 100,
    level: {
      en: "Level 4",
      es: "Nivel 4"
    },
    labels: {
      en: "Advanced",
      es: "Avanzado"
    },
    descriptions: {
      en: "The family and the business have clear, dependable ways of working that support continuity and generational transitions.",
      es: "La familia y la empresa tienen formas claras y confiables de trabajar que apoyan la continuidad y las transiciones generacionales."
    },
    reflections: {
      en: "This result suggests that the family has strong practices for continuity and shared decisions. The work now is to keep those practices useful and connected to the family's purpose as the business, ownership group, and next generation evolve.",
      es: "Este resultado sugiere que la familia tiene prácticas sólidas para la continuidad y las decisiones compartidas. El trabajo ahora es mantenerlas útiles y conectadas con el propósito familiar mientras evolucionan la empresa, la propiedad y las nuevas generaciones."
    },
    whatCanDo: {
      en: [
        "Keep decision-making practices useful over time",
        "Protect cohesion and legacy",
        "Review structures as the family or strategy evolves"
      ],
      es: [
        "Mantener útiles las formas de tomar decisiones a lo largo del tiempo",
        "Cuidar cohesión y legado",
        "Revisar estructuras ante cambios familiares o estratégicos"
      ]
    }
  }
];

export const SUPPORT_MESSAGE = {
  en: "Gilbert helps families turn a self-assessment into better conversations, clearer decisions, and practical next steps.",
  es: "Gilbert ayuda a las familias a convertir la autoevaluación en mejores conversaciones, decisiones más claras y siguientes pasos prácticos."
};

export const COPY = {
  en: {
    appName: "Family Enterprise Self-Assessment",
    brandName: "Gilbert Devlyn",
    brandLine: "Family Enterprise Advisory",
    sideQuote:
      "Strong families build businesses. Clear agreements help sustain them.",
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      assessment: "Self-Assessment"
    },
    booking: {
      startAssessment: "Start the Self-Assessment",
      takeAssessment: "Take the Self-Assessment",
      getGovernanceScore: "See Where Things Stand",
      bookStrategyCall: "Request a Follow-up",
      modalLabel: "Follow-up Request",
      modalTitle: "Request a Follow-up with Gilbert Devlyn",
      modalIntro:
        "Choose a time to speak with Gilbert about what your result is showing and where his guidance could help the family move from insight to action.",
      modalIntroByCategory: {
        low:
          "Your result points to areas where more clarity and structure may be helpful. Gilbert can help identify what should be addressed first, who needs to be involved, and how to start without creating unnecessary tension.",
        mid:
          "Your result shows useful foundations with room to make roles and decisions clearer. Gilbert can help identify the few changes that would make the biggest practical difference.",
        high:
          "Your result suggests strong ways of working. Gilbert can help test continuity, succession, and whether owners share the same expectations as the family evolves."
      },
      categoryLabel: "Category",
      categoryNames: {
        low: "Low",
        mid: "Mid",
        high: "High"
      },
      flaggedLabel: "Focus areas",
      schedulerTitle: "Follow-up with Gilbert Devlyn",
      close: "Close booking modal",
      scoreCtas: {
        low: "Request Gilbert to contact me",
        mid: "Request Gilbert to contact me",
        high: "Request Gilbert to contact me"
      }
    },
    home: {
      title: "Gilbert Devlyn Family Enterprise Advisory",
      subtitle:
        "Helping business families make important decisions about ownership, succession and next-generation roles before misunderstandings become conflict.",
      body:
        "Gilbert Devlyn brings lived experience as a family member, owner, executive, and non-executive board member inside a multigenerational enterprise. He helps families name the conversations that are being avoided, organize who needs to be involved, and move toward agreements that can hold under pressure.",
      gilbertTitle: "Who is Gilbert?",
      gilbertBody:
        "Gilbert Devlyn brings firsthand experience from within a leading third generation family business group. As a family member, owner, and board member, he has been directly involved in decisions that shape continuity across generations.",
      video: {
        label: "Gilbert video",
        title: "Reserved for Gilbert's message",
        body:
          "This space is reserved for Gilbert's own short homepage video. Until the final clip is ready, the page uses this as a visual placeholder rather than showing a third-party video.",
        duration: "45 sec video",
        embedUrl: ""
      },
      primaryCta: "Learn about Gilbert",
      heroCta: "Start a conversation",
      secondaryCta: "Begin the Self-Assessment",
      valueTitle: "Why the advisory matters",
      valueBody:
        "Family business decisions carry more than operational weight. They affect trust, continuity, ownership, and future roles. Gilbert gives families a neutral space to separate the issues, get on the same page about priorities, and turn sensitive conversations into workable agreements.",
      businessTitle: "Separate. Structure. Sustain.",
      businessBody:
        "The work sits at the intersection of ownership, leadership, board decisions, and family relationships. The goal is not more theory. It is a clearer path for decisions the family actually has to make.",
      frameworkIntro:
        "A neutral space to untangle family, ownership, and business — then turn conversations into agreements that last.",
      helpingTitle: "Families usually reach out when…",
      helpingIntro:
        "Families usually reach out when something that worked for years no longer feels enough. A leadership transition, disagreement or important decision can expose unresolved questions about roles, ownership and the future. What brought the family this far may not be enough for the next stage.",
      patternBody:
        "Many family enterprises rely on informal roles, expectations and ways of making decisions. This can work well for years. Friction often appears when the family or business grows, leadership changes or people have different views about what should happen next.",
      helpingItems: [
        "A founder or senior generation wants continuity but the family has not agreed on what comes next",
        "The next generation wants to participate but roles, expectations, or timing are unclear",
        "Shareholders need clearer rights, responsibilities, information flow, and decision rules",
        "A board, family council, or ownership group needs a better way to handle sensitive topics"
      ],
      challengeTitle: "The real work is not only how decisions are made. It is the conversation behind it.",
      challengeIntro:
        "Ownership, succession, board roles, family councils, employment expectations, wealth, and next-generation participation each carry emotion and business consequences. Gilbert helps families separate the issues, decide who belongs in the room, and move from tension to agreements.",
      challengeItems: [
        {
          title: "Difficult Conversations & Conflict",
          body:
            "Address disagreements, recurring tension and important conversations before they become harder to manage."
        },
        {
          title: "Succession",
          body:
            "Move from general concern to practical conversations about readiness, timing, criteria, and trust."
        },
        {
          title: "Ownership",
          body:
            "Clarify rights, responsibilities, information flow, and how owners make decisions together."
        },
        {
          title: "How Business Decisions Are Made",
          body:
            "Clarify how the family works together, who should be involved and how important family and ownership decisions are made."
        },
        {
          title: "Next-Generation Roles",
          body:
            "Create a clear path to greater responsibility for learning, participation, voice, and future leadership."
        },
        {
          title: "Family Decision-Making",
          body:
            "Agree on who should be involved, how disagreements will be handled and how decisions will continue moving forward."
        }
      ],
      evidence: {
        label: "Why this matters",
        title: "Things can work well for years, until an important decision becomes harder than expected.",
        intro:
          "It is common for roles, expectations and ways of making decisions to remain informal. The difficulty usually appears when the family grows, leadership changes or people have different ideas about what should happen next.",
        stats: [
          {
            title: "Decisions become harder",
            label:
              "A decision that used to feel simple now involves more people, more expectations and more consequences."
          },
          {
            title: "Roles remain unspoken",
            label:
              "Family members may be working from different assumptions about responsibility, ownership or the future."
          },
          {
            title: "Conversations get postponed",
            label:
              "Important topics are often delayed because no one is sure how to begin without creating tension."
          }
        ],
        comparisonHeaders: {
          informal: "Informal family-business pattern",
          advisory: "With a clearer way of working"
        },
        comparisons: [
          {
            theme: "Succession",
            informal:
              "Succession is recognized as critical, but planning often stays behind daily business pressure.",
            informalShort: "Planning stays behind daily pressure, even though it's seen as critical.",
            advisory:
              "Leadership transition becomes a recurring agenda: readiness, role criteria, timing, and ownership expectations are made visible.",
            advisoryShort: "Readiness, criteria, and timing become a recurring agenda item."
          },
          {
            theme: "Shared understanding",
            informal:
              "Values and purpose may be understood by senior leaders but remain unwritten or weakly communicated across generations.",
            informalShort: "Values are understood by leaders but rarely written down.",
            advisory:
              "The family documents shared principles, who decides what, and communication rhythms so shared understanding is not dependent on memory or hierarchy.",
            advisoryShort: "Shared principles and who decides what are documented for everyone."
          },
          {
            theme: "Conflict",
            informal:
              "Disagreement is handled personally, late, or through informal authority, which can turn normal tension into distrust.",
            informalShort: "Disagreement is handled late, personally, or by informal authority.",
            advisory:
              "Families define how dissent is raised, who decides, and how sensitive topics move forward without exposing individual responses.",
            advisoryShort: "The family agrees how disagreement is raised and who decides."
          },
          {
            theme: "Decision speed",
            informal:
              "Organizational, leadership, and decision-making challenges can slow down agility even when the business has strong market instincts.",
            informalShort: "Family issues blend into daily operations and slow decisions down.",
            advisory:
              "Clear roles help the family separate ownership, board, executive, and next-generation conversations.",
            advisoryShort: "Clear roles separate ownership, board, and family conversations."
          }
        ],
        sources: [
          {
            label: "PwC 11th Global Family Business Survey, 2023",
            url:
              "https://www.pwc.com/gx/en/services/family-business/family-business-survey/building-family-member-trust.html"
          },
          {
            label: "Deloitte Private succession planning survey, 2026",
            url:
              "https://www.deloitte.com/us/en/about/press-room/deloitte-private-survey-reveals-family-businesses-are-facing-a-succession-paradox.html"
          },
          {
            label: "PwC US Family Business Survey, 2025",
            url:
              "https://www.pwc.com/us/en/services/audit-assurance/private-company-services/library/family-business-survey.html"
          },
          {
            label: "EY and University of St.Gallen Global 500 Family Business Index, 2025",
            url:
              "https://www.ey.com/en_ro/newsroom/2025/03/largest-500-family-businesses-amount-to-world-s-third-largest-ec"
          },
          {
            label: "KPMG Global Family Business Report, 2025",
            url:
              "https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2025/global-family-business-report-executive-summary-new.pdf"
          },
          {
            label: "KPMG and STEP Global Family Business Report, 2024",
            url: "https://hub.kpmg.de/en/global-family-business-report"
          },
          {
            label: "STEP Project Global Consortium family business reports",
            url: "https://www.spgcfb.org/en/reports"
          },
          {
            label: "Family Enterprise Foundation research hub",
            url:
              "https://familyenterprisefoundation.org/resources/knowledge-hub/research-and-newsroom/categories/research/"
          },
          {
            label: "IMD Global Family Business Center research and insights",
            url: "https://www.imd.org/centers/gfbc/imd-family-business-center/"
          },
          {
            label: "Family Firm Institute resources and research",
            url: "https://www.ffi.org/"
          },
          {
            label: "Columbia Business School Global Family Enterprise Program",
            url: "https://business.columbia.edu/globalfamilyenterprise"
          },
          {
            label: "Cornell Smith Family Business Initiative",
            url: "https://business.cornell.edu/centers/smith/"
          }
        ]
      },
      note:
        "The self-assessment is a starting point for better conversations, not a judgment of the family or the business.",
      approachTitle: "How Gilbert works with families",
      approachSubtitle:
        "Every engagement begins by understanding how the family actually works today.",
      approachBlocks: [
        {
          title: "Structure before solutions",
          body:
            "Most questions about how a family works together are conversations waiting to happen. The work begins by naming what is already present and giving it enough structure to move forward."
        },
        {
          title: "Grounded neutrality",
          body:
            "Neutrality grounded in lived experience as a family member, owner, and board member."
        },
        {
          title: "Clarity built for your context",
          body:
            "No one-size-fits-all model - the work starts with each family's reality."
        },
        {
          title: "Follow-through that sustains decisions",
          body:
            "Clear roles, responsibilities, and rhythms so decisions endure."
        }
      ],
      toolTitle: "The Self-Assessment provides a practical starting point for a more useful conversation",
      toolParagraphs: [
        "The Self-Assessment creates a shared starting point for the advisory relationship. It helps the family identify where roles, expectations, decision-making and succession may need greater clarity, while giving Gilbert useful context before the first conversation. This allows the discussion to focus on what matters most and where Gilbert may be able to add value."
      ],
      reportNote:
        "Your individual report shows what is working, where greater clarity may help and which conversations may deserve attention.",
      toolCta: "See how the Self-Assessment works",
      ctaTitle: "Ready to make the next decision clearer?",
      ctaBody:
        "When roles, expectations or important decisions remain unclear, the right conversation can create a practical way forward.",
      ctaButton: "Start a conversation",
      ctaNote: "The self-assessment is available when the family is ready for a structured first read."
    },
    services: {
      label: "Services",
      title: "The Right Support Depends On Where Your Family Is Today",
      intro:
        "Some families need help with one important decision. Others need ongoing support through a transition, changing responsibilities or a new stage of ownership.",
      promiseTitle: "Support shaped around the decision in front of the family",
      promiseBody:
        "Families rarely need more complexity. They need the right people in the right conversation, with enough structure to make a decision and move forward. Gilbert starts by understanding how the family works today and which conversation has become difficult to have.",
      previewLabel: "How Gilbert Helps",
      previewTitle: "Four ways to work with Gilbert",
      previewBody:
        "Support can take the form of a focused project, board guidance, executive coaching, or a private 1:1 conversation depending on what the family needs to decide.",
      previewCta: "Explore Services",
      forLabel: "Who It Is For",
      helpsLabel: "What Gilbert Helps With",
      outcomeLabel: "What You Can Expect",
      items: [
        {
          title: "Consulting projects",
          summary:
            "Focused projects that help families clarify how decisions are made, prepare for succession and agree on ownership roles and expectations.",
          forWhom:
            "Families, ownership groups, family councils, or leadership teams facing a specific transition, unresolved topic, or area that has not been clearly defined yet.",
          helpsWith:
            "Clarifying the issue, deciding who needs to be involved, preparing and facilitating the right conversations, and turning agreements into practical next steps.",
          outcome:
            "A clearer decision path, documented agreements or priorities, and an agreed way to continue the work after the project."
        },
        {
          title: "Board Service & Governance Advisory",
          previewSummary: "Support to create or strengthen a board, clarify how it works, or contribute directly as an independent board or committee member.",
          summary:
            "Support for family enterprises creating a board, strengthening an existing board, or seeking an independent contribution at board or committee level.",
          forWhom:
            "Family-owned businesses creating a board for the first time, established family enterprises strengthening how the board works, and organisations seeking an independent board director or committee member.",
          helpsWith:
            "Clarifying the board’s purpose, responsibilities and ways of working; agreeing on who decides what; identifying the right mix of family and independent directors; and contributing directly as an independent board director or committee member when appropriate.",
          outcome:
            "A more effective board with clearer responsibilities, stronger decision-making and an independent perspective that understands both the business and the family context."
        },
        {
          title: "Executive coaching",
          summary:
            "Coaching for leaders navigating changing responsibilities, family expectations and important business decisions.",
          forWhom:
            "Family executives, non-family executives, successors, or senior leaders who need to lead with clarity while navigating family dynamics.",
          helpsWith:
            "Thinking through difficult decisions, preparing for sensitive conversations, clarifying responsibilities and turning tension into clearer choices.",
          outcome:
            "A leader who can act with more clarity, communicate with more discipline, and handle family-business pressure without avoiding the hard conversation."
        },
        {
          title: "1:1 Advisory",
          summary:
            "A private space for owners, next-generation members, founders, or family leaders to think through a difficult role, decision or conversation.",
          forWhom:
            "Individuals navigating a sensitive family-business role or preparing for a conversation that affects ownership, succession, leadership, or family trust.",
          helpsWith:
            "Thinking through the situation, separating personal and business concerns, preparing the conversation, and deciding what should happen next.",
          outcome:
            "A clearer personal position, a more considered next move, and a better chance that the conversation happens with structure instead of impulse."
        }
      ],
      ctaTitle: "Start With A Conversation",
      ctaBody:
        "You do not need to have everything clearly defined. We can begin by understanding what your family is facing and what kind of support may be most useful.",
      diagnosticCta: "Start a conversation",
      aboutCta: "Begin the Self-Assessment"
    },
    about: {
      label: "About Gilbert",
      title: "Experience from inside the family business, helping other families move forward with clarity",
      bio: [
        "Gilbert Devlyn comes from a multigenerational family business and has worked where family, ownership, and business decisions overlap: a cousin consortium, a board, a family council, shareholders, executives, and several groups responsible for different decisions.",
        "Across that system, different generations, perspectives, and life stages coexist: founders, siblings, cousins, and next-generation members looking to step in and take a role. Each brings valid expectations, but not always the same timeline or view of the future.",
        "As a family member, owner, executive, and non-executive board member, he experienced what it takes to work in that environment, where tensions are real, expectations are often unspoken, and progress depends on how conversations are handled.",
        "Gilbert combines lived family-enterprise experience with formal professional preparation. As a third-generation member of a family enterprise, he has experienced ownership, executive leadership, board participation and family governance firsthand.",
        "His experience includes more than 12 years in operational and executive roles, service as a Non-Executive Board Member since 2018, Chair of the Family Council since 2020 and Chair of the Corporate Practices Committee since 2025.",
        "He also chaired the NextGen Committee, and worked inside the family business most recently as Human Capital Director. Working across family, ownership, and leadership roles, he learned how to separate overlapping issues, make difficult conversations more productive and help families reach decisions that move things forward.",
        "Alongside this experience, Gilbert has developed professional expertise in family enterprise, family wealth advising, coaching and board governance, and remains actively involved in conferences, family retreats and industry gatherings.",
        "Today, he works with other business families facing similar dynamics, helping them make sense of what is already happening, bring the right conversations to the surface, and move forward with clarity."
      ],
      quickFacts: [
        {
          value: "12+",
          label: "years inside family enterprise"
        },
        {
          value: "Four Perspectives",
          label: "family member • owner • executive • board participant"
        },
        {
          value: "Prepared Across Disciplines",
          label: "FAMILY BUSINESS · FAMILY WEALTH · COACHING · BOARD GOVERNANCE"
        }
      ],
      video: {
        label: "",
        title: "A deeper introduction",
        body:
          "This space is prepared for a longer video where Gilbert can explain his background, lived experience, and how he works with business families before any self-assessment is introduced.",
        duration: "2 min video",
        embedUrl: ""
      },
      contextLabel: "Why lived experience matters",
      contextTitle: "He understands the family business from more than one perspective",
      contextBody:
        "Most families already know how to run the business. The harder part is agreeing on ownership, roles, expectations and the conversations that shape the future. Those questions are normal, but postponing them can make later decisions much harder.",
      contextItems: [
        {
          title: "Bridging Generations",
          body:
            "Gilbert understands senior generations working to protect continuity and next-generation family members trying to find a meaningful path forward."
        },
        {
          title: "Practical, Not Theoretical",
          body:
            "He knows the difference between formal structures that exist on paper and ways of working that families actually trust and use."
        },
        {
          title: "A Structured Space For Difficult Conversations",
          body:
            "He helps families slow the conversation down, separate the issues, and keep sensitive topics specific enough to move forward."
        },
        {
          title: "Confidentiality Throughout",
          body:
            "Sensitive conversations and information are handled with care, trust and discretion at every stage."
        }
      ],
      familyExperienceTitle: "Family Enterprise Experience",
      familyExperienceItems: [
        "Third-generation family enterprise",
        "Owner",
        "12+ years operational and executive experience"
      ],
      governanceTitle: "Governance Experience",
      governanceItems: [
        "Non-Executive Board Member since 2018",
        "Chair of the Family Council since 2020",
        "5+ years committee participation",
        "Chair of the Corporate Practices Committee since 2025"
      ],
      educationTitle: "Education & Certifications",
      educationItems: [
        "International MBA (IMBA), University of Denver, with a focus on Family Business Consulting",
        "Bachelor's degrees in Management and Marketing",
        "Certificate in Family Business Advising — Family Firm Institute",
        "Certificate in Family Wealth Advising — Family Firm Institute",
        "Certified Professional Coach — iPEC",
        "Board Director Diploma · IMD"
      ],
      industryTitle: "Industry Engagement",
      industryItems: [
        "Conferences",
        "Family retreats",
        "Speaking / subject-matter participation",
        "Relevant industry gatherings"
      ],
      focusTitle: "Areas of Focus",
      focusItems: [
        "Helping family councils hold productive conversations",
        "Bringing clearer roles and ways of working to the family",
        "Passing ownership and responsibility to the next generation",
        "Preparing next-generation family members for future roles",
        "Clarifying the board's role and how decisions are made",
        "Coaching for difficult conversations",
        "Coaching and mentorship for next-generation members stepping into ownership and leadership roles"
      ],
      testimonialsTitle: "Discreet by design",
      testimonialsSubtitle:
        "Much of this work involves private family conversations and sensitive ownership decisions. Client relationships are handled discreetly, and references are shared directly when appropriate.",
      situationsTitle: "Where this work helps",
      situations: [
        "A family deciding how next-generation members will step into ownership and leadership.",
        "Siblings aligning after a founder transition",
        "Shareholders clarifying roles, rights, and expectations",
        "Family councils that exist but are not being fully used",
        "A board or leadership group trying to separate family concerns from business decisions",
        "Important decisions that feel stuck because the conversation has not happened"
      ],
      toolTitle: "The Self-Assessment is one simple place to begin",
      toolIntro:
        "A short self-assessment can give the family and Gilbert a shared starting point before the first conversation.",
      toolSteps: [
        {
          title: "Complete the Self-Assessment",
          body:
            "About 10 minutes, on your own, at your own pace. You can pause and pick up exactly where you left off."
        },
        {
          title: "Receive and save your individual Self-Assessment report",
          body:
            "Your individual report shows what is working, where greater clarity may help and which conversations may deserve attention."
        },
        {
          title: "Step 3: Choose whether you would like Gilbert to contact you",
          body:
            "If you choose, Gilbert can contact you to discuss the results and explore where support may add value. There is no obligation."
        }
      ],
      toolReceiveBody:
        "Each participant receives their own individual Self-Assessment results and does not see the responses of other participants. Gilbert receives the information necessary to identify shared themes and differences in perspective, helping him arrive at the first conversation with useful context.",
      toolCta: "Start the Self-Assessment"
    },
    cookieConsent: {
      title: "We value your privacy",
      body:
        "This site uses cookies to save self-assessment progress and keep comparison links working.",
      privacyLink: "Read the Privacy Policy",
      accept: "Accept cookies",
      reject: "Reject"
    },
    privacyPolicy: {
      label: "Privacy",
      title: "Privacy Policy",
      updated: "Last updated: June 16, 2026",
      close: "Close",
      intro: [
        "Gilbert Devlyn Advisory",
        "This Privacy Policy explains how the website, self-assessment, comparison links, and related communications collect, use, store, and share information. For privacy questions, contact info@gilbertdevlyn.com."
      ],
      sections: [
        {
          title: "1. Who We Are",
          body: [
            "This Privacy Policy explains how Gilbert Devlyn Advisory (\"we,\" \"us,\" or \"our\") collects, uses, stores, and shares information when a visitor uses gilbertdevlyn.com, completes the Family Enterprise Self-Assessment, requests follow-up, or communicates with us.",
            "Legal entity: Gilbert Devlyn Advisory.",
            "Business address: Available upon request.",
            "Contact email: info@gilbertdevlyn.com."
          ]
        },
        {
          title: "2. Scope of This Policy",
          body:
            "This policy applies to the website, self-assessment experience, contact requests, comparison links, and related communications. It does not apply to third-party websites or services that we do not control."
        },
        {
          title: "3. Information We Collect",
          body:
            "We collect information you provide directly, information generated by your use of the self-assessment, and limited technical information needed to operate the website.",
          table: {
            headers: ["Category", "Examples", "Purpose"],
            rows: [
              [
                "Contact and profile information",
                "Name, email address, phone number, country, relationship to the family business, generation, and role details.",
                "To connect your result to you, provide follow-up, understand context, and support comparison features."
              ],
              [
                "Assessment responses and results",
                "Question responses, unknown responses, score per topic, overall result, summary of where things stand, and report outputs.",
                "To generate your self-assessment result, help identify priority areas, and support advisory conversations."
              ],
              [
                "Comparison and invitation information",
                "Group or invite identifiers, invitee email address, participant role/generation labels, and comparison status.",
                "To allow multiple family members to compare perspectives without showing individual question-by-question responses."
              ],
              [
                "Follow-up information",
                "Contact-request status, booking status, and messages or notes you choose to share.",
                "To respond to your request and coordinate advisory conversations."
              ],
              [
                "Technical and cookie information",
                "Cookie consent status, saved assessment draft, latest result, browser storage records, and basic server logs if enabled.",
                "To remember progress, keep the assessment usable, and maintain website security and reliability."
              ]
            ]
          }
        },
        {
          title: "4. How We Collect Information",
          body: [
            "Directly from you when you complete the profile intake, answer assessment questions, request follow-up, or submit an invitation.",
            "Automatically through cookies and browser storage used to save progress, remember consent, and connect results to the comparison flow.",
            "Through service providers we use or may use to host the website, store assessment results, manage email, send notifications, operate Airtable or similar databases, and schedule follow-up conversations."
          ]
        },
        {
          title: "5. How We Use Information",
          body: [
            "Provide and improve the Family Enterprise Self-Assessment.",
            "Generate results, dimension scores, comparison views, and downloadable reports.",
            "Respond to follow-up requests and coordinate advisory conversations.",
            "Send assessment-related communications, invitations, reminders, or completion summaries if email automation is enabled.",
            "Maintain records needed for operations, client intake, service improvement, security, and legal compliance.",
            "Understand aggregate, non-identifying patterns in how families use the assessment."
          ]
        },
        {
          title: "6. Cookies and Browser Storage",
          body: [
            "The website uses cookies and browser storage to keep the assessment functional. For example, the current implementation stores cookie consent, saved assessment drafts, latest results, and comparison group information in the browser. If you clear cookies or browser storage, your saved progress or local result may be lost.",
            "We may later add analytics, email, CRM, or scheduling tools. If those tools introduce additional cookies or tracking technologies, this policy and the cookie notice should be updated before launch."
          ]
        },
        {
          title: "7. How We Share Information",
          body: [
            "We do not sell personal information. We share information only as needed to operate the website, provide requested services, and comply with law.",
            "With service providers, such as hosting providers, email providers, Airtable or database tools, scheduling tools, PDF/report tools, analytics providers, and technical contractors.",
            "When you save and request your report, your profile, answers and results are automatically shared with Gilbert Devlyn or authorized team members for advisory preparation. Requesting contact is optional and separate from sharing your results.",
            "Invited family participants receive their own individual results. Gilbert receives the combined comparison to support advisory conversations; other participants do not receive your individual answers.",
            "With legal, regulatory, or security parties if required to comply with law, protect rights, prevent fraud, or respond to lawful requests."
          ]
        },
        {
          title: "8. Data Retention",
          body: [
            "We keep personal information only as long as reasonably necessary for the purposes described in this policy, unless a longer retention period is required or permitted by law. Assessment records may be retained for follow-up, advisory preparation, internal operations, and recordkeeping. Draft records stored in your browser remain until you clear them or they are replaced.",
            "Assessment records, email events, and contact requests are retained only as long as reasonably needed for advisory follow-up, operations, security, and legal compliance, then deleted or anonymized when no longer needed."
          ]
        },
        {
          title: "9. Security",
          body: [
            "We use reasonable administrative, technical, and organizational measures intended to protect personal information. No website, storage system, or transmission method is completely secure, so we cannot guarantee absolute security.",
            "Operational recommendation: limit access to assessment records to people who need it, use strong passwords and two-factor authentication, avoid sharing raw credentials, and delete information that is no longer needed."
          ]
        },
        {
          title: "10. International Visitors and Data Transfers",
          body:
            "Visitors may access the website from different countries, including Mexico and the United States. Personal information may be processed in the country where our service providers operate. By using the website, you understand that your information may be transferred to and processed in jurisdictions that may have different privacy laws than your location."
        },
        {
          title: "11. Your Choices and Rights",
          body: [
            "Depending on where you live, you may have rights to request access, correction, deletion, restriction, portability, or objection to certain processing of your personal information. You may also ask us not to contact you for follow-up communications.",
            "To make a request, contact info@gilbertdevlyn.com. We may need to verify your identity before fulfilling a request. Some requests may be limited by legal, security, operational, or recordkeeping requirements."
          ]
        },
        {
          title: "12. California Privacy Notice",
          body:
            "If the business is subject to the California Consumer Privacy Act (CCPA/CPRA), California residents may have rights to know, delete, correct, opt out of sale or sharing, limit certain sensitive personal information uses, and not be discriminated against for exercising privacy rights. This draft assumes the website does not sell personal information or share it for cross-context behavioral advertising. Counsel should confirm whether CCPA/CPRA applies based on revenue, volume of California records, and data-sharing practices."
        },
        {
          title: "13. Children",
          body:
            "The website and self-assessment are intended for adults and business-family participants. They are not directed to children under 13, and we do not knowingly collect personal information from children under 13."
        },
        {
          title: "14. Changes to This Policy",
          body:
            "We may update this Privacy Policy from time to time. If we make material changes, we will update the \"Last updated\" date and provide additional notice where appropriate."
        },
        {
          title: "15. Contact Us",
          body: [
            "For privacy questions or requests, contact:",
            "Gilbert Devlyn Advisory",
            "Email: info@gilbertdevlyn.com",
            "Address: Available upon request"
          ]
        }
      ]
    },
    resumeAssessment: {
      label: "Saved assessment",
      title: "Continue your assessment?",
      body:
        "We found a saved assessment in this browser. You can continue where you left off or start again with a clean form.",
      answeredLabel: "Answered",
      currentLabel: "Current question",
      updatedLabel: "Last saved",
      continueCta: "Continue Self-Assessment",
      startOverCta: "Start over"
    },
    assessmentIntro: {
      title: "Start with a simple Self-Assessment",
      body:
        "In about 10 minutes, explore eight practical areas that shape how your family makes decisions and works together.",
      startingPointNote:
        "This is a starting point for conversation, not a judgment or a prescribed action plan.",
      introBadge: "Simple starting point",
      languageNote: "Available in EN and ES",
      journeyLabel: "What happens next",
      journey: [
        {
          title: "Build a shared starting point",
          body:
            "Your answers give Gilbert useful context before the first conversation, so the discussion can focus on the areas that matter most and where support may add value."
        },
        {
          title: "Answer without pressure",
          body:
            "Questions separate what exists from what has not been communicated, so uncertainty is not treated as failure."
        },
        {
          title: "See the answers in a simple visual map",
          body:
            "Review clear summary points and the conversations that may need attention first."
        }
      ],
      resultSignalsLabel: "You leave with",
      resultSignals: [
        "A clear picture of where things stand today",
        "The conversations that may need attention first",
        "A private link to invite family members and compare perspectives"
      ],
      notAuditTitle: "A simple, private starting point",
      gilbertContextTitle: "Why Gilbert starts here",
      gilbertContextBody:
        "The self-assessment helps families see what is already working, what feels unclear and which conversation may need to happen first.",
      coverageLabel: "8 practical areas",
      coverageTitle: "A shared map for the conversations families often avoid",
      coverageBody:
        "Each topic reflects how family, ownership, and business decisions overlap - highlighting where more clarity may be needed.",
      outcomesLabel: "What you receive",
      outcomesTitle: "A practical starting point",
      outcomes: [
        {
          title: "A clearer picture",
          body:
            "A clearer picture of how your family works together today."
        },
        {
          title: "A shared way to talk",
          body:
            "Use clear, neutral language to discuss what is working, what feels unclear, and what matters most."
        },
        {
          title: "Next-step guidance",
          body:
            "Clear next steps to move the conversation forward."
        }
      ],
      conversationTitle: "Begin with the Self-Assessment",
      conversationBody:
        "A complete view for family meetings, ownership conversations, and advisory discussions.",
      conversationCta: "Start the Self-Assessment",
    },
    intro:
      "A guided self-assessment for family-owned businesses to understand clarity across eight practical areas that shape how the family makes decisions and works together.",
    notAudit:
      "When you save and request your report, your profile, answers and results are automatically shared with Gilbert to prepare for a useful conversation. Requesting contact is optional and separate from sharing your results. Your answers are not published or shared with other family members.",
    preAssessmentPrivacy: {
      title: "Before you begin",
      body:
        "When you save and request your report, your profile, answers and results are automatically shared with Gilbert to prepare for a useful conversation. Requesting contact is optional and separate from sharing your results. Your answers are not published or shared with other family members. If you invite others, each person receives their own results and does not see the responses of others; Gilbert receives the information necessary to identify shared themes and differences in perspective. You can pause at any time; your progress is kept in this browser for up to 24 hours.",
      primaryCta: "I understand and agree - begin",
      secondaryCta: "Read the privacy policy"
    },
    chooseMode: "Choose a mode",
    language: "Language",
    modes: {
      full: {
        title: "Complete the Self-Assessment",
        description: "Answer 50 questions across eight practical areas. It takes about 10 minutes and gives your family a useful starting point.",
        meta: "50 questions · ~10 minutes · Map + summary result"
      }
    },
    intake: {
      eyebrow: "Respondent profile",
      title: "Tell us about yourself",
      body: "Your role helps Gilbert read the results in the right context.",
      privacyReassurance:
        "When you save and request your report, your profile, answers and results are automatically shared with Gilbert to prepare for a useful conversation. Requesting contact is optional and separate from sharing your results. Your answers are not published or shared with other family members.",
      modeSectionLabel: "Before The Self-Assessment",
      formLabel: "Before the questions",
      formTitle: "Help us read your result in context",
      formNote: "This profile stays connected to your result and prepares the comparison flow.",
      contextTitle: "Why This Comes First",
      contextBody:
        "A person's role, generation, and access to information shape what they can see. This context makes the self-assessment easier to interpret.",
      nextTitle: "What happens next",
      nextSteps: [
        "Complete this short profile",
        "Answer the self-assessment across the eight practical areas",
        "Receive a result showing strengths, areas for clarity, and suggested next steps"
      ],
      includesTitle: "Your Result Includes",
      includes: [
        "A clear picture of where things stand today",
        "Topic-by-topic scores",
        "Summary report request",
        "Comparison-ready structure"
      ],
      privacyTitle: "Profile Use",
      privacyNote:
        "Comparison views identify people by role, not by individual question-by-question responses.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      phone: "Phone number",
      phoneCountry: "Phone country code",
      phonePlaceholder: "Phone number",
      relationship: "Relationship with the family business",
      relationshipPlaceholder: "Select relationship",
      relationshipOther: "Please specify",
      relationshipOtherPlaceholder: "Describe your relationship",
      generation: "Which generation do you belong to?",
      generationPlaceholder: "Select generation",
      country: "Country",
      countrySearchPlaceholder: "Search country",
      countryNoResults: "No countries found",
      required: "Required",
      requiredNote: "Complete all fields to continue.",
      privacyAgreement: "By continuing, you agree to our",
      privacyLink: "Privacy Policy",
      invalidEmail: "Enter a valid email address.",
      invalidPhone: "Enter a valid phone number.",
      completeMessage: "Complete the profile details to continue.",
      continue: "Continue to questions",
      phoneCountryOptions: PHONE_COUNTRY_OPTIONS,
      relationshipOptions: [
        { id: "founder", label: "Founder" },
        { id: "family-working", label: "Family member who works in the business" },
        { id: "family-not-working", label: "Family member who does not work in the business" },
        { id: "shareholder-non-family", label: "Shareholder (non-family)" },
        { id: "spouse-partner", label: "Spouse or partner of a family member" },
        { id: "other", label: "Other" }
      ],
      generationOptions: [
        { id: "first", label: "First generation (founder)" },
        { id: "second", label: "Second generation" },
        { id: "third-plus", label: "Third generation or later" }
      ],
      countryOptions: [
        { id: "mexico", label: "Mexico" },
        { id: "united-states", label: "United States" },
        { id: "canada", label: "Canada" },
        { id: "colombia", label: "Colombia" },
        { id: "spain", label: "Spain" },
        { id: "other", label: "Other" }
      ]
    },
    start: "Start",
    back: "Back",
    next: "Next",
    finish: "See result",
    questionOf: "Question",
    of: "of",
    pillar: "Topic",
    scorePrompt: "How true is this for your family today?",
    scale: [
      "Not true for us",
      "Rarely true",
      "Sometimes true",
      "Often true",
      "Mostly true",
      "Very true for us"
    ],
    scaleNote:
      "Tip: You can press 0-5 on your keyboard to choose an answer, then press Enter or Space to continue. Choose Not sure / I don't know when you do not have enough visibility. It will not count against the score.",
    scaleAnchors: [
      "Not true for us",
      "Rarely true",
      "Sometimes true",
      "Often true",
      "Mostly true",
      "Very true for us"
    ],
    unknownOption: {
      label: "Not sure / I don't know",
      body: "This does not count in the numeric score."
    },
    transparencyInsight: {
      label: "Transparency signal",
      title: "Several areas were marked as Not sure",
      body:
        "This often indicates that information is not fully shared across the family, or that roles and expectations are not clearly defined. It is a signal about clarity and visibility, not a judgment of the family.",
      countLabel: "Unknown responses",
      pillarLabel: "Most affected pillars"
    },
    loadingTitle: "Preparing your result",
    loadingBody: "Your responses are being organized across the eight practical areas.",
    overallScore: "Overall score",
    maturityStage: "Where things stand today",
    pillarScores: "Topic view",
    noScore: "Not scored",
    whatCanDo: "What the family can do",
    consultantSupport: "How Gilbert can help",
    reflection: "Result",
    downloadPdf: "Request summary report",
    retake: "Start again",
    viewFull: "View topic summary",
    fullCtas: [
      "Explore these topics further",
      "Discuss next steps with Gilbert",
      "Request summary report"
    ],
    comparison: {
      inviteTitle: "Invite another family member",
      inviteBody:
        "Enter their email and we will send a private invitation so they can complete the self-assessment and compare perspectives.",
      invitePrivacyNote:
        "Only pillar-level differences are compared. Individual answers are not shared question by question.",
      inviteEmail: "Family member email",
      inviteEmailPlaceholder: "family@example.com",
      generateInvite: "Open invitation email",
      sendingInvite: "Opening email...",
      copyInvite: "Copy email invitation",
      copied: "Link copied",
      inviteReady: "Invitation email ready",
      inviteSent: "Invitation email ready",
      inviteSentBody: "Your email app opened a private group invitation for {email}. Send it when you are ready.",
      inviteSentModalTitle: "Invitation email sent",
      inviteSentModalBody:
        "We sent the private group link to {email}. They can open the email and complete the self-assessment from the same comparison group.",
      inviteSentModalDone: "Done, save assessment",
      inviteNote:
        "The invited person will receive the private group link by email.",
      inviteEmailRequired: "Enter an email address before sending the invitation.",
      inviteSendError: "We could not send the invitation. Please try again.",
      participantCount: "Completed perspectives",
      maxNote: "Up to 3 people can be compared in this version.",
      inviteLimit: "This comparison group already has 3 completed perspectives.",
      viewComparison: "View group comparison",
      saveBeforeComparison:
        "Save this result by requesting your summary report before viewing the group comparison.",
      waitingTitle: "Waiting for another perspective",
      waitingBody:
        "The comparison will open automatically once a second person completes the assessment through this link.",
      pageLabel: "Group comparison",
      title: "Compare family perspectives",
      intro:
        "This view keeps the comparison simple: pillar scores, main gaps, convergence areas, and transparency signals by role.",
      privacyNote: "Privacy: people are identified by role and generation, not by name.",
      backToResult: "Back to individual result",
      participants: "Perspectives",
      overall: "Overall",
      pillarComparison: "Pillar comparison",
      convergenceTitle: "Areas of convergence",
      convergenceBody: "Pillars where perspectives are broadly aligned.",
      noConvergence: "No clear convergence yet.",
      divergenceTitle: "Areas of divergence",
      divergenceBody: "Pillars with a score gap above 20 points.",
      noDivergence: "No major score gaps above 20 points.",
      transparencyTitle: "Transparency gaps",
      transparencyBody:
        "Pillars where one perspective has limited information while another sees the practice more clearly.",
      noTransparency: "No major transparency gap appeared.",
      groupCallCta: "Contact Gilbert about this comparison",
      scoreGap: "Gap",
      unknownResponses: "Unknown"
    },
    footerRights: "© 2026 Gilbert Devlyn Advisory. All rights reserved.",
    contactEmail: "info@gilbertdevlyn.com"
  },
  es: {
    appName: "Autoevaluación para familias empresarias",
    brandName: "Gilbert Devlyn",
    brandLine: "Asesoría para Familias Empresarias",
    sideQuote:
      "Las familias fuertes construyen empresas. Los acuerdos claros ayudan a sostenerlas.",
    nav: {
      home: "Inicio",
      about: "Acerca de",
      services: "Servicios",
      assessment: "Autoevaluación"
    },
    booking: {
      startAssessment: "Iniciar la Autoevaluación",
      takeAssessment: "Realizar la Autoevaluación",
      getGovernanceScore: "Ver dónde están las cosas hoy",
      bookStrategyCall: "Solicitar seguimiento",
      modalLabel: "Solicitud de seguimiento",
      modalTitle: "Solicita seguimiento con Gilbert Devlyn",
      modalIntro:
        "Comparte tu resultado y datos de contacto para que Gilbert pueda buscarte personalmente.",
      modalIntroByCategory: {
        low:
          "Tu resultado señala áreas donde mayor claridad y estructura pueden ayudar. Gilbert puede ayudar a definir qué atender primero, quién debe participar y cómo empezar sin crear tensión innecesaria.",
        mid:
          "Tu resultado muestra bases útiles y oportunidades para aclarar responsabilidades y decisiones. Gilbert puede ayudar a identificar los pocos cambios que harían mayor diferencia práctica.",
        high:
          "Tu resultado muestra formas sólidas de trabajar. Gilbert puede ayudar a revisar la continuidad, la sucesión y si los propietarios comparten las mismas expectativas mientras la familia evoluciona."
      },
      categoryLabel: "Categoría",
      categoryNames: {
        low: "Baja",
        mid: "Media",
        high: "Alta"
      },
      flaggedLabel: "Áreas de enfoque",
      schedulerTitle: "Seguimiento con Gilbert Devlyn",
      close: "Cerrar",
      scoreCtas: {
        low: "Solicitar que Gilbert me contacte",
        mid: "Solicitar que Gilbert me contacte",
        high: "Solicitar que Gilbert me contacte"
      }
    },
    home: {
      title: "Gilbert Devlyn Asesoría Para Familias Empresarias",
      subtitle:
        "Ayudo a familias empresarias a tomar decisiones importantes sobre propiedad, sucesión y el papel de las nuevas generaciones, antes de que la falta de claridad genere tensión o conflicto.",
      body:
        "Gilbert Devlyn aporta experiencia vivida como miembro de familia, propietario, ejecutivo y consejero no ejecutivo dentro de una empresa multigeneracional. Ayuda a las familias a nombrar las conversaciones que se están evitando, ordenar quiénes deben participar y avanzar hacia acuerdos que resistan la presión.",
      gilbertTitle: "¿Quién es Gilbert?",
      gilbertBody:
        "Gilbert Devlyn aporta experiencia directa desde dentro de un grupo empresarial familiar de tercera generación. Como miembro de familia, propietario y consejero, ha participado directamente en decisiones que dan forma a la continuidad entre generaciones.",
      video: {
        label: "Video de Gilbert",
        title: "Reservado para el mensaje de Gilbert",
        body:
          "Este espacio queda reservado para el video breve de Gilbert en la página de inicio. Hasta que el clip final esté listo, se mantiene como marcador visual en lugar de mostrar un video de terceros.",
        duration: "Video de 45 seg",
        embedUrl: ""
      },
      primaryCta: "Conoce a Gilbert",
      heroCta: "Iniciar una conversación",
      secondaryCta: "Comenzar la Autoevaluación",
      valueTitle: "Por qué importa la asesoría",
      valueBody:
        "Las decisiones de una empresa familiar pesan más que lo operativo. Afectan la confianza, la continuidad, la propiedad y las responsabilidades futuras. Gilbert ofrece un espacio neutral para separar los temas, ponerse de acuerdo sobre las prioridades y convertir conversaciones sensibles en acuerdos posibles.",
      businessTitle: "Separar. Ordenar. Sostener",
      frameworkIntro:
        "Un espacio neutral para separar familia, propiedad y empresa — y convertir las conversaciones en acuerdos que perduran.",
      businessBody:
        "El trabajo vive en el cruce entre propiedad, liderazgo, decisiones del consejo y relaciones familiares. El objetivo no es más teoría, sino un camino más claro para las decisiones que la familia realmente necesita tomar.",
      helpingTitle: "Las familias empresarias suelen buscar apoyo cuando…",
      helpingIntro:
        "Las familias empresarias suelen buscar apoyo cuando algo que funcionó durante años deja de ser suficiente. Una transición de liderazgo, un desacuerdo o una decisión importante puede sacar a la luz temas pendientes sobre responsabilidades, propiedad y futuro. Lo que permitió a la familia llegar hasta aquí puede no ser suficiente para avanzar hacia la siguiente etapa.",
      patternBody:
        "Muchas familias empresarias funcionan durante años con responsabilidades, expectativas y formas de decidir que nunca se han definido formalmente. Esto puede funcionar bien hasta que la familia o la empresa crece, cambia el liderazgo o surgen distintas ideas sobre lo que debería suceder después.",
      helpingItems: [
        "Un fundador o generación senior quiere continuidad, pero la familia no ha acordado qué sigue",
        "Las nuevas generaciones quieren participar, pero las responsabilidades, expectativas o tiempos no están claros",
        "Los accionistas necesitan mayor claridad sobre derechos, responsabilidades, información y reglas de decisión",
        "Un consejo, consejo de familia o grupo de propietarios necesita una mejor forma de tratar temas sensibles"
      ],
      challengeTitle: "El trabajo real no es solo cómo se toman las decisiones. Es la conversación que hay detrás",
      challengeIntro:
        "Propiedad, sucesión, responsabilidades del consejo, consejos de familia, expectativas laborales, patrimonio y participación de las nuevas generaciones implican emociones y consecuencias empresariales. Gilbert ayuda a separar los temas, definir quién debe estar en la conversación y pasar de la tensión a los acuerdos.",
      challengeItems: [
        {
          title: "Conversaciones difíciles y conflicto",
          body:
            "Abordar desacuerdos, tensiones recurrentes y conversaciones importantes antes de que se vuelvan más difíciles de manejar."
        },
        {
          title: "Sucesión",
          body:
            "Convertir una preocupación general en conversaciones concretas sobre preparación, tiempos, criterios y confianza."
        },
        {
          title: "Propiedad",
          body:
            "Aclarar los derechos y responsabilidades de los propietarios, qué información deben recibir y cómo toman decisiones en conjunto."
        },
        {
          title: "Cómo se toman las decisiones del negocio",
          body:
            "Aclarar cómo trabaja la familia, quién debe participar y cómo se toman las decisiones importantes sobre la familia y la propiedad."
        },
        {
          title: "El papel de las nuevas generaciones",
          body:
            "Crear un camino claro para que las nuevas generaciones aprendan, participen, expresen su perspectiva y asuman mayores responsabilidades con el tiempo."
        },
        {
          title: "Cómo toma decisiones la familia",
          body:
            "Acordar quién debe participar, cómo se abordarán los desacuerdos y qué ayudará a tomar decisiones y darles seguimiento."
        }
      ],
      evidence: {
        label: "Por qué importa",
        title: "Las cosas pueden funcionar bien durante años, hasta que una decisión importante se vuelve más difícil de lo esperado",
        intro:
          "Es común que las responsabilidades, las expectativas y las formas de tomar decisiones permanezcan informales. La dificultad suele aparecer cuando la familia crece, cambia el liderazgo o surgen ideas distintas sobre lo que debería ocurrir después.",
        stats: [
          {
            title: "Las decisiones se vuelven más difíciles",
            label:
              "Una decisión que antes parecía sencilla ahora involucra a más personas, más expectativas y más consecuencias."
          },
          {
            title: "Las responsabilidades siguen sin hablarse",
            label:
              "Los familiares pueden estar actuando desde ideas distintas sobre la responsabilidad, la propiedad o el futuro."
          },
          {
            title: "Las conversaciones se posponen",
            label:
              "Los temas importantes suelen retrasarse porque nadie sabe cómo empezar sin crear tensión."
          }
        ],
        comparisonHeaders: {
          informal: "Patrón informal en la empresa familiar",
          advisory: "Con una forma más clara de trabajar"
        },
        comparisons: [
          {
            theme: "Sucesión",
            informal:
              "La sucesión se reconoce como crítica, pero la planeación suele quedarse detrás de la presión del día a día.",
            informalShort: "La planeación queda detrás de la urgencia diaria, aunque se sabe crítica.",
            advisory:
              "La transición de liderazgo entra en una agenda recurrente: preparación, criterios para asumir responsabilidades, tiempos y expectativas de propiedad se vuelven visibles.",
            advisoryShort: "Preparación, criterios y tiempos se vuelven agenda recurrente."
          },
          {
            theme: "Entendimiento compartido",
            informal:
              "Los valores y el propósito pueden estar claros para líderes senior, pero no siempre están escritos o comunicados entre generaciones.",
            informalShort: "Los líderes entienden los valores, pero rara vez quedan por escrito.",
            advisory:
              "La familia documenta principios compartidos, quién decide qué y ritmos de comunicación para que el entendimiento no dependa de la memoria o la jerarquía.",
            advisoryShort: "Los principios compartidos y quién decide qué quedan claros para todos."
          },
          {
            theme: "Conflicto",
            informal:
              "El desacuerdo se maneja de forma personal, tardía o mediante autoridad informal, convirtiendo tensión normal en desconfianza.",
            informalShort: "El desacuerdo se maneja tarde, en lo personal o por autoridad informal.",
            advisory:
              "La familia define cómo se plantea el desacuerdo, quién decide y cómo avanzan los temas sensibles sin exponer respuestas individuales.",
            advisoryShort: "La familia acuerda cómo plantear el desacuerdo y quién decide."
          },
          {
            theme: "Velocidad de decisión",
            informal:
              "Los retos organizacionales, de liderazgo y decisión pueden frenar la agilidad aunque el negocio tenga buenos instintos de mercado.",
            informalShort: "Los temas familiares se mezclan con la operación y frenan decisiones.",
            advisory:
              "Responsabilidades claras ayudan a separar conversaciones de propiedad, consejo, equipo ejecutivo y nuevas generaciones.",
            advisoryShort: "Responsabilidades claras separan propiedad, consejo y conversaciones familiares."
          }
        ],
        sources: [
          {
            label: "PwC 11th Global Family Business Survey, 2023",
            url:
              "https://www.pwc.com/gx/en/services/family-business/family-business-survey/building-family-member-trust.html"
          },
          {
            label: "Deloitte Private succession planning survey, 2026",
            url:
              "https://www.deloitte.com/us/en/about/press-room/deloitte-private-survey-reveals-family-businesses-are-facing-a-succession-paradox.html"
          },
          {
            label: "PwC US Family Business Survey, 2025",
            url:
              "https://www.pwc.com/us/en/services/audit-assurance/private-company-services/library/family-business-survey.html"
          },
          {
            label: "EY and University of St.Gallen Global 500 Family Business Index, 2025",
            url:
              "https://www.ey.com/en_ro/newsroom/2025/03/largest-500-family-businesses-amount-to-world-s-third-largest-ec"
          },
          {
            label: "KPMG Global Family Business Report, 2025",
            url:
              "https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2025/global-family-business-report-executive-summary-new.pdf"
          },
          {
            label: "KPMG y STEP Global Family Business Report, 2024",
            url: "https://hub.kpmg.de/en/global-family-business-report"
          },
          {
            label: "Reportes del STEP Project Global Consortium",
            url: "https://www.spgcfb.org/en/reports"
          },
          {
            label: "Family Enterprise Foundation research hub",
            url:
              "https://familyenterprisefoundation.org/resources/knowledge-hub/research-and-newsroom/categories/research/"
          },
          {
            label: "IMD Global Family Business Center research and insights",
            url: "https://www.imd.org/centers/gfbc/imd-family-business-center/"
          },
          {
            label: "Family Firm Institute recursos e investigación",
            url: "https://www.ffi.org/"
          },
          {
            label: "Columbia Business School Global Family Enterprise Program",
            url: "https://business.columbia.edu/globalfamilyenterprise"
          },
          {
            label: "Cornell Smith Family Business Initiative",
            url: "https://business.cornell.edu/centers/smith/"
          }
        ]
      },
      note:
        "La Autoevaluación es un punto de partida para mejores conversaciones, no un juicio sobre la familia o la empresa.",
      approachTitle: "Cómo trabaja Gilbert con las familias",
      approachSubtitle:
        "Todo acompañamiento comienza por entender cómo funciona hoy la familia y cómo toma sus decisiones.",
      approachBlocks: [
        {
          title: "Estructura antes que soluciones",
          body:
            "La mayoría de las preguntas sobre cómo trabaja una familia son conversaciones pendientes. Gilbert ayuda a nombrar lo que ya ocurre y a darle suficiente estructura para avanzar sin dañar las relaciones."
        },
        {
          title: "Neutralidad vivida",
          body:
            "Ha estado del otro lado de la mesa como familiar, propietario, ejecutivo y consejero. Esa experiencia hace que su neutralidad sea práctica, no distante, especialmente en temas de sucesión, propiedad y responsabilidades familiares."
        },
        {
          title: "Claridad que se ajusta a la familia",
          body:
            "No existe un único modelo que funcione para todas las familias. El trabajo empieza desde la realidad de cada familia, no desde una plantilla genérica."
        },
        {
          title: "Seguimiento con cuidado",
          body:
            "Después de la reunión, el trabajo continúa con pasos concretos: acuerdos claros, responsables definidos y un ritmo familiar protegido para que las decisiones sobrevivan más allá de una buena conversación."
        }
      ],
      toolTitle: "La Autoevaluación crea un punto de partida compartido para una conversación más profunda",
      toolParagraphs: [
        "La Autoevaluación ayuda a la familia a identificar qué está funcionando, qué necesita mayor claridad y dónde pueden existir distintas perspectivas sobre responsabilidades, decisiones y sucesión. También le brinda a Gilbert el contexto necesario para que la primera conversación se centre desde el inicio en los temas más importantes y en dónde puede aportar valor."
      ],
      reportNote:
        "Tu reporte individual muestra qué está funcionando, qué podría beneficiarse de mayor claridad y qué conversaciones pueden requerir atención.",
      toolCta: "Ver cómo funciona la Autoevaluación",
      ctaTitle: "¿Listos para tomar la siguiente decisión con mayor claridad?",
      ctaBody:
        "Cuando las responsabilidades, las expectativas o el camino a seguir no están claros, la conversación adecuada puede ayudar a la familia a encontrar una forma práctica de avanzar.",
      ctaButton: "Iniciar una conversación",
      ctaNote: "Empieza por la decisión, la responsabilidad o la transición que hoy necesita mayor claridad."
    },
    services: {
      label: "Servicios",
      title: "El Apoyo Adecuado Depende Del Momento Que Vive Tu Familia",
      intro:
        "Algunas familias necesitan apoyo para una decisión importante. Otras requieren acompañamiento durante una transición, un cambio de responsabilidades o una nueva etapa como propietarios.",
      promiseTitle: "Apoyo diseñado alrededor de la decisión que la familia tiene enfrente",
      promiseBody:
        "Las familias rara vez necesitan más complejidad. Necesitan a las personas adecuadas en la conversación correcta, con suficiente estructura para tomar una decisión y avanzar. Gilbert comienza por entender cómo trabaja la familia hoy y qué conversación se ha vuelto difícil de tener.",
      previewLabel: "Cómo ayuda Gilbert",
      previewTitle: "Cuatro formas de trabajar con Gilbert",
      previewBody:
        "El apoyo puede tomar la forma de un proyecto concreto, orientación para el consejo, coaching ejecutivo o una conversación privada 1:1, según lo que la familia necesite decidir.",
      previewCta: "Explorar Servicios",
      forLabel: "Para Quién Es",
      helpsLabel: "En Qué Ayuda Gilbert",
      outcomeLabel: "Qué Puedes Esperar",
      items: [
        {
          title: "Proyectos de consultoría",
          previewSummary:
            "Proyectos concretos que ayudan a las familias empresarias a aclarar cómo se toman las decisiones, prepararse para la sucesión y acordar responsabilidades y expectativas entre los propietarios.",
          summary:
            "Proyectos concretos que ayudan a las familias empresarias a aclarar cómo se toman las decisiones, prepararse para la sucesión y llegar a acuerdos sobre las responsabilidades y expectativas de los propietarios.",
          forWhom:
            "Familias empresarias, grupos de propietarios, consejos de familia o equipos directivos que enfrentan una transición, una conversación pendiente o una responsabilidad que todavía no se ha definido con claridad.",
          helpsWith:
            "Aclarar el asunto, definir quién debe participar, preparar y facilitar las conversaciones necesarias y convertir los acuerdos en acciones concretas.",
          outcome:
            "Mayor claridad para tomar decisiones, acuerdos documentados, prioridades definidas y una forma concreta de continuar el trabajo después del proyecto."
        },
        {
          title: "Participación en consejos y asesoría",
          previewSummary: "Apoyo para crear o fortalecer un consejo, aclarar sus responsabilidades y forma de trabajo, o incorporarme como consejero independiente o miembro externo de un comité.",
          summary:
            "Apoyo a empresas familiares que están creando o fortaleciendo su consejo, así como a aquellas que buscan incorporar una perspectiva externa mediante un consejero independiente o un miembro de comité.",
          forWhom:
            "Empresas familiares que están creando un consejo por primera vez, que desean fortalecer uno existente o que buscan incorporar a un consejero independiente con experiencia en empresa familiar, liderazgo y gobierno familiar.",
          helpsWith:
            "Definir el propósito, las responsabilidades y la forma de trabajo del consejo; aclarar quién decide qué; identificar la combinación adecuada de consejeros familiares e independientes; y participar directamente como consejero independiente o miembro externo de comité.",
          outcome:
            "Un consejo más eficaz, con responsabilidades claras, mayor claridad sobre quién decide qué y una perspectiva independiente que comprende tanto el negocio como la realidad de una familia empresaria."
        },
        {
          title: "Coaching ejecutivo",
          previewSummary:
            "Coaching para fundadores, ejecutivos y nuevas generaciones que enfrentan cambios de responsabilidad, incorporación al negocio, transiciones de liderazgo o decisiones difíciles.",
          summary:
            "Coaching para líderes que enfrentan cambios en sus responsabilidades, distintas expectativas familiares y decisiones importantes para la empresa.",
          forWhom:
            "Ejecutivos familiares y no familiares, sucesores y líderes que deben tomar decisiones importantes mientras gestionan distintas expectativas dentro de la familia empresaria.",
          helpsWith:
            "Pensar con claridad decisiones difíciles, preparar conversaciones sensibles, aclarar responsabilidades y transformar la tensión en opciones concretas para avanzar.",
          outcome:
            "Un líder que actúa con mayor claridad, se comunica de forma más efectiva y enfrenta la presión de la familia y la empresa sin evitar las conversaciones difíciles."
        },
        {
          title: "Asesoría individual",
          previewSummary:
            "Un espacio privado para propietarios, integrantes de las nuevas generaciones, fundadores o líderes familiares que necesitan pensar con claridad una decisión, una responsabilidad o una conversación difícil.",
          summary:
            "Un espacio privado para propietarios, integrantes de las nuevas generaciones, fundadores o líderes familiares que necesitan pensar con claridad una decisión, una responsabilidad o una conversación difícil.",
          forWhom:
            "Personas que ocupan una posición sensible dentro de la familia empresaria o que se preparan para una conversación relacionada con la propiedad, la sucesión, el liderazgo o la confianza entre familiares.",
          helpsWith:
            "Analizar la situación, distinguir los asuntos personales de los empresariales, preparar la conversación y decidir cuál podría ser el siguiente paso.",
          outcome:
            "Una postura personal más clara, un siguiente paso mejor considerado y mayores posibilidades de abordar la conversación de forma estructurada, en lugar de actuar por impulso."
        }
      ],
      ctaTitle: "Empecemos Con Una Conversación",
      ctaBody:
        "No necesitas tener todo perfectamente definido. Podemos comenzar por entender qué está viviendo tu familia y qué tipo de apoyo podría resultar más útil.",
      diagnosticCta: "Iniciar una conversación",
      aboutCta: "Comenzar la Autoevaluación"
    },
    about: {
      label: "Acerca de Gilbert",
      title: "Experiencia desde dentro de una familia empresaria, para ayudar a otras familias a avanzar con claridad",
      bio: [
        "Gilbert Devlyn forma parte de la tercera generación de una familia empresaria mexicana con más de 90 años de historia. A lo largo de tres generaciones, la familia ha trabajado activamente para dar continuidad a la empresa, preparar a las nuevas generaciones y mantener espacios de decisión tanto para la familia como para el negocio. Como propietario, ejecutivo y consejero de Grupo Devlyn, Gilbert ha vivido de primera mano las decisiones y responsabilidades que surgen cuando familia, propiedad y empresa están estrechamente vinculadas.",
        "Esa experiencia se complementa con preparación profesional en asesoría a familias empresarias, patrimonio familiar, coaching ejecutivo y consejos de administración, incluido el Board Director Diploma de IMD.",
        "Su trayectoria incluye más de 12 años en responsabilidades operativas y ejecutivas. Tras dejar la operación, asumió responsabilidades como consejero no ejecutivo en dos empresas familiares. También preside el Consejo de Familia desde 2020 y el Comité de Prácticas Societarias desde 2025.",
        "También presidió el Consejo NextGen de la Familia Devlyn, enfocado en las nuevas generaciones, y ocupó distintas responsabilidades dentro del grupo, la más reciente como Director de Experiencia & Capital Humano.",
        "Al participar desde la familia, la propiedad, la dirección y el consejo, aprendió a distinguir asuntos que suelen confundirse, hacer más productivas las conversaciones difíciles y ayudar a las familias a tomar decisiones que les permitan avanzar.",
        "A esta experiencia se suma su preparación profesional en asesoría a familias empresarias, patrimonio familiar, coaching ejecutivo y consejos. También participa activamente en conferencias, encuentros y retiros de familias empresarias como ponente y especialista.",
        "Hoy acompaña a otras familias empresarias en momentos de transición, ayudándolas a entender lo que está ocurriendo, abordar las conversaciones que se han pospuesto y avanzar con mayor claridad. Su perspectiva no proviene únicamente del estudio: también nace de haber vivido estas situaciones desde dentro."
      ],
      quickFacts: [
        {
          value: "15+ años",
          label: "como parte de una familia empresaria de tercera generación"
        },
        {
          value: "Cinco perspectivas",
          label: "Tercera generación • Propietario • Ejecutivo • Consejero no ejecutivo • Líder de gobierno familiar"
        },
        {
          value: "Preparación profesional",
          label: "Familias empresarias • Patrimonio familiar • Coaching ejecutivo • Board Director Diploma · IMD"
        }
      ],
      video: {
        label: "",
        title: "Una introducción más profunda",
        body:
          "Este espacio queda preparado para un video más largo donde Gilbert pueda explicar su historia, experiencia vivida y forma de trabajar con familias empresarias antes de presentar la autoevaluación.",
        duration: "Video de 2 min",
        embedUrl: ""
      },
      contextLabel: "Por qué importa haberlo vivido desde dentro",
      contextTitle: "Entiende la realidad de una familia empresaria desde distintas perspectivas",
      contextBody:
        "La mayoría de las familias empresarias sabe cómo operar el negocio. Lo más difícil suele ser ponerse de acuerdo sobre la propiedad, las responsabilidades, las expectativas y las conversaciones que definirán el futuro. Estas preguntas son normales, pero posponerlas puede hacer que las decisiones futuras resulten mucho más difíciles.",
      contextItems: [
        {
          title: "Un Puente Entre Generaciones",
          body:
            "Gilbert entiende tanto a las generaciones mayores que buscan dar continuidad a lo construido como a las nuevas generaciones que intentan encontrar una forma significativa de participar."
        },
        {
          title: "Práctico, No Teórico",
          body:
            "Conoce la diferencia entre las estructuras formales que existen en papel y las formas de trabajar que la familia realmente usa y en las que confía."
        },
        {
          title: "Un Espacio Estructurado Para Conversaciones Difíciles",
          body:
            "Ayuda a hacer una pausa, separar los distintos temas y abordar los asuntos sensibles de forma suficientemente concreta para poder avanzar."
        },
        {
          title: "Confidencialidad En Todo Momento",
          body:
            "Las conversaciones sensibles y la información privada se tratan con cuidado, confianza y discreción durante todo el proceso."
        }
      ],
      familyExperienceTitle: "Experiencia en una familia empresaria",
      familyExperienceItems: [
        "Miembro de la tercera generación de una gran familia empresaria",
        "Propietario",
        "Más de 12 años en responsabilidades operativas y ejecutivas"
      ],
      governanceTitle: "Experiencia en consejos y gobierno familiar",
      governanceItems: [
        "Consejero no ejecutivo desde 2018",
        "Presidente del Consejo de Familia desde 2020",
        "Más de cinco años de participación en comités de consejo",
        "Presidente del Comité de Prácticas Societarias desde 2025"
      ],
      educationTitle: "Formación y certificaciones",
      educationItems: [
        "International MBA (IMBA), University of Denver, con enfoque en consultoría para empresas familiares",
        "Licenciaturas en Administración y Mercadotecnia",
        "Certificate in Family Business Advising — Family Firm Institute",
        "Certificate in Family Wealth Advising — Family Firm Institute",
        "Certified Professional Coach — iPEC",
        "Board Director Diploma · IMD"
      ],
      industryTitle: "Participación en el ámbito de la empresa familiar",
      industryItems: [
        "Encuentros y retiros de familias empresarias",
        "Participación como ponente y especialista",
        "Foros y encuentros especializados en empresa familiar"
      ],
      focusTitle: "Áreas de enfoque",
      focusItems: [
        "Ayudar a los consejos de familia a sostener conversaciones productivas",
        "Ayudar a la familia a definir responsabilidades y formas de trabajo más claras",
        "Preparar la transición de la propiedad y las responsabilidades hacia las nuevas generaciones",
        "Preparar a integrantes de las nuevas generaciones para futuras responsabilidades",
        "Aclarar la función del consejo, sus responsabilidades y cómo se toman las decisiones",
        "Coaching para conversaciones difíciles",
        "Coaching y acompañamiento para integrantes de las nuevas generaciones que comienzan a asumir responsabilidades como propietarios o líderes"
      ],
      testimonialsTitle: "Discreción desde el inicio",
      testimonialsSubtitle:
        "Gran parte de este trabajo implica conversaciones familiares privadas y decisiones sensibles sobre propiedad. Cada relación se trata con discreción y las referencias se comparten directamente cuando resulta apropiado.",
      situationsTitle: "Cuándo puede ayudar este acompañamiento",
      situations: [
        "Una familia que necesita decidir cómo las nuevas generaciones se prepararán para asumir responsabilidades como propietarios y líderes.",
        "Hermanos que necesitan ponerse de acuerdo durante o después de la transición del fundador.",
        "Propietarios que necesitan aclarar responsabilidades, derechos y expectativas.",
        "Consejos de familia que ya existen, pero todavía no cumplen plenamente su propósito.",
        "Un consejo o equipo directivo que necesita distinguir entre asuntos familiares y decisiones de la empresa.",
        "Decisiones importantes que no avanzan porque la conversación necesaria todavía no ha ocurrido."
      ],
      toolTitle: "La Autoevaluación crea un punto de partida compartido",
      toolIntro:
        "Esta breve Autoevaluación ayuda a la familia y a Gilbert a llegar a la primera conversación con un punto de partida compartido y una mejor comprensión de los temas que podrían requerir atención.",
      toolSteps: [
        {
          title: "Completa la Autoevaluación",
          body:
            "Toma aproximadamente 10 minutos. Puedes avanzar a tu ritmo, hacer una pausa y continuar después desde el mismo punto."
        },
        {
          title: "Recibe tu reporte individual",
          body:
            "El reporte muestra qué está funcionando, qué aspectos podrían beneficiarse de mayor claridad y qué conversaciones pueden requerir atención."
        },
        {
          title: "Decide si quieres que Gilbert te contacte para revisar los resultados",
          body:
            "Si lo eliges, Gilbert puede contactarte para conversar sobre los resultados y explorar dónde el acompañamiento puede aportar valor. No hay ninguna obligación."
        }
      ],
      toolReceiveBody:
        "Cada participante recibe únicamente sus propios resultados y no puede ver las respuestas individuales de los demás. Gilbert recibe los resultados y un resumen de la familia que le permite identificar coincidencias y distintas perspectivas antes de la primera conversación.",
      toolCta: "Iniciar la Autoevaluación"
    },
    cookieConsent: {
      title: "Valoramos tu privacidad",
      body:
        "Este sitio usa cookies para guardar tu avance en la autoevaluación y mantener activas las ligas de comparación.",
      privacyLink: "Leer la Política de privacidad",
      accept: "Aceptar cookies",
      reject: "Rechazar"
    },
    privacyPolicy: {
      label: "Privacidad",
      title: "Política de privacidad",
      updated: "Última actualización: 16 de junio de 2026",
      close: "Cerrar",
      intro: [
        "Gilbert Devlyn Advisory",
        "Esta Política de privacidad explica cómo el sitio web, la autoevaluación, las ligas de comparación y las comunicaciones relacionadas recopilan, usan, almacenan y comparten información. Para preguntas de privacidad, escribe a info@gilbertdevlyn.com."
      ],
      sections: [
        {
          title: "1. Quiénes somos",
          body: [
            "Esta Política de privacidad explica cómo Gilbert Devlyn Advisory (\"nosotros\") recopila, usa, almacena y comparte información cuando una persona usa gilbertdevlyn.com, completa la Autoevaluación para familias empresarias, solicita seguimiento o se comunica con nosotros.",
            "Entidad legal: Gilbert Devlyn Advisory.",
            "Dirección comercial: Disponible bajo solicitud.",
            "Email de contacto: info@gilbertdevlyn.com."
          ]
        },
        {
          title: "2. Alcance de esta política",
          body:
            "Esta política aplica al sitio web, la experiencia de autoevaluación, las solicitudes de contacto, los enlaces de comparación y las comunicaciones relacionadas. No aplica a sitios web o servicios de terceros que no controlamos."
        },
        {
          title: "3. Información que recopilamos",
          body:
            "Recopilamos información que proporcionas directamente, información generada por tu uso de la autoevaluación e información técnica limitada necesaria para operar el sitio web.",
          table: {
            headers: ["Categoría", "Ejemplos", "Propósito"],
            rows: [
              [
                "Información de contacto y perfil",
                "Nombre, email, teléfono, país, relación con la empresa familiar, generación y detalles de la función de la persona.",
                "Conectar tu resultado contigo, dar seguimiento, entender el contexto y apoyar las funciones de comparación."
              ],
              [
                "Respuestas y resultados",
                "Respuestas a preguntas, respuestas sin información, puntaje por tema, resultado general, resumen de dónde están las cosas hoy y reportes.",
                "Generar tu resultado, identificar áreas prioritarias y apoyar conversaciones de asesoría."
              ],
              [
                "Información de comparación e invitación",
                "Identificadores de grupo o invitación, email de invitado, etiquetas de relación/generación y estado de comparación.",
                "Permitir que varios miembros de la familia comparen perspectivas sin mostrar respuestas individuales pregunta por pregunta."
              ],
              [
                "Información de seguimiento",
                "Estado de solicitud de contacto, estado de reserva y mensajes o notas que decidas compartir.",
                "Responder tu solicitud y coordinar conversaciones de asesoría."
              ],
              [
                "Información técnica y de cookies",
                "Consentimiento de cookies, borrador guardado, último resultado, registros de almacenamiento del navegador y logs básicos del servidor si están habilitados.",
                "Recordar el avance, mantener usable la evaluación y sostener la seguridad y confiabilidad del sitio."
              ]
            ]
          }
        },
        {
          title: "4. Cómo recopilamos información",
          body: [
            "Directamente de ti cuando completas el perfil, respondes preguntas, solicitas seguimiento o envías una invitación.",
            "Automáticamente mediante cookies y almacenamiento del navegador usados para guardar avance, recordar consentimiento y conectar resultados con el flujo de comparación.",
            "A través de proveedores de servicio que usamos o podríamos usar para alojar el sitio, almacenar resultados, administrar email, enviar notificaciones, operar Airtable o bases similares y programar conversaciones de seguimiento."
          ]
        },
        {
          title: "5. Cómo usamos la información",
          body: [
            "Proporcionar y mejorar la Autoevaluación para familias empresarias.",
            "Generar resultados, puntajes por dimensión, vistas de comparación y reportes descargables.",
            "Responder solicitudes de seguimiento y coordinar conversaciones de asesoría.",
            "Enviar comunicaciones relacionadas con la evaluación, invitaciones, recordatorios o resúmenes si la automatización de email está habilitada.",
            "Mantener registros necesarios para operación, intake de clientes, mejora del servicio, seguridad y cumplimiento legal.",
            "Entender patrones agregados y no identificables sobre cómo las familias usan la evaluación."
          ]
        },
        {
          title: "6. Cookies y almacenamiento del navegador",
          body: [
            "El sitio usa cookies y almacenamiento del navegador para mantener funcional la evaluación. Por ejemplo, la implementación actual guarda consentimiento de cookies, borradores de evaluación, últimos resultados e información de grupo de comparación en el navegador. Si borras cookies o almacenamiento del navegador, tu avance o resultado local podría perderse.",
            "Más adelante podríamos agregar analítica, email, CRM o herramientas de agenda. Si esas herramientas incorporan cookies o tecnologías de seguimiento adicionales, esta política y el aviso de cookies deben actualizarse antes del lanzamiento."
          ]
        },
        {
          title: "7. Cómo compartimos información",
          body: [
            "No vendemos información personal. Compartimos información solo cuando es necesario para operar el sitio, prestar los servicios solicitados y cumplir con la ley.",
            "Con proveedores de servicio, como hosting, email, Airtable o herramientas de base de datos, agenda, generación de reportes/PDF, analítica y contratistas técnicos.",
            "Al solicitar tu reporte, tu perfil, tus respuestas y tus resultados se comparten de forma confidencial con Gilbert Devlyn o miembros autorizados del equipo para preparar el trabajo de asesoría. Compartir tus resultados no te obliga a continuar con una conversación. Tú decides por separado si quieres que Gilbert te contacte.",
            "Los familiares invitados reciben sus propios resultados individuales. Gilbert recibe la comparación combinada para apoyar las conversaciones de asesoría; los demás participantes no reciben tus respuestas individuales.",
            "Con partes legales, regulatorias o de seguridad si se requiere para cumplir la ley, proteger derechos, prevenir fraude o responder solicitudes legales."
          ]
        },
        {
          title: "8. Retención de datos",
          body: [
            "Conservamos información personal solo durante el tiempo razonablemente necesario para los fines descritos en esta política, salvo que la ley requiera o permita un periodo mayor. Los registros de evaluación pueden conservarse para seguimiento, preparación de asesoría, operación interna y registro. Los borradores guardados en tu navegador permanecen hasta que los borres o sean reemplazados.",
            "Los registros de evaluación, eventos de email y solicitudes de contacto se conservan solo durante el tiempo razonablemente necesario para seguimiento de asesoría, operación, seguridad y cumplimiento legal; después se eliminan o anonimizan cuando ya no sean necesarios."
          ]
        },
        {
          title: "9. Seguridad",
          body: [
            "Usamos medidas administrativas, técnicas y organizacionales razonables para proteger la información personal. Ningún sitio web, sistema de almacenamiento o método de transmisión es completamente seguro, por lo que no podemos garantizar seguridad absoluta.",
            "Recomendación operativa: limitar acceso a registros de evaluación a quienes lo necesiten, usar contraseñas fuertes y autenticación de dos factores, evitar compartir credenciales sin protección y eliminar información que ya no sea necesaria."
          ]
        },
        {
          title: "10. Visitantes internacionales y transferencias de datos",
          body:
            "Personas de distintos países, incluyendo México y Estados Unidos, pueden acceder al sitio. La información personal puede procesarse en el país donde operen nuestros proveedores. Al usar el sitio, entiendes que tu información puede transferirse y procesarse en jurisdicciones con leyes de privacidad diferentes a las de tu ubicación."
        },
        {
          title: "11. Tus opciones y derechos",
          body: [
            "Dependiendo de dónde vivas, puedes tener derechos para solicitar acceso, corrección, eliminación, restricción, portabilidad u oposición a ciertos tratamientos de tu información personal. También puedes pedirnos que no te contactemos para comunicaciones de seguimiento.",
            "Para hacer una solicitud, escribe a info@gilbertdevlyn.com. Es posible que necesitemos verificar tu identidad antes de atender la solicitud. Algunas solicitudes pueden estar limitadas por requisitos legales, de seguridad, operación o registro."
          ]
        },
        {
          title: "12. Aviso de privacidad de California",
          body:
            "Si el negocio está sujeto a la California Consumer Privacy Act (CCPA/CPRA), residentes de California pueden tener derechos a conocer, eliminar, corregir, optar por no vender o compartir información, limitar ciertos usos de información sensible y no ser discriminados por ejercer derechos de privacidad. Este borrador asume que el sitio no vende información personal ni la comparte para publicidad conductual entre contextos. Asesoría legal debe confirmar si CCPA/CPRA aplica según ingresos, volumen de registros de California y prácticas de datos."
        },
        {
          title: "13. Menores",
          body:
            "El sitio y la autoevaluación están dirigidos a adultos y participantes de familias empresarias. No están dirigidos a menores de 13 años y no recopilamos intencionalmente información personal de menores de 13 años."
        },
        {
          title: "14. Cambios a esta política",
          body:
            "Podemos actualizar esta Política de privacidad ocasionalmente. Si hacemos cambios materiales, actualizaremos la fecha de \"Última actualización\" y proporcionaremos aviso adicional cuando corresponda."
        },
        {
          title: "15. Contáctanos",
          body: [
            "Para preguntas o solicitudes de privacidad, contacta a:",
            "Gilbert Devlyn Advisory",
            "Email: info@gilbertdevlyn.com",
            "Dirección: Disponible bajo solicitud"
          ]
        }
      ]
    },
    resumeAssessment: {
      label: "Autoevaluación guardada",
      title: "¿Continuar tu Autoevaluación?",
      body:
        "Encontramos una autoevaluación guardada en este navegador. Puedes continuar donde te quedaste o empezar de nuevo con un formulario limpio.",
      answeredLabel: "Respondidas",
      currentLabel: "Pregunta actual",
      updatedLabel: "Último guardado",
      continueCta: "Continuar la Autoevaluación",
      startOverCta: "Empezar de nuevo"
    },
    assessmentIntro: {
      title: "Empieza con una Autoevaluación sencilla",
      body:
        "En aproximadamente 10 minutos, explora cómo toma decisiones y trabaja en conjunto tu familia a través de ocho áreas prácticas.",
      startingPointNote:
        "La Autoevaluación ofrece un punto de partida para conversar. No es un diagnóstico ni pretende definir por sí sola un plan de acción.",
      introBadge: "Punto de partida sencillo",
      languageNote: "Disponible en EN y ES",
      journeyLabel: "Qué ocurre después",
      journey: [
        {
          title: "Crea un punto de partida compartido",
          body:
            "Tus respuestas le brindan a Gilbert contexto antes de la primera conversación, para que puedan enfocarse desde el inicio en los temas más importantes y en dónde su acompañamiento podría aportar valor."
        },
        {
          title: "Responde sin presión",
          body:
            "Las preguntas ayudan a distinguir entre lo que la familia ya tiene claro y aquello que todavía no se ha conversado, sin tratar la incertidumbre como una falla."
        },
        {
          title: "Consulta tus resultados en un mapa visual sencillo",
          body:
            "Recibe un resumen claro de lo que está funcionando, los temas que podrían beneficiarse de mayor claridad y las conversaciones que convendría priorizar."
        }
      ],
      resultSignalsLabel: "Recibes",
      resultSignals: [
        "Una imagen clara de dónde están las cosas hoy",
        "Las conversaciones que pueden necesitar atención primero",
        "Un enlace privado para invitar a familiares y comparar perspectivas"
      ],
      notAuditTitle: "Un punto de partida sencillo y confidencial",
      gilbertContextTitle: "Por qué comenzar con la Autoevaluación",
      gilbertContextBody:
        "La Autoevaluación ayuda a la familia a reconocer qué está funcionando, qué necesita mayor claridad y qué conversación convendría tener primero.",
      coverageLabel: "8 áreas prácticas",
      coverageTitle: "Un mapa compartido para conversaciones que suelen ser difíciles de iniciar",
      coverageBody:
        "La autoevaluación observa la relación entre familia, propiedad y empresa. El objetivo no es producir un veredicto; es ayudar a la familia a ver qué conversaciones necesitan mayor claridad.",
      outcomesLabel: "Qué recibes",
      outcomesTitle: "Un punto de partida práctico",
      outcomes: [
        {
          title: "Mayor claridad sobre la situación actual",
          body:
            "Conoce cómo trabaja hoy la familia en temas de propósito compartido, responsabilidades, propiedad, consejo, sucesión y continuidad."
        },
        {
          title: "Un lenguaje común para conversar",
          body:
            "Utiliza un lenguaje claro y neutral para hablar sobre lo que funciona, lo que necesita mayor claridad y lo que más importa para la familia."
        },
        {
          title: "Orientación para los siguientes pasos",
          body:
            "Identifica los temas que conviene priorizar y los próximos pasos que pueden ayudar a avanzar la conversación familiar."
        }
      ],
      conversationTitle: "Comienza con la Autoevaluación",
      conversationBody:
        "Una vista útil para reuniones familiares, conversaciones de propiedad y discusiones de siguientes pasos.",
      conversationCta: "Iniciar la Autoevaluación",
    },
    intro:
      "Una autoevaluación guiada para comprender ocho áreas prácticas que influyen en cómo la familia toma decisiones y trabaja junta.",
    notAudit:
      "Al solicitar tu reporte, tu perfil, tus respuestas y tus resultados se comparten de forma confidencial con Gilbert. Esta información le permite conocer el contexto antes de la primera conversación e identificar los temas que podrían requerir mayor atención. Tú decides por separado si quieres que Gilbert te contacte. Tus respuestas individuales no se publican ni se comparten con otros integrantes de tu familia.",
    preAssessmentPrivacy: {
      title: "Antes de empezar",
      body:
        "Al solicitar tu reporte, tu perfil, tus respuestas y tus resultados se comparten de forma confidencial con Gilbert. Cada participante recibe sus propios resultados. Gilbert recibe el perfil, las respuestas y los resultados individuales y, cuando participan varios integrantes de una misma familia, un resumen que le permite identificar coincidencias y distintas perspectivas. Esta información se utiliza únicamente para preparar una conversación más enfocada. Compartir tus resultados no te obliga a continuar con una conversación. Tú decides por separado si quieres que Gilbert te contacte. Puedes pausar en cualquier momento; tu avance se conserva en este navegador hasta por 24 horas.",
      primaryCta: "Entiendo y acepto, empezar",
      secondaryCta: "Leer la política de privacidad"
    },
    chooseMode: "Elige una modalidad",
    language: "Idioma",
    modes: {
      full: {
        title: "Completa la Autoevaluación",
        description: "Responde 50 preguntas distribuidas en ocho áreas prácticas. Toma aproximadamente 10 minutos y ofrece a la familia un punto de partida compartido para conversar.",
        meta: "50 preguntas · 10 min. aprox. · Mapa + resultado resumen"
      }
    },
    intake: {
      eyebrow: "Perfil del participante",
      title: "Cuéntanos sobre ti",
      body: "Tu relación con la empresa familiar ayuda a Gilbert a leer los resultados en el contexto correcto.",
      privacyReassurance:
        "Al solicitar tu reporte, tu perfil, tus respuestas y tus resultados se comparten de forma confidencial con Gilbert. Esta información se utiliza únicamente para preparar una conversación más enfocada. Compartir tus resultados no te obliga a continuar con una conversación. Tú decides por separado si quieres que Gilbert te contacte.",
      modeSectionLabel: "Antes De La Autoevaluación",
      formLabel: "Antes de las preguntas",
      formTitle: "Ayúdanos a leer tu resultado en contexto",
      formNote: "Este perfil queda conectado a tu resultado y prepara el flujo de comparación.",
      contextTitle: "Por Qué Esto Va Primero",
      contextBody:
        "La relación con la empresa familiar, la generación y el acceso a información influyen en lo que cada persona puede ver. Este contexto hace que la Autoevaluación sea más fácil de interpretar.",
      nextTitle: "Qué sigue",
      nextSteps: [
        "Completa este perfil breve",
        "Responde la autoevaluación en las ocho áreas prácticas",
        "Recibe un resultado con fortalezas, áreas de claridad y siguientes pasos sugeridos"
      ],
      includesTitle: "Tu Resultado Incluye",
      includes: [
        "Una imagen clara de dónde están las cosas hoy",
        "Puntajes por tema",
        "Solicitud de reporte resumen",
        "Estructura lista para comparación"
      ],
      privacyTitle: "Uso Del Perfil",
      privacyNote:
        "Las comparaciones identifican a las personas por su relación con la empresa y su generación, no por sus respuestas individuales pregunta por pregunta.",
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      email: "Email",
      emailPlaceholder: "tu@correo.com",
      phone: "Teléfono",
      phoneCountry: "Código de país",
      phonePlaceholder: "Número de teléfono",
      relationship: "Relación con la empresa familiar",
      relationshipPlaceholder: "Selecciona una relación",
      relationshipOther: "Por favor especifica",
      relationshipOtherPlaceholder: "Describe tu relación",
      generation: "¿A qué generación perteneces?",
      generationPlaceholder: "Selecciona generación",
      country: "País",
      countrySearchPlaceholder: "Buscar país",
      countryNoResults: "No se encontraron países",
      required: "Requerido",
      requiredNote: "Completa todos los campos para continuar.",
      privacyAgreement: "Al continuar, aceptas nuestra",
      privacyLink: "Política de privacidad",
      invalidEmail: "Ingresa un email válido.",
      invalidPhone: "Ingresa un teléfono válido.",
      completeMessage: "Completa los datos requeridos del perfil para continuar.",
      continue: "Continuar a las preguntas",
      phoneCountryOptions: PHONE_COUNTRY_OPTIONS,
      relationshipOptions: [
        { id: "founder", label: "Fundador" },
        { id: "family-working", label: "Familiar que trabaja en la empresa" },
        { id: "family-not-working", label: "Familiar que no trabaja en la empresa" },
        { id: "shareholder-non-family", label: "Accionista (no familiar)" },
        { id: "spouse-partner", label: "Cónyuge o pareja de un familiar" },
        { id: "other", label: "Otro" }
      ],
      generationOptions: [
        { id: "first", label: "Primera generación (fundador)" },
        { id: "second", label: "Segunda generación" },
        { id: "third-plus", label: "Tercera generación o posterior" }
      ],
      countryOptions: [
        { id: "mexico", label: "México" },
        { id: "united-states", label: "Estados Unidos" },
        { id: "canada", label: "Canadá" },
        { id: "colombia", label: "Colombia" },
        { id: "spain", label: "España" },
        { id: "other", label: "Otro" }
      ]
    },
    start: "Comenzar",
    back: "Atrás",
    next: "Siguiente",
    finish: "Ver resultado",
    questionOf: "Pregunta",
    of: "de",
    pillar: "Tema",
    scorePrompt: "¿Qué tan cierto es esto para tu familia hoy?",
    scale: [
      "No es cierto para nosotros",
      "Rara vez es cierto",
      "A veces es cierto",
      "Frecuentemente es cierto",
      "Mayormente es cierto",
      "Es muy cierto para nosotros"
    ],
    scaleNote:
      "Consejo: Puedes presionar 0-5 en tu teclado para elegir una respuesta y luego presionar Enter o Espacio para continuar. Elige No estoy seguro / No sé cuando no tengas suficiente visibilidad. No contará contra el puntaje.",
    scaleAnchors: [
      "No es cierto para nosotros",
      "Rara vez es cierto",
      "A veces es cierto",
      "Frecuentemente es cierto",
      "Mayormente es cierto",
      "Es muy cierto para nosotros"
    ],
    unknownOption: {
      label: "No lo sé",
      body: "No tengo suficiente información para responder."
    },
    transparencyInsight: {
      label: "Señal de transparencia",
      title: "Parte de la información puede no estar llegando a todos",
      body:
        "Varias respuestas fueron marcadas como no conocidas. Eso no reduce el puntaje, pero sí señala áreas donde la información sobre responsabilidades o decisiones puede no ser visible para todos los familiares.",
      countLabel: "Respuestas sin información",
      pillarLabel: "Pilares más afectados"
    },
    loadingTitle: "Preparando tu resultado",
    loadingBody: "Tus respuestas se están organizando en las ocho áreas prácticas.",
    overallScore: "Puntaje general",
    maturityStage: "Dónde están las cosas hoy",
    pillarScores: "Vista por tema",
    noScore: "Sin puntaje",
    whatCanDo: "Qué puede hacer la familia",
    consultantSupport: "Cómo puede ayudar Gilbert",
    reflection: "Resultado",
    downloadPdf: "Solicitar reporte resumen",
    retake: "Comenzar de nuevo",
    viewFull: "Ver resumen por tema",
    fullCtas: [
      "Profundizar en estos temas",
      "Hablar siguientes pasos con Gilbert",
      "Solicitar reporte resumen"
    ],
    comparison: {
      inviteTitle: "Invitar a otro familiar",
      inviteBody:
        "Ingresa su email y enviaremos una invitación privada para que complete la autoevaluación y comparen perspectivas.",
      invitePrivacyNote:
        "Solo se comparan diferencias por pilar. Las respuestas individuales no se comparten pregunta por pregunta.",
      inviteEmail: "Email del familiar",
      inviteEmailPlaceholder: "familiar@correo.com",
      generateInvite: "Abrir invitación por email",
      sendingInvite: "Abriendo email...",
      copyInvite: "Copiar invitación",
      copied: "Liga copiada",
      inviteReady: "Email de invitación listo",
      inviteSent: "Email de invitación listo",
      inviteSentBody: "Tu aplicación de email abrió una invitación privada para {email}. Envíala cuando estés listo.",
      inviteSentModalTitle: "Invitación enviada por email",
      inviteSentModalBody:
        "Enviamos la liga privada de grupo a {email}. Esa persona puede abrir el email y completar la autoevaluación dentro del mismo grupo de comparación.",
      inviteSentModalDone: "Listo, guardar Autoevaluación",
      inviteNote:
        "La persona invitada recibirá la liga privada de grupo por email.",
      inviteEmailRequired: "Ingresa un email antes de enviar la invitación.",
      inviteSendError: "No pudimos enviar la invitación. Intenta de nuevo.",
      participantCount: "Perspectivas completadas",
      maxNote: "Hasta 3 personas pueden compararse en esta versión.",
      inviteLimit: "Este grupo ya tiene 3 perspectivas completadas.",
      viewComparison: "Ver comparación del grupo",
      saveBeforeComparison:
        "Guarda este resultado solicitando tu reporte resumen antes de ver la comparación del grupo.",
      waitingTitle: "Esperando otra perspectiva",
      waitingBody:
        "La comparación se abrirá automáticamente cuando una segunda persona complete la autoevaluación desde esta liga.",
      pageLabel: "Comparación grupal",
      title: "Comparar perspectivas familiares",
      intro:
        "Esta vista mantiene la comparación sencilla: puntajes por pilar, brechas principales, áreas de convergencia y señales de transparencia según la relación de cada participante con la empresa.",
      privacyNote: "Privacidad: las personas se identifican por su relación con la empresa y su generación, no por nombre.",
      backToResult: "Volver al resultado individual",
      participants: "Perspectivas",
      overall: "General",
      pillarComparison: "Comparación por pilar",
      convergenceTitle: "Áreas de convergencia",
      convergenceBody: "Pilares donde las perspectivas están ampliamente alineadas.",
      noConvergence: "Todavía no hay convergencia clara.",
      divergenceTitle: "Áreas de divergencia",
      divergenceBody: "Pilares con una diferencia mayor a 20 puntos.",
      noDivergence: "No hay diferencias mayores a 20 puntos.",
      transparencyTitle: "Brechas de transparencia",
      transparencyBody:
        "Pilares donde una perspectiva tiene información limitada mientras otra ve la práctica con mayor claridad.",
      noTransparency: "No apareció una brecha importante de transparencia.",
      groupCallCta: "Contactar a Gilbert sobre esta comparación",
      scoreGap: "Brecha",
      unknownResponses: "Sin información"
    },
    footerRights: "© 2026 Gilbert Devlyn Advisory. Todos los derechos reservados.",
    contactEmail: "info@gilbertdevlyn.com"
  }
};
