// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "17 Dec 2026, 6:58 AM IST";

const QUOTE = {
  "text": "Make something people want.",
  "author": "Paul Graham"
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
    "topic": "Indian business",
    "stories": [
      {
        "title": "India-EU FTA signed, car import duties to come down",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/industry/india-eu-fta-signed-car-import-duties-to-come-down-441604",
        "img": "https://asset.autocarindia.com/static/news/images/20261216_165133_13e7ed30.jpg",
        "why": "A 1 lakh-car yearly quota for European cars starts at 30–35% duty, falling to 10% by year five."
      },
      {
        "title": "Tata To Invest Rs 4,000 Crore In New Sanand Manufacturing Unit",
        "source": "RushLane",
        "url": "https://www.rushlane.com/tata-to-invest-rs-4000-crore-in-new-sanand-manufacturing-unit-12563536.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2024/05/tata-nexon-sanand-plant-tour-2024-1.jpg",
        "why": "New Gujarat unit due in 2028, part of Tata's push to 13 lakh vehicles a year by FY31."
      },
      {
        "title": "Maruti 2027 Price Hike Up To Rs 30,000 Announced",
        "source": "RushLane",
        "url": "https://www.rushlane.com/maruti-2027-price-hike-up-to-rs-30000-announced-details-12563510.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/09/new-maruti-baleno-review-tracking-2.jpg",
        "why": "January increase on select models, citing input costs; Maruti held 42.72% share in November."
      }
    ]
  },
  {
    "topic": "Motorcycles",
    "stories": [
      {
        "title": "2027 Triumph Tiger 900 range launched from Rs 14.75 lakh",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/2027-triumph-tiger-900-range-revealed-441590",
        "img": "https://asset.autocarindia.com/static/news/images/20261215_134544_e17a2462.jpg",
        "why": "Pro models add radar-based adaptive cruise and blind-spot assist; suspension moves from Marzocchi to Showa."
      },
      {
        "title": "Updated Yamaha MT-15 India launch soon",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/updated-yamaha-mt-15-india-launch-soon-441597",
        "img": "https://asset.autocarindia.com/static/news/images/20261216_101259_13ef155b.jpeg",
        "why": "MT-125-style face with a central projector, revised tank and seat; the 155cc engine is expected unchanged."
      },
      {
        "title": "Honda QC3 Electric Scooter Reaches Showrooms, Deliveries Soon",
        "source": "RushLane",
        "url": "https://www.rushlane.com/honda-qc3-electric-scooter-reach-showroom-deliveries-soon-12563539.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-honda-qc3-reach-showrooms-delivery-starts-soon.jpg",
        "why": "₹1.35 lakh scooter with a fixed 3kWh battery and 145km certified range, first in five cities."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Scoop! Nissan Patrol India bookings to open in January 2027",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/scoop-nissan-patrol-india-bookings-to-open-in-january-2027-441593",
        "img": "https://asset.autocarindia.com/static/news/images/20261216_065159_934e0663.jpg",
        "why": "CBU Y63 Patrol with a 425hp twin-turbo V6, imported by demand rather than a fixed allocation."
      },
      {
        "title": "Mercedes-AMG GLC 53 Electric revealed with up to 680hp",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/mercedes-amg-glc-53-electric-revealed-with-up-to-680hp-441592",
        "img": "https://asset.autocarindia.com/static/news/images/20261216_064331_c63e6e49.jpg",
        "why": "Same 94kWh pack as the GLC 400, with 330kW DC charging and a claimed 3.3s 0–100kph."
      },
      {
        "title": "Nissan Skyline Debuts – 3L Twin-Turbo V6, Manual, RWD",
        "source": "RushLane",
        "url": "https://www.rushlane.com/nissan-skyline-globally-debuts-3l-twin-turbo-v6-manual-rwd-12563495.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-nissan-skyline-sedan-debuts-4.jpg",
        "why": "14th-gen sedan keeps a manual and rear drive, with styling drawn from the 10th-generation car."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Physical Intelligence, a startup building AI brains for real-world robots, raises $1.5B",
        "source": "SiliconANGLE",
        "url": "https://siliconangle.com/2026/12/16/physical-intelligence-a-startup-building-ai-brains-for-real-world-robots-raises-1-5b-in-funding/",
        "img": "https://images.siliconangle.com/blogs.dir/1/files/2026/12/Screenshot-from-2026-12-17-06-38-15.png",
        "why": "Valued at $20.6B, it also showed π1, an 8B-parameter model built from scratch for robot actions."
      },
      {
        "title": "Xanadu Releases PennyLane 2.0 for Fault-Tolerant Quantum Computing",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/16/xanadu-releases-pennylane-2-fault-tolerant-quantum-computing/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-16_18-18.png",
        "why": "Compiles programs that took hours on v0.45 in about three minutes on a laptop, in open beta."
      },
      {
        "title": "VyomIC Bags $11.5 Mn To Manufacture Satellites",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/vyomic-bags-11-5-mn-to-manufacture-satellites/",
        "img": "https://asset.inc42.com/2026/12/vyomic_soc.png",
        "why": "Rainmatter-led round for a LEO navigation constellation that works without GPS, targeting 250 satellites by 2033."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Aktoria Robotics Raises $6 Mn To Scale Robot Data Collection",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/aktoria-robotics-raises-6-mn-to-scale-robot-data-collection/",
        "img": "https://asset.inc42.com/2026/12/Aktoria-Robotics-Cofounder-SM.png",
        "why": "Accel-led seed for a data layer for humanoids and mobile manipulators, run from a Noida robot facility."
      },
      {
        "title": "Deeptech Startup Dynolt Raises $5 Mn To Scale EV Charger Manufacturing",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/deeptech-startup-dynolt-raises-5-mn-to-scale-ev-charger-manufacturing/",
        "img": "https://asset.inc42.com/2026/12/Untitled-Design-5.png",
        "why": "Funds a Bengaluru plant above 1 million units a year; it says 100,000+ chargers are already deployed."
      },
      {
        "title": "Fintech VC Ribbit Capital eyes $1.5B across three new funds",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/16/fintech-vc-ribbit-capital-eyes-1-5b-across-three-new-funds/",
        "img": "https://techcrunch.com/wp-content/uploads/2018/09/fullsizeoutput_5.jpeg",
        "why": "SEC filings show three $500M vehicles; recent bets include Cognition, Enigma and Mach Industries."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Thu 17 Dec",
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
    "day": "Fri 18 Dec",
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
    "day": "Sat 19 Dec",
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
  "note": "Off-season. MotoGP has confirmed new 2027 start times: Sprints at 16:00 and Grands Prix at 15:00 local time, with Sunday warm-up dropped.",
  "source": {
    "name": "motogp.com and Crash.net: 2027 calendar",
    "url": "https://www.crash.net/motogp/news/1105265/1/motogp-reveals-2027-calendar-confirms-adelaide-and-argentina-dates"
  }
};

const STRAVA = {
  "period": "last 30 days",
  "runs": 3,
  "km": "14.9",
  "latest": {
    "date": "22 Nov",
    "km": "11.0",
    "pace": "8:27"
  }
};

const MUSIC = {
  "song": {
    "title": "Enjoy Your Life",
    "artist": "Romy",
    "id": "2wwXXUy6P0TCqDNsU0ygm5",
    "why": "Romy of The xx going full dancefloor on her solo album Mid Air, a close neighbour to the Jamie xx tracks you keep returning to."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/6nKxveI9nJXBT99OKmtcnX",
    "date": "2026-12-14"
  },
  "lately": [
    "Cocteau Twins",
    "Bicep",
    "Slowdive",
    "Kiasmos",
    "Skepta",
    "BUNT."
  ]
};

const LEARN = {
  "term": "Gloss units: specifying sheen in CMF",
  "body": "Gloss is measured as specular reflectance in gloss units (GU) with a glossmeter, using the geometries in ISO 2813 and ASTM D523: 60° for most surfaces, 20° for high gloss (above about 70 GU at 60°) and 85° for matte finishes (below about 10 GU at 60°). Readings at different angles are not interchangeable, so a CMF spec must always name the geometry, for example \"5 GU @ 60°\"; a bare number is not a specification. High gloss is unforgiving: it reveals every sink mark, flow line and surface wave, while low gloss and texture hide them, which is why moulded housings are so often matte with a small glossy accent. Two parts in the same colour but different gloss read as a colour mismatch, because gloss changes how much white surface reflection mixes into what the eye sees, and dark colours show it most. Gloss also changes with use: matte textures burnish and turn shiny where hands rub, so approve samples after wear testing, not only fresh from the tool.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "85°",
        "note": "Matte: below ~10 GU measured at 60°"
      },
      {
        "label": "60°",
        "note": "Universal angle for mid-gloss surfaces",
        "hl": true
      },
      {
        "label": "20°",
        "note": "High gloss: above ~70 GU measured at 60°"
      },
      {
        "label": "Spec",
        "note": "Always state the angle: 5 GU @ 60°"
      }
    ],
    "caption": "A gloss number means nothing without its angle"
  },
  "past": [
    "Curvature combs: reading a curve before the surface",
    "Ribs and bosses: stiffness without sink marks",
    "Radius hierarchy: ordering fillets from large to small",
    "Gaussian curvature: synclastic, anticlastic, developable",
    "Munsell colour: hue, value and chroma"
  ]
};

