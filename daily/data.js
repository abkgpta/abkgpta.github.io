// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "19 Dec 2026, 6:54 AM IST";

const QUOTE = {
  "text": "Form follows function—that has been misunderstood. Form and function should be one, joined in a spiritual union.",
  "author": "Frank Lloyd Wright"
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
        "title": "Ducati officially names Marc Marquez MotoGP replacement for 2027",
        "source": "Visordown",
        "url": "https://www.visordown.com/news/ducati-officially-names-marc-marquez-motogp-replacement-2027",
        "img": "https://www.visordown.com/sites/default/files/2026-12/gng_1365885_hires.jpg",
        "why": "After Marquez's retirement, Raul Fernandez joins the factory Ducati team alongside Pedro Acosta on a two-year deal through 2028."
      },
      {
        "title": "Harley X350T Launch 13th Jan 2027 – New 350cc Engine",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/harley-x350t-launch-13th-jan-2027-new-350cc-engine-12563604.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/harley-x350t-launch-date.jpg",
        "why": "New 350cc air-oil cooled engine puts a cheaper Harley below the X440T in India's busy 350cc segment."
      },
      {
        "title": "KTM 490 Duke With Twin-Cyl Engine Spied – Launch 2027?",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/ktm-490-duke-with-twin-cyl-engine-spied-launch-2027-12563636.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/upcoming-ktm-490-duke-spied-testing-in-austria-cover.jpg",
        "why": "KTM's new 490 parallel-twin platform is testing in Austria. The CEO targets a 490 Duke unveiling at the end of 2027."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Mahindra Beacon name revealed for production-spec BE 07 eSUV",
        "source": "Autocar India",
        "url": "https://autocarindia.com/car-news/mahindra-beacon-name-revealed-for-production-spec-be-07-suv-441625",
        "img": "https://asset.autocarindia.com/static/news/images/20261218_141042_48903457.jpeg",
        "why": "Mahindra's seven-seat flagship electric SUV on the INGLO platform debuts on January 11, 2027."
      },
      {
        "title": "Tata Motors To Invest ₹4,000 Crore In New Sanand Manufacturing Unit",
        "source": "Autocar Professional",
        "url": "https://autocarpro.in/news/tata-motors-to-invest-rs-4000-crore-in-new-sanand-manufacturing-unit-136611",
        "img": "https://img.autocarpro.in/autocarpro/d26fd930-f170-48c5-9dbc-e0747386ef48_ACI-Image-_29_.png",
        "why": "The new plant starts in 2028 and supports Tata's goals of 1.3 million units of capacity and a 20% PV share by FY31."
      },
      {
        "title": "Nissan Skyline Debuts – 3L Twin-Turbo V6, Manual, RWD",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/nissan-skyline-globally-debuts-3l-twin-turbo-v6-manual-rwd-12563495.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-nissan-skyline-sedan-debuts-4.jpg",
        "why": "The 14th-gen Skyline keeps a twin-turbo V6 with a manual option and RWD as standard."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "India's deep tech ambitions collide with its VCs' risk appetite",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/17/indias-deep-tech-ambitions-collide-with-its-vcs-risk-appetite/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/10/AI-agents.jpg",
        "why": "Deep tech funding hit a record $3.1B in 2026, but first-time funded startups fell 53% to 84."
      },
      {
        "title": "QuantumCT Purchases a D-Wave Gate-Model Quantum Computer for $15M",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/16/quantumct-buys-dwave-gate-model-quantum-computer-15-million/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-16_18-13.png",
        "why": "This is the first customer for D-Wave's gate-model system, a big step beyond its annealing roots."
      },
      {
        "title": "Pasqal and HUMAIN Plan Quantum Computing Integration into HUMAIN Cloud",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/17/pasqal-humain-mou-quantum-computing-integration-humain-cloud/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-17_13-41.png",
        "why": "Pasqal's neutral-atom processor would join HUMAIN Cloud for hybrid CPU-GPU-quantum workflows."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Moody's Cuts Ola Consumer's Rating To Lowest Grade After $66 Mn Loan Default",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/moodys-cuts-ola-consumers-rating-to-lowest-grade-after-66-mn-loan-default/",
        "img": "https://asset.inc42.com/2025/06/ola-cabs-social-1.jpg",
        "why": "ANI Technologies, cut to 'C', missed a $66 Mn term loan repayment and holds about $35 Mn in unrestricted cash."
      },
      {
        "title": "Atomberg Lists At 31% Premium Over IPO Price on NSE",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/atomberg-lists-at-31-premium-over-ipo-price-on-nse/",
        "img": "https://asset.inc42.com/2026/08/Atomberg-social-2.png",
        "why": "Its ₹1,329.6 Cr IPO was subscribed 132.55 times, and the strong debut valued the D2C appliance maker at about ₹9,048 Cr."
      },
      {
        "title": "Blume Ventures To Close Fifth Fund At ₹2,400 Cr To Back Deeptech, AI Startups",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/blume-ventures-to-close-fifth-fund-at-%e2%82%b92400-cr-to-back-deeptech-ai-startups/",
        "img": "https://asset.inc42.com/2024/12/fund-launch-social.png",
        "why": "Fresh early-stage capital (~$260 Mn) for deeptech and AI, with $2–6 Mn first cheques and half reserved for follow-ons."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "RBI faces twin pressure as inflation tops 6%, trade gap hits record",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/amp/economy/news/rbi-faces-twin-pressure-as-inflation-tops-6-trade-gap-hits-record-126121500226_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2026-12/14/thumb/fitandfill/1200X628/1797217212-6904.jpg",
        "why": "Inflation was above RBI's 6% limit for a second month and the trade deficit hit a record. Economists split on a February or April hike."
      },
      {
        "title": "OYO Parent PRISM Makes Stock Market Debut At 3.85% Premium To IPO Price",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/oyo-parent-prism-makes-stock-market-debut-at-3-85-premium-to-ipo-price/",
        "img": "https://asset.inc42.com/2026/12/Oyo-soc-1.jpg",
        "why": "Listed at ₹13.50 for a market cap of about ₹23,840 Cr. Most of the ₹3,350 Cr IPO goes to repaying debt."
      },
      {
        "title": "Stock Market Close: Sensex ends flat, up 68 pts; Nifty at 25,729; Nifty PSU bank top sectoral gainer",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/markets/news/stock-market-live-december-18-nse-bse-sensex-today-nifty50-gift-nifty-oyo-share-price-atomberg-technologies-share-126121800062_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2022-01/21/thumb/fitandfill/1200X628/1642704764-2511.jpg",
        "why": "Sensex at 83,654 in muted trade. PSU banks, pharma and IT led, mid and smallcaps outperformed, and realty lagged."
      }
    ]
  },
  {
    "topic": "Design & manufacturing",
    "stories": [
      {
        "title": "Pocket says it has sold 600K devices as it preps to launch an agent for work automation",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/17/pocket-says-it-has-sold-600k-devices-as-it-preps-to-launch-an-agent-for-work-automation/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/06/Pocket-gadget.jpg",
        "why": "The magnetic phone-puck hardware maker reached a $200M run rate and plans an agentic product at CES."
      },
      {
        "title": "Apple Partners Servify To Bring Self-Service Repair Option To India",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/apple-partners-servify-to-bring-self-service-repair-option-to-india/",
        "img": "https://asset.inc42.com/2026/12/apple-repair-social-.png",
        "why": "Individuals and independent repair shops in India can now buy genuine Apple parts and tools through Servify's portal."
      },
      {
        "title": "The best designs of 2026",
        "source": "Dezeen",
        "url": "https://www.dezeen.com/2026/12/17/best-designs-2026-review/",
        "img": "https://static-2026.dezeen.com/uploads/2026/04/ikea-inflatable-chair-milan-design-week-ps-collection_dezeen_2364_col_4.jpg",
        "why": "Dezeen's year-end picks span IKEA's PS 2026 chair, Jaguar's Type 01 EV and Issey Miyake's Paper Log furniture."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Sat 19 Dec",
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
    "day": "Sun 20 Dec",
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
    "day": "Mon 21 Dec",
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
    "day": "Tue 22 Dec",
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
    "day": "Wed 23 Dec",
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
      "when": "6–7 Feb 2027",
      "what": "MotoGP: official pre-season test, Buriram"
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
  "note": "Off-season. Qatar GP at Lusail follows on 12–14 Mar 2027. Ducati has named Raul Fernandez to replace the retiring Marc Marquez for 2027.",
  "source": {
    "name": "motogp.com: 2027 pre-season dates",
    "url": "https://www.motogp.com/en/news/2026/09/02/2027-motogp-pre-season-dates-confirmed/1088122"
  }
};

const STRAVA = {
  "period": "last 30 days",
  "runs": 2,
  "km": "12.7",
  "latest": {
    "date": "22 Nov",
    "km": "11.0",
    "pace": "8:27"
  }
};

const MUSIC = {
  "song": {
    "title": "Goca Dünya",
    "artist": "Altin Gün",
    "id": "5QO3UJc1gF1ummP75n2b3R",
    "why": "Dutch-Turkish band playing Anatolian psych-funk: the same groove-first, crate-dug sound as the Sababa 5 and Habibi Funk records you've had on lately."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/6nKxveI9nJXBT99OKmtcnX",
    "date": "2026-12-14"
  },
  "lately": [
    "Sababa 5",
    "Hamid Al Shaeri",
    "Khruangbin",
    "Nu Genea",
    "Dar Disku",
    "Kazdoura"
  ]
};

const LEARN = {
  "term": "Zebra analysis: reading continuity in stripes",
  "body": "Zebra analysis reflects a field of parallel light stripes onto a surface, simulating what a studio's strip lights do to a body panel. Because a reflection depends on the surface normal, the stripes are a sensitive test of continuity across a patch boundary: at a G0 joint they jump or offset, at a G1 joint they meet but turn a sharp corner, and at a G2 joint they flow through with a smooth bend. G3 is hard to judge from a still image and is better read by rotating the view or with curvature combs, where the rate of curvature change should look even. The test is view dependent, so check from several directions and stripe widths; a blend can pass in one orientation and kink in another. Zebra is a fast visual screen, not a measurement, so it complements rather than replaces curvature plots and deviation analysis.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "G0",
        "note": "Stripes jump or offset at the seam"
      },
      {
        "label": "G1",
        "note": "Stripes meet but turn a sharp corner"
      },
      {
        "label": "G2",
        "note": "Stripes flow through with a smooth bend",
        "hl": true
      },
      {
        "label": "G3",
        "note": "Even flow; confirm by rotating or combs"
      }
    ],
    "caption": "How stripes cross a patch boundary at each level"
  },
  "source": {
    "name": "Rhino documentation: Zebra command",
    "url": "https://docs.mcneel.com/rhino/8/help/en-us/commands/zebra.htm"
  },
  "past": [
    "Product pareidolia: why fronts read as faces",
    "Gloss units: specifying sheen in CMF",
    "Curvature combs: reading a curve before the surface",
    "Ribs and bosses: stiffness without sink marks",
    "Radius hierarchy: ordering fillets from large to small"
  ]
};

