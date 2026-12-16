// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "16 Dec 2026, 7:04 AM IST";

const QUOTE = {
  "text": "Design is the method of putting form and content together.",
  "author": "Paul Rand"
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
        "title": "Dual ABS, Twin Helmets Mandatory With All 2W From April 2028 – Govt Plans",
        "source": "RushLane",
        "url": "https://www.rushlane.com/dual-abs-twin-helmets-mandatory-with-all-2w-from-april-2028-govt-plans-12563442.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/10/india-two-wheeler-sales-exports-splendor-top-1.jpg",
        "why": "Draft rule would make ABS standard on all L2 bikes above 50cc from April 2028, plus two helmets per sale."
      },
      {
        "title": "Ducati selects Fernandez to replace retired Marquez",
        "source": "Autosport",
        "url": "https://www.autosport.com/motogp/news/ducati-selects-fernandez-to-replace-retired-marquez/10882757/",
        "img": "https://cdn-1.motorsport.com/images/amp/24QeLoNY/s6/marc-marquez-ducati-team-raul-.jpg",
        "why": "Trackhouse releases Raul Fernandez on a two-year Ducati deal, likely opening a seat for Moto2 champion Manu Gonzalez."
      },
      {
        "title": "MotoGP to introduce exclusive paddock from 2027",
        "source": "Autosport",
        "url": "https://www.autosport.com/motogp/news/motogp-to-introduce-exclusive-paddock-from-2027/10882688/",
        "img": "https://cdn-1.motorsport.com/images/amp/6xEwWMm0/s6/paddock.jpg",
        "why": "The premier class gets a separate paddock for sponsors and riders, phased in at circuits with room for it."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "2027 MG Comet facelift to get larger 24kWh battery",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/2027-mg-comet-facelift-to-get-larger-24kwh-battery-441582",
        "img": "https://asset.autocarindia.com/static/news/images/20261215_070455_06cf8e19.png",
        "why": "An LFP pack replaces today's 17.3kWh unit; expect a small premium over the current ₹7.90–9.90 lakh."
      },
      {
        "title": "BMW to unveil electric M3 on January 6",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/bmw-to-unveil-electric-m3-on-january-6-441583",
        "img": "https://asset.autocarindia.com/static/news/images/20261215_071355_a134541f.jpg",
        "why": "M division's first EV debuts at CES on 800V Neue Klasse hardware, with four motors and about 850hp expected."
      },
      {
        "title": "Mercedes-Benz S 680 Guard launched at Rs 12.90 crore",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/mercedes-benz-s-680-guard-launched-at-rs-1290-crore-441576",
        "img": "https://asset.autocarindia.com/static/news/images/20261214_095046_fd9a5105.jpg",
        "why": "VR10-armoured V12 sedan weighs 4,180kg and drops features like rear-axle steering and the sunroof to save weight."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "German startup builds quantum chips with built-in error protection",
        "source": "Interesting Engineering",
        "url": "https://interestingengineering.com/innovation/quantum-chips-prevent-computing-errors",
        "img": "https://cms.interestingengineering.com/wp-content/uploads/2026/12/quantum_1.jpg",
        "why": "TUM spin-off Peak Quantum is part of an EU Chips Act pilot line for superconducting circuits in Garching."
      },
      {
        "title": "Quantinuum Invests $40 Million in Monarch Quantum",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/15/quantinuum-invests-40-million-monarch-quantum/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-15_18-25.png",
        "why": "Convertible notes, with a $20M option, take the San Diego photonics firm's growth capital to $95M."
      },
      {
        "title": "NVision Demonstrates Room-Temperature Quantum Sensing with a Single Molecule",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/15/nvision-room-temperature-quantum-sensing-single-molecule/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-15_17-30.png",
        "why": "A molecule's electron spin read optically without cryogenics, aimed at chip fault inspection and magnetic navigation."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Defence Tech Startup ASTRM Raises $8.3 Mn To Build Battlefield AI Platform",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/defence-tech-startup-astrm-raises-8-3-mn-to-build-battlefield-ai-platform/",
        "img": "https://asset.inc42.com/2026/12/Untitled-Design-21.png",
        "why": "Elevation Capital leads the round for a system linking sensors, drones and command systems for Indian defence."
      },
      {
        "title": "Ex-Tech Mahindra Execs’ AI Venture humanizetech.ai Bags ₹25 Cr",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/ex-tech-mahindra-execs-ai-venture-humanizetech-ai-bags-%e2%82%b925-cr/",
        "img": "https://asset.inc42.com/2026/12/humanizetech-funding-social-.png",
        "why": "First institutional round for agentic AI that automates ERP, CRM and BPM work, funding expansion abroad."
      },
      {
        "title": "Freebuff raises $15M as it bets ads can pay for free AI tools",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/15/freebuff-raises-15m-as-it-bets-ads-can-pay-for-free-ai-tools",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/founders-casual.jpg",
        "why": "YC-backed ad-funded AI assistant reports over 1M users and a $7.5M run rate growing 10% a week."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Flipkart Weighs Shopsy Shutdown Amid Profitability Push",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/flipkart-weighs-shopsy-shutdown-amid-profitability-push/",
        "img": "https://asset.inc42.com/2026/06/flipkart-walmart-social-1.png",
        "why": "Shopsy's daily orders reportedly fell to about 50,000 from 3–4 lakh; Cleartrip is also under review."
      },
      {
        "title": "Atomberg IPO Closes With 132.55X Subscription, NIIs Lead Demand",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/atomberg-ipo-subscribed-126-80x-on-day-3-niis-lead-demand/",
        "img": "https://asset.inc42.com/2026/12/Atomberg-Financials-social-1.png",
        "why": "The fan and appliance maker's ₹1,329.57 Cr issue drew heavy institutional demand; listing is set for December 18."
      },
      {
        "title": "OYO Parent PRISM's IPO Closes With 1.74X Subscription",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/oyo-parent-prisms-ipo-crosses-full-subscription-on-final-day/",
        "img": "https://asset.inc42.com/2025/10/oyo-featured-.jpg",
        "why": "The ₹3,350 Cr issue at ₹12–13 values PRISM at about ₹23,000 Cr; listing expected December 18."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Wed 16 Dec",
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
    "day": "Thu 17 Dec",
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
    "title": "Turnmills",
    "artist": "Maribou State",
    "id": "5m4o1robU6yTvFDXXSrH0F",
    "why": "A warm, melodic UK electronic cut from Maribou State's Kingdoms In Colour, close to the Jamie xx and George FitzGerald in your recent plays."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/6nKxveI9nJXBT99OKmtcnX",
    "date": "2026-12-14"
  },
  "lately": [
    "Jamie xx",
    "Orbital",
    "George FitzGerald",
    "The Field",
    "Caribou",
    "Moderat"
  ]
};

