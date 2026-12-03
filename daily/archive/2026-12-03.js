// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "3 Dec 2026, 7:09 AM IST";

const QUOTE = {
  "text": "Between two products equal in price, function and quality, the better looking will outsell the other.",
  "author": "Raymond Loewy"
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
    "topic": "Automotive",
    "stories": [
      {
        "title": "Honda Alpha launched at Rs 18.99 lakh",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/honda-alpha-launched-at-rs-19-lakh-441472",
        "img": "https://asset.autocarindia.com/static/news/images/20261202_074854_2300c71f.jpg",
        "why": "Honda's first India EV: 51.3kWh LFP, 502km ARAI range, built in Rajasthan for export; deliveries from January."
      },
      {
        "title": "Tata to hike prices from December",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/tata-to-hike-prices-from-december-441408",
        "img": "https://asset.autocarindia.com/static/news/images/20261124_112442_64e866b6.jpg",
        "why": "Up to 0.5% on ICE and EV models from 1 Dec, citing input costs; Tata's third hike this year."
      },
      {
        "title": "Spinny Lays Off 50 Employees Amid Automation Push",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/spinny-lays-off-50-employees-amid-automation-push/",
        "img": "https://asset.inc42.com/2026/12/Spinny-Financials-social.png",
        "why": "The used-car marketplace shrank product and tech teams from 225 to 175 as AI agents write most code, ahead of a planned IPO."
      }
    ]
  },
  {
    "topic": "Motorcycles",
    "stories": [
      {
        "title": "New Bajaj Dominar 400 Launched At Rs 2.14 Lakh – TFT, Google Maps",
        "source": "RushLane",
        "url": "https://www.rushlane.com/new-bajaj-dominar-400-launched-at-rs-2-14-lakh-tft-google-maps-12562653.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-bajaj-dominar-400-tft-display-launch-price-4.jpg",
        "why": "A 5-inch TFT with Google Maps mirroring and USB-C replaces the old LCD; the engine is unchanged."
      },
      {
        "title": "TVS iQube ST With Android Auto Launch Price Rs 1.90 Lakh – 212 Km Range",
        "source": "RushLane",
        "url": "https://www.rushlane.com/tvs-iqube-st-with-android-auto-launch-price-rs-1-90-lakh-12562648.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/tvs-iqube-android-auto-launch-price-1.jpg",
        "why": "Top iQube gets Android Auto and Gemini on an 8-inch touchscreen, with a 5.3 kWh battery; first shown at EICMA."
      },
      {
        "title": "Royal Enfield 2026 November Numbers: More Bikes Sold at Home",
        "source": "RushLane",
        "url": "https://www.rushlane.com/royal-enfield-november-2026-sales-up-12562533.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/Himalayan-750.jpeg",
        "why": "Sales rose 10% to 1,10,769; domestic up 12.7% while exports fell 13.9% to 8,843 units."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Quantinuum Demonstrates Real-Time GPU Decoding During Quantum Computation",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/02/quantinuum-real-time-gpu-decoding-quantum-computation/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-02_18-27.png",
        "why": "On Helios, GPU decoding cut the logical error rate about 15-fold, from 10.79% to 0.719% per layer."
      },
      {
        "title": "NSA Urges National Security Systems to Accelerate Post-Quantum Cryptography Migration",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/02/nsa-faster-post-quantum-cryptography-migration/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-02_22-07.png",
        "why": "Flags firmware signatures and hardware roots of trust as hard to update, so PQC must be built in at purchase."
      },
      {
        "title": "Qubit Pharmaceuticals to Close After Six Years in Quantum Drug Discovery",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/02/qubit-pharmaceuticals-to-close-after-six-years-in-quantum-drug-discovery/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/x2cooe_mag8.jpg",
        "why": "The Paris-founded firm, with about 60 staff and seven in-house programs, announced its closure on LinkedIn."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Jeff Dean's new startup Discovery Loop raises whopping $1.2B seed",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/Jeff-Dean.jpg",
        "why": "Led by Radical and Khosla, the 43-person public benefit corp plans to use AI to run research experiments."
      },
      {
        "title": "FarMart Nets $35 Mn To Scale AI Stack",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/farmart-nets-35-mn-to-scale-ai-stack/",
        "img": "https://asset.inc42.com/2026/12/farmart-ftr.png",
        "why": "Series C for the agritech sourcing platform, which says it is EBITDA profitable with about $500M GOV run rate."
      },
      {
        "title": "D2C Perfume Brand Secret Alchemist Raises $6 Mn To Expand Distribution",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/d2c-perfume-brand-secret-alchemist-raises-6-mn-to-expand-distribution/",
        "img": "https://asset.inc42.com/2026/12/Secret-Alchemist-Cofounders-SM.png",
        "why": "Unilever Ventures and DSG led; over half its sales still come from its own website."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Industry, exports power 7.9% GDP growth in Q2, beating expectations again",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/economy/news/india-gdp-gross-domestic-product-q2-fy27-rate-economy-growth-west-asia-crisis-126113000710_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2026-02/19/thumb/fitandfill/1200X628/1771521927-9579.jpg",
        "why": "Manufacturing grew 9.3% and exports 15.3%, while government spending fell for the first time in 11 quarters."
      },
      {
        "title": "Ambani's Jio takes aim at the US enterprise AI market in $480M venture with Accenture",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/02/ambanis-jio-takes-aim-at-the-u-s-enterprise-ai-market-in-480m-venture-with-accenture/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/accenture-ceo-julie-sweet-jio-platforms-md-akash-ambani.jpg",
        "why": "A 50/50 joint venture to build enterprise AI products, tested first inside Reliance businesses; operations from mid-to-late 2027."
      },
      {
        "title": "Indian rupee hits near two-week low on index rebalancing outflows, oil firms return",
        "source": "Reuters (via Business Recorder)",
        "url": "https://www.brecorder.com/news/40451743/indian-rupee-hits-near-two-week-low-on-index-rebalancing-outflows-oil-firms-return",
        "img": "https://i.brecorder.com/large/2026/11/270758541ca9304.webp",
        "why": "Rupee closed at 92.98 per dollar ahead of Friday's RBI decision; markets price a 50 bps hike."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Thu 3 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
      }
    ]
  },
  {
    "day": "Fri 4 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
      }
    ]
  },
  {
    "day": "Sat 5 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
      }
    ]
  },
  {
    "day": "Sun 6 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
      }
    ]
  },
  {
    "day": "Mon 7 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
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
    }
  ],
  "note": "Off-season. At the first 850cc test on 1 Dec, Fabio Quartararo was fastest on his Honda debut, ahead of Fermin Aldeguer and Pedro Acosta.",
  "source": {
    "name": "motogp.com: 2027 pre-season dates",
    "url": "https://www.motogp.com/en/news/2026/09/02/confirmadas-las-fechas-de-la-pretemporada-de-motogp-2027/1088122"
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
    "title": "Says",
    "artist": "Nils Frahm",
    "id": "5626KdflSKfeDK7RJQfSrE",
    "why": "An eight-minute synth arpeggio that slowly opens into piano, from his 2013 live album Spaces: a bridge between the film scores and Aphex Twin in your recent plays."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/22x2MMJpxobbJRbLDY42ar",
    "date": "2026-11-30"
  },
  "lately": [
    "Aphex Twin",
    "Jonny Greenwood",
    "Jon Brion",
    "Stephen Rennicks",
    "Air",
    "Emile Mosseri"
  ]
};

