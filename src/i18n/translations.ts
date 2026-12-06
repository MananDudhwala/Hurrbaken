export type Locale = "en" | "nl";

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    profile: string;
    process: string;
    about: string;
    faq: string;
    cta: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    subtitle: string;
    cta: string;
    imageAlt: string;
    principleLabel: string;
    principleText: string;
    badgeLine1: string;
    badgeLine2: string;
    verticalLabel: string;
  };
  profile: {
    watermark: string;
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    propertyTypes: {
      number: string;
      title: string;
      text: string;
    }[];
    regionsLabel: string;
    regionsList: string;
    regionsNote: string;
  };
  directPurchase: {
    imageAlt: string;
    cardTitle: string;
    cardText: string;
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    paragraph1: string;
    paragraph2: string;
    highlights: string[];
  };
  process: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    startCta: string;
    cta: string;
    phases: {
      initial: string;
      review: string;
      closing: string;
    };
    steps: {
      title: string;
      text: string;
    }[];
  };
  about: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    teamNote: string;
    quote: string;
    description: string;
    pillars: {
      title: string;
      text: string;
    }[];
  };
  faq: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  contact: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    callLabel: string;
    callHours: string;
    sentTitle: string;
    sentText: string;
    form: {
      addressLabel: string;
      addressPlaceholder: string;
      typeLabel: string;
      typePlaceholder: string;
      typeOptions: string[];
      unitsLabel: string;
      unitsPlaceholder: string;
      areaLabel: string;
      areaPlaceholder: string;
      rentLabel: string;
      rentPlaceholder: string;
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      submit: string;
      submitting: string;
      error: string;
      invalidName: string;
      invalidContact: string;
      invalidUnits: string;
      privacy: string;
    };
  };
  footer: {
    address: string;
    contact: string;
    imprint: string;
    privacy: string;
    copyright: string;
  };
}