const LEARN = {
  "term": "Curvature combs: reading a curve before the surface",
  "body": "A curvature comb draws spines perpendicular to a curve, each one scaled to the curvature (1/radius) at that point, so it previews how a highlight will travel across the finished surface. A comb whose outline changes smoothly means G2 or better; a sudden jump in spine length at a joint means the curves only meet at G1 (tangent), which reads as a kinked reflection even though the edge looks smooth in wireframe. Where the spines flip to the other side of the curve there is an inflection, a change from convex to concave; unplanned inflections are what make panels look wavy, so they are either placed deliberately or designed out. Clean combs usually come from few control points evenly spaced on a low-degree span, which is why surfacing practice favours simple curves over dense, over-fitted ones. The comb is a check on edges, not the final word: good combs on every boundary still don't guarantee a clean patch, so it is always paired with zebra or highlight analysis on the surface itself.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "G0",
        "note": "Curves touch: comb shows a hard break"
      },
      {
        "label": "G1",
        "note": "Tangent: spine length jumps at the join"
      },
      {
        "label": "G2",
        "note": "Curvature matched: comb outline is smooth",
        "hl": true
      },
      {
        "label": "Inflect",
        "note": "Spines flip side: convex turns concave"
      }
    ],
    "caption": "Read the comb before you build the surface"
  },
  "past": [
    "Ribs and bosses: stiffness without sink marks",
    "Radius hierarchy: ordering fillets from large to small",
    "Gaussian curvature: synclastic, anticlastic, developable",
    "Munsell colour: hue, value and chroma",
    "Mould texture: VDI 3400 grades and draft"
  ]
};

const DESIGN = {
  "name": "Volkswagen Beetle (Type 1)",
  "designer": "Ferdinand Porsche, with body by Erwin Komenda",
  "year": "1938",
  "why": "Every shape on the Beetle serves the package: a rear air-cooled flat-four, a backbone chassis and a single rounded shell that is strong, aerodynamic for its day and simple to press. The form barely changed over a production run of more than 21 million cars, proving how far a clear, honest silhouette can carry a product.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Side_View_of_the_Volkswagen_Beetle.JPG?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Side_View_of_the_Volkswagen_Beetle.JPG"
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
    }
  ],
  "source": {
    "name": "Autocar India: upcoming launches and bike news",
    "url": "https://www.autocarindia.com/car-news/upcoming-car-launches-and-debuts-in-december-2026-441438"
  }
};