const LEARN = {
  "term": "MAYA: Most Advanced Yet Acceptable",
  "body": "Raymond Loewy's MAYA principle says people are pulled two ways by new products: drawn to novelty but wary of the unfamiliar, so the best design is the most advanced form the public will still recognise and accept. In 2003 Hekkert, Snelders and van Wieringen tested it, rating product designs for typicality (how well they fit their category) and novelty: both independently raised aesthetic preference, but because the two pull against each other, the winners balanced them. That makes MAYA a statement about trade-offs, not a formula, and it is often overstated as 'always be slightly ahead'; acceptance depends on the audience, the category and how often people have seen the new cues. In practice it means keeping the archetype's key signals (proportion, stance, the way a handle or lens reads) while pushing surface, material or detail, then letting each generation shift the baseline of what feels familiar.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Typical",
        "note": "Fits the category: easy to read, can bore"
      },
      {
        "label": "MAYA",
        "note": "New details on a recognisable archetype",
        "hl": true
      },
      {
        "label": "Novel",
        "note": "Fresh but hard to place: can alienate"
      },
      {
        "label": "Exposure",
        "note": "Familiarity grows and the baseline moves"
      }
    ],
    "caption": "Typicality and novelty both lift preference."
  },
  "source": {
    "name": "Hekkert et al. (2003), Br J Psychol",
    "url": "https://doi.org/10.1348/000712603762842147"
  },
  "past": [
    "Power vs precision grip (Napier)",
    "Developable surfaces and single curvature",
    "Dash-to-axle ratio and stance",
    "Optical correction: designing for the eye",
    "Tolerance stack-up: worst case vs RSS"
  ]
};