export const translations: Record<Locale, TranslationContent> = {
  en: {
    meta: {
      title: "Huurbaken — Direct Acquisition of Rented Residential Properties",
      description:
        "Direct buyer of rented apartments and multi-family buildings in Germany. Confidential valuation and direct offer without brokers or open-market listings.",
    },
    nav: {
      profile: "Acquisition Profile",
      process: "Process",
      about: "About Us",
      faq: "FAQ",
      cta: "Offer Property",
      languageLabel: "Language",
    },
    hero: {
      eyebrow: "Direct Acquisition · Nationwide",
      titleLine1: "Rented.",
      titleLine2: "Sold.",
      titleLine3: "Stewarded.",
      subtitle:
        "Looking to sell your rented apartment or multi-family building? We buy directly from owners – without going through the open market.",
      cta: "Offer Property",
      imageAlt: "Rented multi-family building on a residential street",
      principleLabel: "Our Principle",
      principleText: "Sale does not break lease.",
      badgeLine1: "Personal",
      badgeLine2: "& discreet",
      verticalLabel: "Huurbaken · Residential Portfolio",
    },
    profile: {
      watermark: "Profile",
      eyebrow: "Our Acquisition Profile",
      titleLine1: "Two property types.",
      titleLine2: "One clear focus.",
      description:
        "Our focus is on rented residential space in major cities and economically stable metropolitan areas. We review both individual apartments and entire buildings.",
      propertyTypes: [
        {
          number: "01",
          title: "Rented Condominiums",
          text: "Individual apartments in multi-family buildings – whether rented recently or for many years.",
        },
        {
          number: "02",
          title: "Multi-Family Buildings",
          text: "Fully or partially rented residential buildings with multiple units, optionally with a small commercial share.",
        },
      ],
      regionsLabel: "Regions",
      regionsList:
        "Berlin · Hamburg · Rhine-Ruhr · Rhine-Main · Leipzig · Dresden",
      regionsNote: "We are happy to review other locations individually.",
    },
    directPurchase: {
      imageAlt: "Facade of a well-maintained rented residential building",
      cardTitle: "We are the buyer.",
      cardText: "No broker. No forwarding.",
      eyebrow: "Direct Acquisition",
      titleLine1: "Direct means:",
      titleLine2: "directly with us.",
      paragraph1:
        "Huurbaken is itself the buyer of your property – we do not broker it to third parties. Your first conversation is with a dedicated contact person from our acquisition team.",
      paragraph2:
        "After your inquiry, we will contact you personally, align your wishes with our acquisition profile, and transparently explain what additional information we need. If everything fits, you will receive a concrete offer directly from us.",
      highlights: [
        "No brokerage contract",
        "No public marketing",
        "Dedicated contact person",
        "Discreet review",
      ],
    },
    process: {
      eyebrow: "Step by Step",
      titleLine1: "Your sale.",
      titleLine2: "Our roadmap.",
      description:
        "A few key figures are enough for the first contact. If your property fits our acquisition profile, we will discuss with you which documents we need for a purchase offer and how the sale can proceed.",
      startCta: "Start now",
      cta: "Offer Property",
      phases: {
        initial: "Initial Contact",
        review: "Review & Offer",
        closing: "Closing",
      },
      steps: [
        {
          title: "You offer us your property",
          text: "Send us the address, living area, and number of residential units. If you have the current net cold rent at hand, you can include it directly.",
        },
        {
          title: "We discuss your property and your plans",
          text: "We get in touch with you, clarify open questions about the tenancy and condition of the property, and discuss when you would like to sell.",
        },
        {
          title: "We review the documents and inspect",
          text: "Depending on the property, we need a rent roll, lease agreements, and floor plans. We coordinate any viewing so that it fits smoothly with the tenancy.",
        },
        {
          title: "You receive our purchase offer",
          text: "You receive an offer directly from us. Together we go through the purchase price, timeline, and planned handover date. You decide at your own pace.",
        },
        {
          title: "We complete the purchase at the notary",
          text: "Once we agree, we coordinate the notary appointment. You can read the draft purchase agreement in peace beforehand and clarify any questions with the notary.",
        },
        {
          title: "We organize the handover",
          text: "We take over keys and documents. Together we coordinate when your tenants are informed and who they can contact going forward.",
        },
      ],
    },
    about: {
      eyebrow: "About Huurbaken",
      titleLine1: "A buyer",
      titleLine2: "who stays.",
      teamNote: "Dedicated contacts from the first call to handover",
      quote:
        "Huurbaken buys rented residential properties for its own portfolio – not for quick resale.",
      description:
        "Our team combines real estate experience with a clear standard: understandable conversations, reliable commitments, and respectful treatment of owners and tenants.",
      pillars: [
        {
          title: "Direct Buyer",
          text: "No forwarding",
        },
        {
          title: "Personal",
          text: "Dedicated contact",
        },
        {
          title: "Long-Term",
          text: "Hold instead of trade",
        },
      ],
    },
    faq: {
      eyebrow: "Good to Know",
      titleLine1: "Ask first.",
      titleLine2: "Then sell.",
      items: [
        {
          question: "Which documents do you need?",
          answer:
            "For an initial assessment, the address, property type, living area, number of units, and current net cold rent are sufficient. For a binding offer, we generally need floor plans, lease agreements, a rent roll, land register extract, and existing property documents later on. We will tell you exactly what is relevant for your property.",
        },
        {
          question: "How do you determine the purchase price?",
          answer:
            "We consider location, condition, living area, current rental income, and long-term development potential. Since we buy ourselves and are not a broker, you receive a transparent assessment from us followed by a concrete purchase offer.",
        },
        {
          question: "How does the sale work for my tenants?",
          answer:
            "Existing lease agreements remain unchanged – sale does not break lease. We plan viewings discreetly and in close coordination with you. After handover, we inform tenants transparently about the change of ownership and their new contact person.",
        },
      ],
    },
    contact: {
      eyebrow: "Non-Binding Inquiry",
      titleLine1: "Your address.",
      titleLine2: "Our offer.",
      description:
        "The initial key figures are enough. We review your details confidentially and get back to you personally.",
      callLabel: "Prefer to speak directly?",
      callHours: "Monday to Friday, 9 AM – 6 PM",
      sentTitle: "Thank you.",
      sentText: "We will contact you personally shortly.",
      form: {
        addressLabel: "Property address or location",
        addressPlaceholder: "Street, house number, postal code, city",
        typeLabel: "Property type",
        typePlaceholder: "Please select",
        typeOptions: [
          "Condominium",
          "Multi-family building",
          "Residential and commercial building",
        ],
        unitsLabel: "Number of residential units",
        unitsPlaceholder: "e.g. 8",
        areaLabel: "Living area",
        areaPlaceholder: "e.g. 540 m²",
        rentLabel: "Monthly net cold rent",
        rentPlaceholder: "Optional",
        nameLabel: "Your name",
        namePlaceholder: "First and last name",
        contactLabel: "Phone or email",
        contactPlaceholder: "How can we reach you?",
        submit: "Offer Property",
        submitting: "Sending...",
        error: "Could not send your inquiry. Please try again or call us directly.",
        invalidName: "Please enter a valid name (letters only, at least 2 characters).",
        invalidContact: "Please enter a valid phone number (7–15 digits) or email address.",
        invalidUnits: "Please enter a valid number of units (1–9999).",
        privacy:
          "By submitting, you agree to the confidential processing of your details.",
      },
    },
    footer: {
      address: "Company Address",
      contact: "Contact",
      imprint: "Imprint",
      privacy: "Privacy Policy",
      copyright: "© 2026 Huurbaken GmbH",
    },
  },
  nl: {
    meta: {
      title: "Huurbaken — Directe aankoop van verhuurde woningen",
      description:
        "Directe koper van verhuurde appartementen en meergezinswoningen. Vertrouwelijke waardebepaling en een direct bod zonder makelaar of openbare verkoop.",
    },
    nav: {
      profile: "Aankoopprofiel",
      process: "Werkwijze",
      about: "Over ons",
      faq: "FAQ",
      cta: "Woning aanbieden",
      languageLabel: "Taal",
    },
    hero: {
      eyebrow: "Directe aankoop · Landelijk",
      titleLine1: "Verhuurd.",
      titleLine2: "Verkocht.",
      titleLine3: "Verantwoord.",
      subtitle:
        "Wilt u uw verhuurde appartement of meergezinswoning verkopen? Wij kopen rechtstreeks van eigenaren – zonder omweg via de open markt.",
      cta: "Woning aanbieden",
      imageAlt: "Verhuurd meergezinswoning in een woonstraat",
      principleLabel: "Ons principe",
      principleText: "Koop breekt geen huur.",
      badgeLine1: "Persoonlijk",
      badgeLine2: "& discreet",
      verticalLabel: "Huurbaken · Woningportefeuille",
    },
    profile: {
      watermark: "Profiel",
      eyebrow: "Ons aankoopprofiel",
      titleLine1: "Twee objecttypen.",
      titleLine2: "Eén duidelijke focus.",
      description:
        "Onze focus ligt op verhuurde woonruimte in grote steden en economisch stabiele stedelijke regio's. Wij beoordelen zowel losse appartementen als complete panden.",
      propertyTypes: [
        {
          number: "01",
          title: "Verhuurde appartementen",
          text: "Losse woningen in meergezinswoningen – ongeacht of ze kortgeleden of al vele jaren verhuurd zijn.",
        },
        {
          number: "02",
          title: "Meergezinswoningen",
          text: "Volledig of gedeeltelijk verhuurde woongebouwen met meerdere eenheden, desgewenst met een klein commercieel aandeel.",
        },
      ],
      regionsLabel: "Regio's",
      regionsList:
        "Berlijn · Hamburg · Rijn-Ruhr · Rijn-Main · Leipzig · Dresden",
      regionsNote: "Andere locaties beoordelen wij graag individueel.",
    },
    directPurchase: {
      imageAlt: "Gevel van een goed onderhouden verhuurd woongebouw",
      cardTitle: "Wij zijn de koper.",
      cardText: "Geen makelaar. Geen doorverkoop.",
      eyebrow: "Directe aankoop",
      titleLine1: "Direct betekent:",
      titleLine2: "rechtstreeks met ons.",
      paragraph1:
        "Huurbaken is zelf de koper van uw vastgoed – wij bemiddelen niet naar derden. Uw eerste gesprek voert u met een vast aanspreekpunt uit ons aankoopteam.",
      paragraph2:
        "Na uw aanvraag nemen wij persoonlijk contact op, stemmen uw wensen af op ons aankoopprofiel en leggen transparant uit welke informatie wij nog nodig hebben. Als alles past, ontvangt u een concreet bod rechtstreeks van ons.",
      highlights: [
        "Geen makelaarscontract",
        "Geen openbare marketing",
        "Vast aanspreekpunt",
        "Discrete beoordeling",
      ],
    },
    process: {
      eyebrow: "Stap voor stap",
      titleLine1: "Uw verkoop.",
      titleLine2: "Ons stappenplan.",
      description:
        "Voor het eerste contact volstaan enkele kerngegevens. Als uw woning past binnen ons aankoopprofiel, bespreken wij met u welke documenten wij nodig hebben voor een koopbod en hoe de verkoop kan verlopen.",
      startCta: "Nu starten",
      cta: "Woning aanbieden",
      phases: {
        initial: "Eerste contact",
        review: "Beoordeling & Bod",
        closing: "Afronding",
      },
      steps: [
        {
          title: "U biedt ons uw woning aan",
          text: "Stuur ons het adres, de woonoppervlakte en het aantal wooneenheden. Als u de huidige kale huur bij de hand heeft, kunt u die direct vermelden.",
        },
        {
          title: "Wij bespreken uw woning en uw plannen",
          text: "Wij nemen contact met u op, beantwoorden openstaande vragen over de verhuur en de staat van het pand en bespreken wanneer u wilt verkopen.",
        },
        {
          title: "Wij controleren de stukken en bezichtigen",
          text: "Afhankelijk van het object hebben wij een huuroverzicht, huurcontracten en plattegronden nodig. Een eventuele bezichtiging stemmen wij zo af dat deze goed past bij de verhuur.",
        },
        {
          title: "U ontvangt ons koopbod",
          text: "U ontvangt een bod rechtstreeks van ons. Samen nemen wij de koopprijs, de planning en de beoogde overdrachtsdatum door. U beslist in alle rust.",
        },
        {
          title: "Wij ronden de koop af bij de notaris",
          text: "Zodra wij het eens zijn, coördineren wij de notarisafspraak. De conceptkoopakte kunt u vooraf rustig doorlezen en eventuele vragen met de notaris bespreken.",
        },
        {
          title: "Wij organiseren de overdracht",
          text: "Wij nemen sleutels en documenten over. Samen stemmen wij af wanneer uw huurders worden geïnformeerd en bij wie zij voortaan terechtkunnen.",
        },
      ],
    },
    about: {
      eyebrow: "Over Huurbaken",
      titleLine1: "Een koper",
      titleLine2: "die blijft.",
      teamNote: "Vaste aanspreekpunten vanaf het eerste gesprek tot de overdracht",
      quote:
        "Huurbaken koopt verhuurde woningen voor de eigen portefeuille – niet voor snelle doorverkoop.",
      description:
        "Ons team combineert vastgoedervaring met een duidelijke standaard: heldere gesprekken, betrouwbare afspraken en een respectvolle omgang met eigenaren en huurders.",
      pillars: [
        {
          title: "Directe koper",
          text: "Geen doorverkoop",
        },
        {
          title: "Persoonlijk",
          text: "Vast contact",
        },
        {
          title: "Langetermijn",
          text: "Behouden in plaats van handelen",
        },
      ],
    },
    faq: {
      eyebrow: "Goed om te weten",
      titleLine1: "Eerst vragen.",
      titleLine2: "Dan verkopen.",
      items: [
        {
          question: "Welke documenten heeft u nodig?",
          answer:
            "Voor een eerste inschatting volstaan adres, objecttype, woonoppervlakte, aantal eenheden en de huidige kale huur. Voor een bindend bod hebben wij later doorgaans plattegronden, huurcontracten, een huuroverzicht, kadastraal uittreksel en beschikbare objectdocumenten nodig. Wij geven precies aan wat voor uw pand relevant is.",
        },
        {
          question: "Hoe bepaalt u de koopprijs?",
          answer:
            "Wij kijken naar locatie, staat van onderhoud, woonoppervlakte, huidige huurinkomsten en het ontwikkelingspotentieel op lange termijn. Omdat wij zelf kopen en geen makelaar zijn, ontvangt u van ons een navolgbare inschatting gevolgd door een concreet koopbod.",
        },
        {
          question: "Hoe verloopt de verkoop voor mijn huurders?",
          answer:
            "Bestaande huurcontracten blijven ongewijzigd van kracht – koop breekt geen huur. Bezichtigingen plannen wij terughoudend en in nauw overleg met u. Na de overdracht informeren wij de huurders transparant over de eigendomswissel en hun nieuwe aanspreekpunt.",
        },
      ],
    },
    contact: {
      eyebrow: "Vrijblijvende aanvraag",
      titleLine1: "Uw adres.",
      titleLine2: "Ons bod.",
      description:
        "De eerste kerngegevens volstaan. Wij beoordelen uw gegevens vertrouwelijk en nemen persoonlijk contact met u op.",
      callLabel: "Liever direct bellen?",
      callHours: "Maandag t/m vrijdag, 9:00–18:00 uur",
      sentTitle: "Hartelijk dank.",
      sentText: "Wij nemen binnenkort persoonlijk contact met u op.",
      form: {
        addressLabel: "Adres of plaats van het pand",
        addressPlaceholder: "Straat, huisnummer, postcode, plaats",
        typeLabel: "Objecttype",
        typePlaceholder: "Maak een keuze",
        typeOptions: [
          "Appartement",
          "Meergezinswoning",
          "Woon- en winkelpand",
        ],
        unitsLabel: "Aantal wooneenheden",
        unitsPlaceholder: "bijv. 8",
        areaLabel: "Woonoppervlakte",
        areaPlaceholder: "bijv. 540 m²",
        rentLabel: "Maandelijkse kale huur",
        rentPlaceholder: "Optioneel",
        nameLabel: "Uw naam",
        namePlaceholder: "Voor- en achternaam",
        contactLabel: "Telefoon of e-mail",
        contactPlaceholder: "Hoe kunnen wij u bereiken?",
        submit: "Woning aanbieden",
        submitting: "Verzenden...",
        error: "Uw aanvraag kon niet worden verzonden. Probeer het opnieuw of bel ons direct.",
        invalidName: "Vul een geldige naam in (alleen letters, minimaal 2 tekens).",
        invalidContact: "Vul een geldig telefoonnummer (7–15 cijfers) of e-mailadres in.",
        invalidUnits: "Vul een geldig aantal wooneenheden in (1–9999).",
        privacy:
          "Door te verzenden gaat u akkoord met de vertrouwelijke verwerking van uw gegevens.",
      },
    },
    footer: {
      address: "Bedrijfsadres",
      contact: "Contact",
      imprint: "Colofon",
      privacy: "Privacy",
      copyright: "© 2026 Huurbaken GmbH",
    },
  },
};