const DESIGN = {
  "name": "Brionvega Algol 11 portable TV",
  "designer": "Marco Zanuso and Richard Sapper",
  "year": "1964",
  "why": "The screen tilts upward on a compact body with a fold-down carry handle, so the set reads like a small pet looking up at you when placed on the floor or a low table. It shows how tilting one plane and adding a single handle can turn a heavy, technical box into a friendly, portable object with a clear posture.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Marco_zanuso_e_richard_sapper,_brionvega_algol_11_tv_portatile,_1964_(triennale).jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Marco_zanuso_e_richard_sapper,_brionvega_algol_11_tv_portatile,_1964_(triennale).jpg"
  }
};

const FUNDING = {
  "summary": "About $410 Mn raised by Indian startups across 28 deals, 7–11 Dec, up 87% from $219 Mn the week before.",
  "rounds": [
    {
      "company": "Navi",
      "amount": "$100 Mn",
      "stage": "",
      "sector": "Fintech"
    },
    {
      "company": "slice",
      "amount": "$100 Mn",
      "stage": "",
      "sector": "Fintech"
    },
    {
      "company": "Oolka",
      "amount": "$45 Mn",
      "stage": "Series B",
      "sector": "Fintech"
    },
    {
      "company": "TBX",
      "amount": "$30 Mn",
      "stage": "Series C",
      "sector": "Fintech"
    },
    {
      "company": "Frido",
      "amount": "$26.9 Mn",
      "stage": "",
      "sector": "Ecommerce"
    },
    {
      "company": "Raphe mPhibr",
      "amount": "$21.6 Mn",
      "stage": "Series C",
      "sector": "Advanced hardware & technology"
    }
  ],
  "source": {
    "name": "Inc42 weekly funding report",
    "url": "https://inc42.com/buzz/from-navi-to-raphe-mphibr-indian-startups-raised-about-410-mn-this-week/"
  }
};

const LAUNCHES = {
  "items": [
    {
      "model": "Mahindra Beacon (electric SUV, debut)",
      "when": "11 Jan 2027",
      "price": "Price not yet indicated"
    },
    {
      "model": "Harley-Davidson X350T",
      "when": "13 Jan 2027",
      "price": "~₹2 lakh (est.)"
    },
    {
      "model": "Tata Safari EV",
      "when": "Mid-Jan 2027 (expected)",
      "price": "₹22.5–30 lakh (est.)"
    },
    {
      "model": "Hyundai Ioniq P (debut)",
      "when": "16 Jan 2027",
      "price": "₹9.8–13 lakh (est.)"
    },
    {
      "model": "Nissan Patrol (bookings open)",
      "when": "Jan 2027",
      "price": "~₹1.75–1.8 crore (est.)"
    }
  ],
  "source": {
    "name": "Rushlane and Autocar India: upcoming launches",
    "url": "https://www.rushlane.com/new-mahindra-beacon-electric-suv-teased-premium-flagship-over-4-7m-launch-11-jan-2027-12563647.html"
  }
};