const DESIGN = {
  "name": "Volkswagen Golf Mk1",
  "designer": "Giorgetto Giugiaro (Italdesign)",
  "year": "1974",
  "why": "Giugiaro replaced the Beetle's curves with crisp flat planes, a near-vertical tailgate and a thick C-pillar, packaging front-wheel drive and a hatchback into a short, upright box that still looked confident. The folded-paper surfaces were cheap to stamp and easy to read, and that two-box template defined the modern hatchback for decades.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/VW_Golf_I_-_photographed_in_2013.JPG?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:VW_Golf_I_-_photographed_in_2013.JPG"
  },
  "source": {
    "name": "Wikipedia: Volkswagen Golf Mk1",
    "url": "https://en.wikipedia.org/wiki/Volkswagen_Golf_Mk1"
  }
};

const FUNDING = {
  "summary": "$190.18M across 15 Indian startup deals, 23–28 Nov, down over 34% from $290M the week before.",
  "rounds": [
    {
      "company": "Bloom",
      "amount": "$75 million",
      "stage": "",
      "sector": "Travel and hospitality"
    },
    {
      "company": "Finnable",
      "amount": "Rs 405 crore",
      "stage": "Series C",
      "sector": "Lending"
    },
    {
      "company": "Ionic Wealth",
      "amount": "Rs 177 crore",
      "stage": "",
      "sector": "Wealth-tech"
    },
    {
      "company": "Green Aero",
      "amount": "$14 million",
      "stage": "Series A",
      "sector": "Aerospace"
    },
    {
      "company": "Vegapay",
      "amount": "$10 million",
      "stage": "Series A",
      "sector": "Fintech"
    },
    {
      "company": "GIVA",
      "amount": "Rs 90 crore",
      "stage": "Debt",
      "sector": "Jewellery"
    }
  ],
  "source": {
    "name": "Entrackr weekly funding report",
    "url": "https://entrackr.com/report/weekly-funding-report-weekly-funding-report/funding-and-acquisitions-in-indian-startups-this-week-nov-23-nov-28-12848137"
  }
};

const LAUNCHES = {
  "items": [
    {
      "model": "JSW Combat PHEV (debut)",
      "when": "3 Dec 2026",
      "price": "~₹40 lakh (est.)"
    },
    {
      "model": "Italjet Dragster 300 (India Bike Week)",
      "when": "4 Dec 2026",
      "price": "TBA"
    },
    {
      "model": "Volkswagen Virtus facelift",
      "when": "11 Dec 2026 (expected)",
      "price": "TBA"
    },
    {
      "model": "Hyundai Ioniq P",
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

