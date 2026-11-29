// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "29 Nov 2026, 6:53 AM IST";

const QUOTE = {
  "text": "Engineering is the art of directing the great sources of power in nature for the use and convenience of man.",
  "author": "Thomas Tredgold"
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
        "title": "MotoGP Valencia GP: Bezzecchi dominates sprint, Marquez 13th after start drama",
        "source": "Autosport",
        "url": "https://www.autosport.com/motogp/news/motogp-valencia-gp-bezzecchi-dominates-sprint-marquez-13th-after-start-drama/10878638/",
        "img": "https://cdn-1.motorsport.com/images/amp/YBVjgMvY/s6/marco-bezzecchi-aprilia-racing-2.jpg",
        "why": "Marquez's Ducati caught fire on the grid; the restarted 12-lap sprint went to Bezzecchi ahead of Martin and Bastianini."
      },
      {
        "title": "BMW M 1000 RR India launch price Rs 59.90 lakh – 218 hp, 300 kmph",
        "source": "RushLane",
        "url": "https://www.rushlane.com/bmw-m-1000-rr-india-launch-price-rs-59-90-lakh-218-hp-300-kmph-12562122.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/BMW-M-1000-RR-india-launch-price-4.jpg",
        "why": "Imported fully built; the 999cc four now makes 218 hp at 14,500 rpm, 6 hp more than before."
      },
      {
        "title": "150cc to 200cc motorcycle sales Oct 2026 – Pulsar, Apache, Unicorn, FZ, MT15, R15",
        "source": "RushLane",
        "url": "https://www.rushlane.com/150cc-to-200cc-motorcycle-sales-oct-2026-pulsar-apache-unicorn-12562293.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/new-bajaj-pulsar-rs-200-launch-price-usd-forks-tft-display-11.jpg",
        "why": "The segment grew 10.92% to 2,40,506 units; Pulsar (65,292) narrowly led TVS Apache (63,411)."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Hyundai Mercury electric SUV debuts – previews Ioniq M with battery swapping",
        "source": "RushLane",
        "url": "https://www.rushlane.com/hyundai-mercury-electric-suv-debuts-ioniq-m-battery-swapping-12562177.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/new-hyundai-ioniq-mercury-concept-suv-debuts-4.jpg",
        "why": "Shown at Guangzhou; the production Ioniq M is due in H1 2027, with a CATL battery-swap version in development."
      },
      {
        "title": "Hyundai developing first MPV for Indian market, targeting Innova Hycross segment",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/hyundai-developing-first-mpv-for-indian-market-targeting-innova-hycross-segment-136220",
        "img": "https://img.autocarpro.in/autocarpro/3a7a35d2-e810-4898-ba09-e5ded0ec9df1_image.png",
        "why": "Codenamed Ki1i, the C-segment MPV would sit above the Ertiga as the Innova Crysta faces CAFE 3 exit in 2027."
      },
      {
        "title": "Maruti 800 chassis 100014 – a place in automotive history",
        "source": "RushLane",
        "url": "https://www.rushlane.com/maruti-800-first-car-world-vehicle-heritage-12562206.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/Maruti-800-First-Car.jpeg",
        "why": "India's first Maruti 800, delivered 14 Dec 1983, won FIVA's inaugural World Vehicle Heritage Award."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Harvard's tiny UV light chip could help shrink quantum computers",
        "source": "ScienceDaily",
        "url": "https://www.sciencedaily.com/releases/2026/11/261126063333.htm",
        "img": "https://www.sciencedaily.com/images/1920/sidewall-poled-lithium-niobate-device.webp",
        "why": "The thin-film lithium niobate chip emits 4.2 mW at 390 nm, about 120 times prior devices at that wavelength."
      },
      {
        "title": "Quantum: 'Five years, that's all we got…'",
        "source": "The Register",
        "url": "https://www.theregister.com/hpc/2026/11/28/quantum-five-years-thats-all-we-got/5312034",
        "img": "https://image.theregister.com/5312040.jpg?imageId=5312040&x=0&y=0&cropw=100&croph=100&panox=0&panoy=0&panow=100&panoh=100&width=1200&height=683",
        "why": "Surface-code error correction can need 500 to 2,000 physical qubits per logical qubit; today's machines run only a handful."
      },
      {
        "title": "Quantum leap: computing's next frontier takes shape",
        "source": "Taipei Times (AFP)",
        "url": "https://www.taipeitimes.com/News/biz/archives/2026/11/29/2003868561",
        "img": "https://img.taipeitimes.com/images/2026/11/29/P09-261129-310.jpg",
        "why": "The European Commission plans to earmark up to €50 billion for quantum computing and AI."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Funding and acquisitions in Indian startups this week [Nov 23 – Nov 28]",
        "source": "Entrackr",
        "url": "https://entrackr.com/report/weekly-funding-report-weekly-funding-report/funding-and-acquisitions-in-indian-startups-this-week-nov-23-nov-28-12848137",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/11/28/feature-image-2026-11-28-10-39-49.png",
        "why": "15 startups raised $190.18M, down over 34% week on week; travel brand Bloom's $75M round led."
      },
      {
        "title": "Delhivery takes Warburg Pincus, BII to arbitration over Ecom Express deal",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/delhivery-takes-warburg-pincus-bii-to-arbitration-over-ecom-express-deal/",
        "img": "https://asset.inc42.com/2026/04/delhivery-block-deal-featured.png",
        "why": "Delhivery seeks ₹51.9 Cr in indemnity claims at SIAC over its ~₹1,369 Cr Ecom Express buy."
      },
      {
        "title": "Warning labels to put D2C food brands' 'healthier' pitch to the test",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/warning-labels-to-put-d2c-food-brands-healthier-pitch-to-the-test/",
        "img": "https://asset.inc42.com/2026/11/SC-to-FSSAI-social.jpg",
        "why": "The Supreme Court told FSSAI to bring front-of-pack high sugar, fat and salt warnings; brands get 365 days to comply."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "India's GDP growth likely to stay above 7% in Q2FY27 despite headwinds",
        "source": "Business Today",
        "url": "https://www.businesstoday.in/latest/economy/story/indias-gdp-growth-likely-to-stay-above-7-in-q2fy27-despite-headwinds-569788-2026-11-27",
        "img": "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202611/6b08e18b9388c-bank-of-baroda-bob-expects-gdp-growth-of-74-to-75--while-icra-has-also-projected-75--higher-274858303-16x9.jpeg",
        "why": "A Reuters poll sees 7.6% growth, above RBI's 7.2%; official data is due 30 November."
      },
      {
        "title": "RBI clubs 25 card payment circulars into a single framework",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/rbi-clubs-25-card-payment-circulars-into-a-single-framework/",
        "img": "https://asset.inc42.com/2026/11/RBI-social-1.jpg",
        "why": "The new card directions apply immediately; MDR for small merchants up to ₹20 lakh turnover is capped at 0.4%."
      },
      {
        "title": "BMW Group India eyes 20,000 car sales in 2026, expects double-digit growth",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/bmw-group-india-eyes-20000-car-sales-in-2026-expects-double-digit-growth-136208",
        "img": "https://img.autocarpro.in/autocarpro/2dfb6b1b-84db-4a4c-a94d-93e2865b4795_BMW-i5-LWB.png",
        "why": "BMW and MINI expect over 20,000 units, up from 18,001 in 2025, after a record 9,075 in H1."
      }
    ]
  },
  {
    "topic": "Design & manufacturing",
    "stories": [
      {
        "title": "Curtains made out of aluminum or wood",
        "source": "Core77",
        "url": "https://www.core77.com/posts/146013/Curtains-Made-Out-of-Aluminum-or-Wood",
        "img": "https://s3files.core77.com/blog/images/lead_n_spotlight/1858309_lead_400_146013_.jpeg",
        "why": "Pablo Octavio's Nolastar links 20 x 20 cm aluminium or wood panels into a curtain, sold by the square metre."
      },
      {
        "title": "Adaptive eyeglasses that automatically adjust for close or distant viewing",
        "source": "Core77",
        "url": "https://www.core77.com/posts/146011/Adaptive-Eyeglasses-that-Automatically-Adjust-for-Close-or-Distant-Viewing",
        "img": "https://s3files.core77.com/blog/images/lead_n_spotlight/1858250_lead_400_146011_.jpg",
        "why": "The VIVIFoCAL S1 Kickstarter passed $200,000; the $340 glasses are due to ship in January."
      },
      {
        "title": "A vintage lighting design classic: Carlo Nason's Sfumato floor lamp",
        "source": "Core77",
        "url": "https://www.core77.com/posts/146023/A-Vintage-Lighting-Design-Classic-Carlo-Nasons-Sfumato-Floor-Lamp",
        "img": "https://s3files.core77.com/blog/images/lead_n_spotlight/1858404_lead_400_146023_.jpg",
        "why": "Nason's 1966 LT316 for Mazzega gives each bulb its own hand-blown glass section."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Sun 29 Nov",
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
    "day": "Mon 30 Nov",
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
    "day": "Tue 1 Dec",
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
    "day": "Wed 2 Dec",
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
  }
];

const RACING = {
  "items": [
    {
      "when": "Today, 29 Nov (race 2:00 PM local)",
      "what": "MotoGP: Valencian GP, Ricardo Tormo (season finale)"
    },
    {
      "when": "1 Dec 2026",
      "what": "MotoGP: Valencia Test, first official run of the 850cc 2027 bikes"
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
  "note": "Saturday's sprint: Bezzecchi won ahead of Martin and Bastianini after Marquez's Ducati caught fire on the grid; Marquez finished 13th after double long-lap penalties. Sunday is his final Grand Prix.",
  "source": {
    "name": "Autosport: Valencia sprint report",
    "url": "https://www.autosport.com/motogp/news/motogp-valencia-gp-bezzecchi-dominates-sprint-marquez-13th-after-start-drama/10878638/"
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
    "title": "Midas",
    "artist": "Maribou State",
    "id": "6VNooTY5w9A9wg1YUsEbKB",
    "why": "A warm, melodic UK electronic track with Holly Walker's vocals, close to the soulful house in your recent plays."
  },
  "playlist": {
    "name": "Weekly Discovery: Electronic Explorations",
    "url": "https://open.spotify.com/playlist/0bjn5wWlxFPY44ColrnZPc",
    "date": "2026-11-23"
  },
  "lately": [
    "Kolter",
    "CHRIS STASSY",
    "Death Grips",
    "dentist",
    "SELKER",
    "Nick Curly"
  ]
};

const LEARN = {
  "term": "Optical correction: designing for the eye",
  "body": "Optical correction means deliberately making a form geometrically wrong so that it looks right, because human perception does not measure the way a ruler does. The visual centre of a field sits slightly above its geometric centre, so a logo or label placed at true centre on a product face reads as sagging and is usually lifted a few percent. Round and pointed forms look smaller than flat ones of the same height, which is why type designers let an 'O' or the apex of an 'A' overshoot the baseline and cap height, and horizontal strokes look heavier than vertical strokes of equal width, so horizontals are drawn thinner. The same logic explains why a perfectly flat panel can look dished and gets a slight crown, and why a constant-radius corner on a box can read as a kink where curvature jumps. The Parthenon's curved stylobate and tapered, swelling columns (entasis) are the classic example, but the popular claim that they were purely optical corrections is overstated: scholars still debate whether the motive was perception, drainage, structure or aesthetics.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Centre",
        "note": "Visual centre sits above the true centre"
      },
      {
        "label": "Overshoot",
        "note": "Round forms pass the line to look equal"
      },
      {
        "label": "Stroke",
        "note": "Horizontals drawn thinner than verticals"
      },
      {
        "label": "Crown",
        "note": "Flat panels get slight convexity",
        "hl": true
      }
    ],
    "caption": "Correct for the eye, not for the ruler."
  },
  "source": {
    "name": "Wikipedia: Entasis",
    "url": "https://en.wikipedia.org/wiki/Entasis"
  },
  "past": [
    "Tolerance stack-up: worst case vs RSS",
    "Fitts's law for physical controls",
    "Form hierarchy: primary, secondary, tertiary",
    "Natural mapping: controls that explain themselves",
    "Poka-yoke: designing out mistakes"
  ]
};

