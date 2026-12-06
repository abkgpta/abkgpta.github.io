// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "6 Dec 2026, 7:03 AM IST";

const QUOTE = {
  "text": "The life of a designer is a life of fight: fight against the ugliness.",
  "author": "Massimo Vignelli"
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
    "topic": "Deep tech",
    "stories": [
      {
        "title": "OpenAI and Anthropic say newfound cryptography vulnerabilities 'aren't an immediate threat'",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/GettyImages-2268988414.jpg",
        "why": "Both labs separately found weaknesses in the maths behind internet encryption; they're withholding methods and backing post-quantum migration."
      },
      {
        "title": "VTT launches €500 million Kvanttinova chip and quantum hub in Espoo",
        "source": "Quantum Computing Report",
        "url": "https://quantumcomputingreport.com/vtt-launches-e500-million-541-4-million-usd-kvanttinova-chip-and-quantum-hub-in-espoo-alongside-finnish-eu-semiconductor-push/",
        "img": "https://quantumcomputingreport.com/wp-content/uploads/2026/12/image-67.png",
        "why": "A 5,000 m² cleanroom for semiconductors, photonics and quantum, due 2029, with EU Chips Act money."
      },
      {
        "title": "Astrobase Space Technologies raises $75M in Series A led by Peak XV",
        "source": "YourStory",
        "url": "https://yourstory.com/2026/11/astrobase-space-technologies-raises-75m-series-a-led-by-peak-xv",
        "img": "https://images.yourstory.com/cs/2/1a70b4f0170611edbdd8b5d28d859895/Image7jvo-1785407080517.jpg",
        "why": "Bengaluru reusable-rocket startup will fund EVEREST engine hot-fires, its first flight vehicle and a test facility."
      }
    ]
  },
  {
    "topic": "Motorcycles",
    "stories": [
      {
        "title": "Italjet Scooters India Launch Price Rs 5.99 Lakh Onwards",
        "source": "RushLane",
        "url": "https://www.rushlane.com/italjet-scooters-india-launch-price-rs-5-99-lakh-onwards-12562828.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/italjet-dragster-scooters-launched-in-india.jpg",
        "why": "Dragster 300, 459 and 700 at India Bike Week; Motohaus will assemble CKD kits, deliveries from Q2 2027."
      },
      {
        "title": "Kawasaki KLE500 S Launch Price Rs 6.70 Lakh – 52 PS, LCD Display",
        "source": "RushLane",
        "url": "https://www.rushlane.com/kawasaki-kle500-s-launch-price-rs-6-70-lakh-52-ps-lcd-display-12562728.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/2027-Kawasaki-KLE500-S-Launch-price-india-7.jpg",
        "why": "451cc twin dual-sport with a 21-inch front wheel and USD fork, priced Rs 1.8 lakh above the Himalayan 750."
      },
      {
        "title": "The 2026 MotoGP falls list: Who crashed the most?",
        "source": "Crash.net",
        "url": "https://www.crash.net/motogp/news/1111949/1/2026-motogp-falls-list-who-crashed-most",
        "img": "https://www.crash.net/sites/default/files/2026-12/gng_1350154_hires_1600x900.jpg",
        "why": "Alex Marquez topped it with 24 falls; Acosta and Miller had 20 each, Quartararo just 5."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Honda India developing new 1.5 flex fuel hybrid for upcoming midsize SUV",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/honda-india-developing-new-15-litre-flex-fuel-hybrid-for-upcoming-midsize-suv-441515",
        "img": "https://asset.autocarindia.com/static/news/images/20261204_134111_db0d433a.jpeg",
        "why": "An in-house 1.5-litre flex-fuel engine for an over-4m SUV due from 2028, on a platform that can also take CNG or EV."
      },
      {
        "title": "BMW iX3 LWB previewed ahead of Auto Expo debut",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/bmw-ix3-lwb-previewed-ahead-of-auto-expo-debut-441509",
        "img": "https://asset.autocarindia.com/static/news/images/20261204_123623_298806b6.jpg",
        "why": "BMW's first Neue Klasse model for India will be long-wheelbase only and built in Chennai."
      },
      {
        "title": "Mahindra XEV 9e Stiluxe teased before December 8 launch",
        "source": "Autocar India",
        "url": "https://autocarindia.com/car-news/mahindra-xev-9e-stiluxe-teased-before-december-8-launch-441484",
        "img": "https://asset.autocarindia.com/static/news/images/20261203_055636_9eeb7f73.png",
        "why": "Second special edition after the Cineluxe: tan cabin, powered Boss mode and a music-synced roof light."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "From Astrobase To Secret Alchemist — Indian Startups Raised About $219 Mn This Week",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/from-astrobase-to-secret-alchemist-indian-startups-raised-about-219-mn-this-week",
        "img": "https://asset.inc42.com/2026/12/Funding-Galore_Dec-04-Soc-100.jpg",
        "why": "Up 49% from $147 Mn the week before; Astrobase's $75 Mn Series A was the biggest round."
      },
      {
        "title": "Burn, Bust & Broken Bets: India's Startup Shutdowns In 2026",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/burn-bust-broken-bets-indias-startup-shutdowns-in-2026/",
        "img": "https://asset.inc42.com/2026/12/YIR-Startup-Shutdown-2026_Social.jpg",
        "why": "16 startups shut this year, including Rocket and Satvacart; Swiggy and Pocket FM also closed verticals."
      },
      {
        "title": "Nvidia-Backed Baseten Raises $3 Billion to Help Firms Run AI",
        "source": "Bloomberg",
        "url": "https://news.bloombergtax.com/payroll/nvidia-backed-baseten-raises-3-billion-to-help-firms-run-ai",
        "why": "Two tranches at $26B and $30B valuations, co-led by Sands Capital and Altimeter, about double its last mark."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "RBI MPC: Gov Malhotra raises GDP growth projection to 7.5% this year",
        "source": "Business Today",
        "url": "https://www.businesstoday.in/india/story/rbi-mpc-gov-malhotra-raises-gdp-growth-projection-to-7-5-percent-this-year-571189-2026-12-04",
        "img": "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202612/6b12459f6d197-rbi-governor-sanjay-malhotra-projected-a-higher-gdp-growth-for-the-year-during-the-mpc-announcements-044622135-16x9.jpg",
        "why": "Up from 7.1% in October, after July–September GDP grew 7.9%; risks described as evenly balanced."
      },
      {
        "title": "Services PMI rises to 5-month high as export demand recovers",
        "source": "Deccan Herald",
        "url": "https://www.deccanherald.com/business/services-pmi-rises-to-5-month-high-as-export-demand-recovers-4241226",
        "why": "Services PMI hit 56 in November and manufacturing a nine-month high, but services hiring stalled."
      },
      {
        "title": "India's Gross GST Collection Rises 27.2% to ₹2.16 Lakh Crore in November",
        "source": "Moneylife",
        "url": "https://www.moneylife.in/article/indias-gross-gst-collection-rises-272-percentage-to-216-lakh-crore-in-november-refunds-more-than-double/82327.html",
        "why": "Import GST rose 40.7%; refunds more than doubled, so net collections grew 16.8% to ₹1.78 lakh crore."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Sun 6 Dec",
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
    "day": "Mon 7 Dec",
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
    "title": "Music Sounds Better With You",
    "artist": "Stardust",
    "id": "303ccTay2FiDTZ9fZ2AdBt",
    "why": "Thomas Bangalter's 1998 side project with Alan Braxe and Benjamin Diamond: filtered French house in the same vein as the Daft Punk and Modjo in this week's plays."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/22x2MMJpxobbJRbLDY42ar",
    "date": "2026-11-30"
  },
  "lately": [
    "Fleetwood Mac",
    "Phil Collins",
    "Depeche Mode",
    "Modjo",
    "Bronski Beat",
    "Daft Punk"
  ]
};

const LEARN = {
  "term": "Surface degree and control-point economy",
  "body": "A NURBS or Bézier surface is defined by its degree and its control points (CVs), and Class-A modellers try to describe each patch with the lowest point count that can hold the shape, often as a single-span Bézier of degree 5 to 7 rather than a dense multi-span surface. Every extra CV is another place for the highlight to wobble: two neighbouring points nudged slightly out of line produce a ripple that zebra stripes and reflection lines expose instantly, even when the surface looks fine in shaded view. Degree sets how smooth things can be inside the patch: a degree-3 B-spline with simple knots is only curvature-continuous (C2) across its internal knots, so higher-degree, single-span patches give cleaner, more controllable curvature. The control net should also flow with the form, with CV rows roughly following the main feature lines and evenly spaced, because a skewed or crowded net produces uneven parameterisation and lumpy blends. The popular idea that more control points means more control is overstated: past the minimum needed, extra CVs mostly add noise and make the surface harder to keep fair.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Degree",
        "note": "Single span, degree 5–7 for Class-A"
      },
      {
        "label": "Few CVs",
        "note": "Minimum points that can hold the shape",
        "hl": true
      },
      {
        "label": "Net flow",
        "note": "CV rows follow feature lines, evenly spaced"
      },
      {
        "label": "Zebra",
        "note": "Check stripes for ripples and kinks"
      }
    ],
    "caption": "Fewer, well-placed CVs give calmer highlights."
  },
  "source": {
    "name": "Wikipedia: Non-uniform rational B-spline",
    "url": "https://en.wikipedia.org/wiki/Non-uniform_rational_B-spline"
  },
  "past": [
    "Living hinges: designing plastic to fold",
    "Rolling-ball fillets vs curvature-continuous blends",
    "MAYA: Most Advanced Yet Acceptable",
    "Power vs precision grip (Napier)",
    "Developable surfaces and single curvature"
  ]
};

const DESIGN = {
  "name": "Teenage Engineering OP-1 synthesizer",
  "designer": "Teenage Engineering (Jesper Kouthoofd)",
  "year": "2011",
  "why": "It packs a synth, sampler and four-track tape recorder into a thin aluminium slab, with four colour-coded encoders that map directly to matching colours on the screen, so the interface explains itself. The playful graphics and toy-like keys hide a dense, carefully machined instrument, and its language shaped a decade of portable music hardware.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Teenage_Engineering_OP-1_%26_Casio_SK-1.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Teenage_Engineering_OP-1_%26_Casio_SK-1.jpg"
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
