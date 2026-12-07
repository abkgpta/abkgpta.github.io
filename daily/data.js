// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "7 Dec 2026, 7:08 AM IST";

const QUOTE = {
  "text": "Plan to throw one away; you will, anyhow.",
  "author": "Fred Brooks"
};

const NOW = [
  {
    "name": "Celestial",
    "date": "15 Nov",
    "note": "A 3D research tool that maps a question as a solar system of topics, now with bring-your-own-key for any AI provider.",
    "url": "https://abkgpta.github.io/celestial/"
  },
  {
    "name": "Ideakicks",
    "date": "24 Oct",
    "note": "Brand system v2, a brand film plan and a pre-launch social media strategy."
  },
  {
    "name": "We Are All Nodes",
    "date": "22 Oct",
    "note": "An interactive five-slide story about mesh networks, made for nNode."
  },
  {
    "name": "nNode",
    "date": "20 Oct",
    "note": "Online store, ecommerce logistics, city maps and a promo video plan."
  },
  {
    "name": "TVET Gujarat",
    "date": "1 Oct",
    "note": "System design research: scope and stakeholder map for technical and vocational education in Gujarat."
  }
];

const NEWS = [
  {
    "topic": "Motorcycles",
    "stories": [
      {
        "title": "Honda pips Hero for top spot in November 2026 ICE two-wheeler sales",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/industry/honda-pips-hero-for-top-spot-in-november-2026-ice-two-wheeler-sales-441474",
        "img": "https://asset.autocarindia.com/static/news/images/20261202_071133_b9470eb9.jpeg",
        "why": "Honda sold 530,197 units to Hero's 529,066; all six big brands fell month-on-month as festive demand faded."
      },
      {
        "title": "Honda ADV160 Arrives At Dealer Showroom – Deliveries To Start Soon",
        "source": "RushLane",
        "url": "https://www.rushlane.com/honda-adv160-arrives-at-dealer-showroom-deliveries-to-start-soon-12562878.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-honda-adv160-scooter-dealer-showroom-first-delivery.jpg",
        "why": "Marketed as India's first E85 flex-fuel scooter, launched at Rs 1.70 lakh in August; handover date still unannounced."
      },
      {
        "title": "Indian Motorcycle boosts PowerPlus engine for 2027, adds new 12.3-inch touchscreen",
        "source": "Visordown",
        "url": "https://visordown.com/news/indian-motorcycle-boosts-powerplus-engine-2027-adds-new-123-inch-touchscreen",
        "img": "https://www.visordown.com/sites/default/files/2026-12/imc_my27_heavyweight_family_0042.jpg",
        "why": "PowerPlus 112 now makes 131bhp using King of the Baggers intake work; all production moves to Spirit Lake, Iowa."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "SCOOP! Honda Avancier India-bound in 2027",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/scoop-honda-avancier-india-bound-in-2027-441510",
        "img": "https://asset.autocarindia.com/static/news/images/20261204_112900_29dd10fa.jpg",
        "why": "Three-row SUV expected as a limited full import, priced above the ZR-V; local Honda models not due until 2028."
      },
      {
        "title": "TechCrunch Mobility: Motional CEO on Zoox, AI, and Hyundai's role in scaling robotaxis",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/06/techcrunch-mobility-motional-ceo-on-zoox-ai-and-hyundais-role-in-scaling-robotaxis/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/laura-major-motional.jpg",
        "why": "Motional launched driverless rides on Uber in Las Vegas after rebuilding its system around an AI-first approach."
      },
      {
        "title": "November 2026 car sales: PV sales grow 10.5 percent YoY",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/industry/november-2026-car-sales-pv-sales-grow-105-percent-yoy-441469",
        "img": "https://asset.autocarindia.com/static/news/images/20261201_134847_66bc1058.jpg",
        "why": "Wholesales topped 4.6 lakh; Tata's EV sales doubled to 15,892 and MG was the only brand up month-on-month."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "UK Government Awards Over £140 Million Across 11 Quantum Computing Firms Under ProQure Phase 1",
        "source": "Quantum Computing Report",
        "url": "https://quantumcomputingreport.com/uk-government-awards-over-140-million-181-8-million-usd-across-11-quantum-computing-firms-under-proqure-phase-1/",
        "img": "https://quantumcomputingreport.com/wp-content/uploads/2026/12/image-81.png",
        "why": "Funds prototypes across five qubit types; Phase 2 offers up to £75 million per company."
      },
      {
        "title": "Infleqtion Wins £14 Million UK ProQure Contract to Build 1,000-Qubit Dual-Species Neutral-Atom System",
        "source": "Quantum Computing Report",
        "url": "https://quantumcomputingreport.com/infleqtion-wins-14-million-18-2-million-usd-uk-proqure-contract-to-build-1000-qubit-dual-species-neutral-atom-system/",
        "img": "https://quantumcomputingreport.com/wp-content/uploads/2026/12/image-96.png",
        "why": "Scales its 100-qubit NQCC system tenfold, using two atom species to speed readout and error correction."
      },
      {
        "title": "Jeff Dean's new startup Discovery Loop raises whopping $1.2B seed",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/Jeff-Dean.jpg",
        "why": "A 43-person public benefit corporation aiming to speed up science, led by Radical Ventures and Khosla."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Fibe Joins Year-End IPO Rush, Issue To Open On December 10",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/lending-tech-startup-fibes-ipo-to-open-on-december-10",
        "img": "https://asset.inc42.com/2026/06/Fibe-ftr-ipo.jpg",
        "why": "Up to ₹750 Cr fresh issue; H1 FY27 profit rose 78.5% to ₹224.6 Cr, listing expected December 17."
      },
      {
        "title": "Exclusive: Simplismart set to raise $42 Mn led by Peak XV at $243 Mn valuation",
        "source": "Entrackr",
        "url": "https://entrackr.com/exclusive/exclusive-simplismart-set-to-raise-42-mn-led-by-peak-xv-at-243-mn-valuation-12862115",
        "why": "Bengaluru AI-inference infrastructure startup's valuation rises 2.6X from its Series B."
      },
      {
        "title": "Cognition reaches $78B valuation just 3 months after hitting $48B",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/05/Scott-wu-headshot-e1780070238342.png",
        "why": "The Devin maker raised over $3 billion; run-rate revenue grew from about $900 million to over $1.4 billion."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "InCred's H1 FY27 Profit Jumps 65% YoY To ₹320 Cr, Eyes Secured Lending Expansion",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/increds-h1-fy27-profit-jumps-65-yoy-to-%E2%82%B9320-cr-eyes-secured-lending-expansion",
        "img": "https://asset.inc42.com/2026/12/soc-1-1.jpg",
        "why": "Results land ahead of its ₹1,494 Cr IPO, open December 9–11 at ₹123–130 a share."
      },
      {
        "title": "OYO parent PRISM fast-tracks IPO, to file RHP next week",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/oyo-parent-prism-fast-tracks-ipo-to-file-rhp-next-week-12866028",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/06/03/prism-2026-06-03-12-23-40.png",
        "why": "Fresh issue likely trimmed to about Rs 3,350 crore, half the June plan; FY26 profit was Rs 994 crore."
      },
      {
        "title": "Walmart to buy back Flipkart employees' shares under ESOP liquidity programme",
        "source": "Entrackr",
        "url": "https://entrackr.com/snippets/walmart-to-buy-back-flipkart-employees-shares-under-esop-liquidity-programme-12864752",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/04/flipkart-esop-2026-12-04-09-48-19.png",
        "why": "Staff can sell up to about 14% of vested shares, planned as annual, as Flipkart moves toward an IPO."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Mon 7 Dec",
    "items": [
      {
        "time": "6:30 AM",
        "title": "Run"
      },
      {
        "time": "7:15 AM",
        "title": "Shower + get ready"
      },
      {
        "time": "7:40 AM",
        "title": "Leave for work"
      },
      {
        "time": "8:00 AM",
        "title": "Work"
      },
      {
        "time": "8:00 PM",
        "title": "Leave office"
      },
      {
        "time": "8:30 PM",
        "title": "Dinner"
      },
      {
        "time": "9:00 PM",
        "title": "Walk / unwind"
      },
      {
        "time": "9:30 PM",
        "title": "Bedtime: be in bed"
      },
      {
        "time": "10:00 PM",
        "title": "Asleep"
      }
    ]
  },
  {
    "day": "Tue 8 Dec",
    "items": [
      {
        "time": "6:00 AM",
        "title": "Wake up"
      },
      {
        "time": "6:30 AM",
        "title": "Run"
      },
      {
        "time": "7:15 AM",
        "title": "Shower + get ready"
      },
      {
        "time": "7:40 AM",
        "title": "Leave for work"
      },
      {
        "time": "8:00 AM",
        "title": "Work"
      },
      {
        "time": "8:00 PM",
        "title": "Leave office"
      },
      {
        "time": "8:30 PM",
        "title": "Dinner"
      },
      {
        "time": "9:00 PM",
        "title": "Walk / unwind"
      },
      {
        "time": "9:30 PM",
        "title": "Bedtime: be in bed"
      },
      {
        "time": "10:00 PM",
        "title": "Asleep"
      }
    ]
  },
  {
    "day": "Wed 9 Dec",
    "items": [
      {
        "time": "6:00 AM",
        "title": "Wake up"
      },
      {
        "time": "6:30 AM",
        "title": "Run"
      },
      {
        "time": "7:15 AM",
        "title": "Shower + get ready"
      },
      {
        "time": "7:40 AM",
        "title": "Leave for work"
      },
      {
        "time": "8:00 AM",
        "title": "Work"
      },
      {
        "time": "8:00 PM",
        "title": "Leave office"
      },
      {
        "time": "8:30 PM",
        "title": "Dinner"
      },
      {
        "time": "9:00 PM",
        "title": "Walk / unwind"
      },
      {
        "time": "9:30 PM",
        "title": "Bedtime: be in bed"
      },
      {
        "time": "10:00 PM",
        "title": "Asleep"
      }
    ]
  },
  {
    "day": "Thu 10 Dec",
    "items": [
      {
        "time": "6:00 AM",
        "title": "Wake up"
      },
      {
        "time": "6:30 AM",
        "title": "Run"
      },
      {
        "time": "7:15 AM",
        "title": "Shower + get ready"
      },
      {
        "time": "7:40 AM",
        "title": "Leave for work"
      },
      {
        "time": "8:00 AM",
        "title": "Work"
      },
      {
        "time": "8:00 PM",
        "title": "Leave office"
      },
      {
        "time": "8:30 PM",
        "title": "Dinner"
      },
      {
        "time": "9:00 PM",
        "title": "Walk / unwind"
      },
      {
        "time": "9:30 PM",
        "title": "Bedtime: be in bed"
      },
      {
        "time": "10:00 PM",
        "title": "Asleep"
      }
    ]
  },
  {
    "day": "Fri 11 Dec",
    "items": [
      {
        "time": "6:00 AM",
        "title": "Wake up"
      },
      {
        "time": "6:30 AM",
        "title": "Run"
      },
      {
        "time": "7:15 AM",
        "title": "Shower + get ready"
      },
      {
        "time": "7:40 AM",
        "title": "Leave for work"
      },
      {
        "time": "8:00 AM",
        "title": "Work"
      },
      {
        "time": "8:00 PM",
        "title": "Leave office"
      },
      {
        "time": "8:30 PM",
        "title": "Dinner"
      },
      {
        "time": "9:00 PM",
        "title": "Walk / unwind"
      },
      {
        "time": "9:30 PM",
        "title": "Bedtime: be in bed"
      },
      {
        "time": "10:00 PM",
        "title": "Asleep"
      }
    ]
  }
];

const RACING = {
  "items": [
    {
      "when": "31 Jan–1 Feb 2027",
      "what": "MotoGP: official pre-season test, Sepang"
    },
    {
      "when": "19–21 Feb 2027",
      "what": "WorldSBK: Australian Round, Phillip Island (season opener)"
    },
    {
      "when": "5–7 Mar 2027",
      "what": "MotoGP: Thai GP, Buriram (season opener)"
    },
    {
      "when": "14 Mar 2027",
      "what": "MotoGP: Qatar GP, Lusail (provisional)"
    }
  ],
  "note": "Off-season. At the first 850cc test in Valencia, Fabio Quartararo topped the times on his Honda debut, ahead of Fermin Aldeguer and Pedro Acosta.",
  "source": {
    "name": "motogp.com and Crash.net: 2027 calendar",
    "url": "https://www.crash.net/motogp/news/1105265/1/motogp-reveals-2027-calendar-confirms-adelaide-and-argentina-dates"
  }
};

const STRAVA = {
  "period": "last 30 days",
  "runs": 4,
  "km": "18.0",
  "latest": {
    "date": "22 Nov",
    "km": "11.0",
    "pace": "8:27"
  }
};

const MUSIC = {
  "song": {
    "title": "Sunsleeper",
    "artist": "Barry Can't Swim",
    "id": "35lxsi9U65JKT03Voj2Dl5",
    "why": "From the Scottish producer's debut album When Will We Land?: warm, piano-led house in the melodic lane of Overmono and Bicep."
  },
  "playlist": {
    "name": "Weekly Discovery Fred again.. KETTAMA Overmono Bicep",
    "url": "https://open.spotify.com/playlist/3WE0sxCqmsfKL3UIVrB7Pd",
    "date": "2026-12-07"
  },
  "lately": [
    "Fred again..",
    "KETTAMA",
    "Overmono",
    "Ian Asher",
    "Nathan Micay",
    "Armand Van Helden"
  ]
};

const LEARN = {
  "term": "Feedforward and feedback: the Interaction Frogger",
  "body": "Wensveen, Djajadiningrat and Overbeeke's Interaction Frogger framework (2004) splits the information a product gives into what comes before an action (feedforward) and what comes after it (feedback). Each can be inherent, arising directly from the physical action itself (a key's travel, a detent's click, a dial's resistance), augmented, added from elsewhere (an LED, a beep, a screen message), or functional, the actual result of the function. The framework judges how tightly action and information are coupled across six aspects: time, location, direction, dynamics, modality and expression; a knob whose indicator moves where, when and as fast as your hand turns it is strongly coupled. Strong inherent coupling lets people learn a device by handling it, which is why good hardware feels self-explanatory before you read anything. The popular idea that a light or a screen can fix any unclear control is overstated: augmented feedback is weakly coupled by nature, so it patches a confusing interaction rather than making it intuitive.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Before",
        "note": "Feedforward: what will this action do?"
      },
      {
        "label": "Action",
        "note": "Inherent: travel, detent, resistance",
        "hl": true
      },
      {
        "label": "Result",
        "note": "Functional: the outcome itself"
      },
      {
        "label": "Augmented",
        "note": "Added cues: light, beep, screen text"
      }
    ],
    "caption": "Couple action and response in time, place and direction."
  },
  "past": [
    "Surface degree and control-point economy",
    "Living hinges: designing plastic to fold",
    "Rolling-ball fillets vs curvature-continuous blends",
    "MAYA: Most Advanced Yet Acceptable",
    "Power vs precision grip (Napier)"
  ]
};