const DESIGN = {
  "name": "BMW R32",
  "designer": "Max Friz",
  "year": "1923",
  "why": "BMW's first motorcycle mounted its flat-twin engine across the frame so both cylinders sat in the cooling airflow, and paired it with shaft drive instead of a messy chain. That clean, logical layout set the template BMW boxers still follow more than a century later.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/BMW_R32_vl_TCE.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:BMW_R32_vl_TCE.jpg"
  },
  "source": {
    "name": "Wikipedia: BMW R32",
    "url": "https://en.wikipedia.org/wiki/BMW_R32"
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
      "model": "Honda Alpha EV (debut)",
      "when": "2 Dec 2026",
      "price": "~₹16 lakh (expected)"
    },
    {
      "model": "JSW Combat SUV (unveil)",
      "when": "Early Dec 2026",
      "price": "₹30–50 lakh (reported est.)"
    },
    {
      "model": "Italjet Dragster 300",
      "when": "4–5 Dec 2026 (India Bike Week)",
      "price": "TBA"
    },
    {
      "model": "Volkswagen Virtus facelift",
      "when": "11 Dec 2026",
      "price": "₹10.7–19.2 lakh (current range)"
    },
    {
      "model": "Hyundai Ioniq P",
      "when": "16 Jan 2027",
      "price": "₹9.8–13 lakh (est.)"
    },
    {
      "model": "Hero Xpulse 450",
      "when": "Early 2027",
      "price": "~₹3 lakh (est.)"
    }
  ],
  "source": {
    "name": "Business Today / Autocar India",
    "url": "https://businesstoday.in/latest/trends/photo/december-car-launches-new-fortuner-honda-alpha-ev-jsw-combat-and-the-one-you-can-actually-buy-567675-2026-11-17"
  }
};