const DESIGN = {
  "name": "Chemex Coffeemaker",
  "designer": "Peter Schlumbohm",
  "year": "1941",
  "why": "Schlumbohm, a chemist, turned laboratory glassware into a single hourglass vessel that is both brewer and server, with a wooden collar tied by a leather thong as the only handle on the hot neck. Nothing is decorative and every part has a job, which is why it is in MoMA's collection and is still made in essentially the same form today.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Chemex_Coffeemaker.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Chemex_Coffeemaker.jpg"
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
      "model": "Volkswagen Virtus facelift",
      "when": "Dec 2026 (prices due)",
      "price": "Above ₹10.71–19.20 lakh (est.)"
    },
    {
      "model": "KTM 160 Duke (update)",
      "when": "Dec 2026 (imminent)",
      "price": "~₹1.93 lakh (est.)"
    },
    {
      "model": "Bajaj Pulsar NS160 (TFT update)",
      "when": "Dec 2026 (expected)",
      "price": "~₹1.44 lakh (est.)"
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
    },
    {
      "model": "Nissan Patrol (bookings open)",
      "when": "Jan 2027",
      "price": "~₹1.75 crore (est.)"
    }
  ],
  "source": {
    "name": "Autocar India: upcoming launches and bike news",
    "url": "https://www.autocarindia.com/car-news/upcoming-car-launches-and-debuts-in-december-2026-441438"
  }
};