const DESIGN = {
  "name": "Olivetti Divisumma 18 calculator",
  "designer": "Mario Bellini (Olivetti)",
  "year": "1973",
  "why": "Bellini wrapped the printing calculator in a continuous, soft rubber skin with nipple-like keys that rise out of the same surface, so the whole object reads as one tactile body rather than a box with buttons. It shows how a single material decision can set both the form and the feel of an interface, and it made office electronics feel personal and touchable.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Divisumma_18_calculator,_designed_by_Mario_Bellini_%26_A._De_Gregori,_Olivetti_%26_Co.,_Milan,_1973,_plastic_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09676.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Divisumma_18_calculator,_designed_by_Mario_Bellini_%26_A._De_Gregori,_Olivetti_%26_Co.,_Milan,_1973,_plastic_case_-_Museum_f%C3%BCr_Angewandte_Kunst_K%C3%B6ln_-_Cologne,_Germany_-_DSC09676.jpg"
  }
};

const FUNDING = {
  "summary": "About $219 Mn raised by Indian startups, 30 Nov–4 Dec, up 49% from $147 Mn the week before.",
  "rounds": [
    {
      "company": "Astrobase",
      "amount": "$75 Mn",
      "stage": "Series A",
      "sector": "Advanced hardware & technology"
    },
    {
      "company": "FarMart",
      "amount": "$35 Mn",
      "stage": "Series C",
      "sector": "Agritech"
    },
    {
      "company": "Soket AI",
      "amount": "$23 Mn",
      "stage": "Seed",
      "sector": "AI"
    },
    {
      "company": "Ixana",
      "amount": "$16 Mn",
      "stage": "",
      "sector": "Advanced hardware & technology"
    },
    {
      "company": "Ambak",
      "amount": "$15 Mn",
      "stage": "Series A",
      "sector": "Fintech"
    },
    {
      "company": "Ripik.ai",
      "amount": "$14 Mn",
      "stage": "Series B",
      "sector": "AI"
    }
  ],
  "source": {
    "name": "Inc42 weekly funding report",
    "url": "https://inc42.com/buzz/from-astrobase-to-secret-alchemist-indian-startups-raised-about-219-mn-this-week"
  }
};

const LAUNCHES = {
  "items": [
    {
      "model": "Mahindra XEV 9e Stiluxe",
      "when": "8 Dec 2026",
      "price": "Above ₹29.35 lakh (est.)"
    },
    {
      "model": "Volkswagen Virtus facelift",
      "when": "11 Dec 2026",
      "price": "Above ₹10.71–19.20 lakh (est.)"
    },
    {
      "model": "Hyundai Ioniq P (debut)",
      "when": "16 Jan 2027",
      "price": "₹9.8–13 lakh (est.)"
    },
    {
      "model": "Harley-Davidson X350T",
      "when": "Jan 2027 (expected)",
      "price": "~₹2 lakh (est.)"
    }
  ],
  "source": {
    "name": "Autocar India: upcoming car launches in December 2026",
    "url": "https://www.autocarindia.com/car-news/upcoming-car-launches-and-debuts-in-december-2026-441438"
  }
};

