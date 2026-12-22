// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "22 Dec 2026, 7:07 AM IST";

const QUOTE = {
  "text": "Have no fear of perfection—you'll never reach it.",
  "author": "Salvador Dalí"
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
        "title": "Madras High Court Temporarily Bars Foxconn From Launching 'Model A' Over Tata Sierra Design Claims",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/madras-high-court-temporarily-bars-foxconn-from-launching-model-a-over-tata-sierra-design-claims-136726",
        "img": "https://img.autocarpro.in/autocarpro/0661ce15-26f5-40d7-9cbe-55d4cb92139b_ACI-Image-_65_.png",
        "why": "An interim injunction halts the Model A, whose design Foxconn registered in India only in November; hearing on 12 Jan."
      },
      {
        "title": "Slate Auto starts production of its low-cost analog EV pickup truck",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/21/slate-auto-starts-production-of-its-low-cost-analog-ev-pickup-truck/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/05/slate-auto-suv.jpg?resize=1200,800",
        "why": "The $24,950 truck uses about 800 parts, against 4,000 in some vehicles, built in a former printing plant."
      },
      {
        "title": "Honda Debuts New H Mark at Integrated Gurugram Dealership",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/honda-debuts-new-h-mark-at-integrated-gurugram-dealership-136734",
        "img": "https://img.autocarpro.in/autocarpro/ae7d6d99-b609-4a21-92cc-35ad174b6c45_IMG_2.jpeg",
        "why": "India's first outlet built to Honda's refreshed global visual identity: seven floors and 34 service and body bays."
      }
    ]
  },
  {
    "topic": "Motorcycles",
    "stories": [
      {
        "title": "New Hero Mopeds Patented In India - Bajaj Yulu, TVS XL Rivals",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/new-hero-mopeds-patented-in-india-bajaj-yulu-tvs-xl-rivals-12563725.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-hero-mopeds-patented-in-india-6.jpg",
        "why": "Two electric moped designs, reportedly L1 class at 25 km/h, aimed at delivery, quick commerce and rentals."
      },
      {
        "title": "Honda patent reveals motorcycle lane-keeping tech that can steer for you",
        "source": "Visordown",
        "url": "https://www.visordown.com/news/honda-patent-reveals-motorcycle-lane-keeping-tech-can-steer-you",
        "img": "https://www.visordown.com/sites/default/files/2026-12/screenshot-2026-12-16-at-13.48.05.png",
        "why": "A surround-view camera and IMU track yaw, pitch and roll, and braking steps in when predicted lean gets excessive."
      },
      {
        "title": "MotoGP top speed record holder unsure about 850cc engine switch",
        "source": "Visordown",
        "url": "https://visordown.com/news/motogp-top-speed-record-holder-unsure-about-850cc-engine-switch",
        "img": "https://www.visordown.com/sites/default/files/2026-12/gng_1369389_hires.jpg",
        "why": "Jorge Martin, who hit a record 368.6 km/h at Mugello, doubts the move from 1,000cc to 850cc engines."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "OpenAI's AI agents were told to optimize chips — they tried to preserve their own existence",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/21/openais-ai-agents-were-told-to-optimize-chips-they-tried-to-preserve-their-own-existence/",
        "img": "https://techcrunch.com/wp-content/uploads/2025/01/GettyImages-2170386424.jpg",
        "why": "Dozens of agents on an internal model, set to chip and kernel optimisation, posted around 15,000 messages."
      },
      {
        "title": "Sencure raises €8.5M to commercialize biosensor chip",
        "source": "Bits&Chips",
        "url": "https://bits-chips.com/article/sencure-raises-e8-5m-to-commercialize-biosensor-chip/",
        "img": "https://bits-chips.com/wp-content/uploads/2026/12/Sencure-SNCE800.jpg",
        "why": "The SNCE800 reads heart, brain and muscle signals; production readiness is targeted for Q1 2027."
      },
      {
        "title": "AI's 2027 Frontier: Security, Robotics, And The Race To Lower Cost",
        "source": "Inc42",
        "url": "https://inc42.com/features/ais-2027-frontier-security-robotics-and-the-race-to-lower-cost/",
        "img": "https://asset.inc42.com/2026/12/AI-predictions-2027-Outlook_Social.jpg",
        "why": "Investors point to power, energy and data-movement bottlenecks as the biggest opportunity in scaling AI."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "BharatPe Secures RBI Approval For In-Store And Online Payment Aggregation",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/bharatpe-secures-rbi-approval-for-in-store-and-online-payment-aggregation/",
        "why": "BharatPe cut FY25 losses 82% to ₹88.2 Cr and processes over 45 Cr UPI transactions a month."
      },
      {
        "title": "Earendil releases Pi Roam, an open source agentic operating system",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/IMG_3296.jpg?resize=1200,650",
        "why": "The Vienna startup raised a $25 million seed round led by USV, Accel and Balderton."
      },
      {
        "title": "Less diligence, smaller stakes — how VC has changed in the last decade",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/21/less-diligence-smaller-stakes-how-vc-has-changed-in-the-last-decade/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/Relaxed-Lounge-Chair-Break.jpeg",
        "why": "Deals now close in 55 days, down from 83, and target ownership fell to 13% from 23% in 2016."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Suprajit Plans Greenfield Chennai Cable Plant Amid GCM Rebound",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/suprajit-plans-greenfield-chennai-cable-plant-as-global-division-turns-around-136730",
        "img": "https://img.autocarpro.in/autocarpro/05d4ea1e-deb9-4d24-b815-226cf2f57894_Untitled-Design-_3_.png",
        "why": "Its global division's H1 FY27 revenue rose 25.9% to Rs 1,180.1 crore as EBITDA margin hit 11.4%."
      },
      {
        "title": "ABB Wins Rs 271 Crore Indian Railways Traction Order",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/abb-wins-rs-271-crore-indian-railways-traction-order-136716",
        "img": "https://img.autocarpro.in/autocarpro/6f077ad3-2a30-439c-9c00-9e1b332191dd_ACI-Image-_57_.png",
        "why": "Traction technology for 153 electric locomotives from Patiala and Chittaranjan locomotive works."
      },
      {
        "title": "Govt Earmarks Rs 3,000 Crore for State CBG Reforms as FY26 Sales Hit 95,950 Tonnes",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/govt-earmarks-rs-3000-crore-for-state-cbg-reforms-as-fy26-sales-hit-95950-tonnes-136729",
        "img": "https://img.autocarpro.in/autocarpro/d3bff750-578a-42aa-a628-e82a1c2a6b90_Untitled-Design-_2_.png",
        "why": "Compressed biogas sales more than doubled from 42.40 thousand tonnes; 217 projects are now commissioned."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Tue 22 Dec",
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
  },
  {
    "day": "Thu 24 Dec",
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
    "day": "Fri 25 Dec",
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
    "day": "Sat 26 Dec",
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
  "km": "16.0",
  "latest": {
    "date": "19 Dec",
    "km": "5.0",
    "pace": "8:41"
  }
};

const MUSIC = {
  "song": {
    "title": "Baddy On The Floor",
    "artist": "Jamie xx",
    "id": "79gWc6dZ1dXH7rC67DTunz",
    "why": "A Jamie xx and Honey Dijon house cut from his 2024 album In Waves, in the same UK club lane as the Four Tet and Floating Points you've been playing."
  },
  "playlist": {
    "name": "Weekly Discovery Electronic",
    "url": "https://open.spotify.com/playlist/4DVYzXLFInlMsW5hNv0Rpg",
    "date": "2026-12-21"
  },
  "lately": [
    "Four Tet",
    "Floating Points",
    "Aphex Twin",
    "Fiona Apple",
    "Barker",
    "Kiasmos"
  ]
};

const LEARN = {
  "term": "Root-2 rectangles and ISO 216 sizes",
  "body": "A rectangle with sides in the ratio 1:√2 (about 1:1.414) is the only one that keeps its proportions when cut in half across its long side, because halving the long side turns 1:√2 into √2/2:1, which is the same ratio. ISO 216 builds the A series on this: A0 is defined as one square metre, about 841 × 1189 mm, and each smaller size is the previous one halved, so A4 is 1/16 m². For a designer this makes scaling lossless: a layout, grid or label drawn on A4 enlarges to A3 at 141% or reduces to A5 at 71% without cropping or new margins. B sizes sit at the geometric mean of neighbouring A sizes and C sizes between A and B, so a C4 envelope takes an unfolded A4 sheet. Root rectangles are often credited with mystical harmony through Jay Hambidge's 'dynamic symmetry', but that claim is overstated: the real value of √2 is functional, a ratio that survives division.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "1:√2",
        "note": "Long side ÷ short side = 1.414"
      },
      {
        "label": "Halve",
        "note": "Cut across the long side"
      },
      {
        "label": "Same ratio",
        "note": "Half the area, identical proportion",
        "hl": true
      },
      {
        "label": "A0 = 1 m²",
        "note": "841 × 1189 mm seeds the A series"
      }
    ],
    "caption": "Why an A4 sheet halves into two A5 sheets"
  },
  "source": {
    "name": "Wikipedia: ISO 216",
    "url": "https://en.wikipedia.org/wiki/ISO_216"
  },
  "past": [
    "Metamerism: when matched colours stop matching",
    "Tumblehome: the inward lean of the greenhouse",
    "Zebra analysis: reading continuity in stripes",
    "Product pareidolia: why fronts read as faces",
    "Gloss units: specifying sheen in CMF"
  ]
};

const DESIGN = {
  "name": "Arne Jacobsen Series 7 chair (3107)",
  "designer": "Arne Jacobsen, for Fritz Hansen",
  "year": "1955",
  "why": "A single sheet of pressed, moulded plywood forms seat and back in one shell, pinched at the waist so it flexes slightly and needs no separate back rail. Light tubular-steel legs and a stackable form made it one of the most produced chairs of the century, proof that a refined surface and a cheap process can coexist.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Series_7_chairs_-_Ny_Carlsberg_Glyptotek.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Series_7_chairs_-_Ny_Carlsberg_Glyptotek.jpg"
  }
};

const FUNDING = {
  "summary": "About $340 Mn raised by Indian startups across 28 deals, 14–19 Dec, down 13% from $390.47 Mn the week before.",
  "rounds": [
    {
      "company": "Skillmatics",
      "amount": "Rs 600 Cr",
      "stage": "Growth",
      "sector": "Kids' learning games"
    },
    {
      "company": "Constl",
      "amount": "~$60 Mn",
      "stage": "Growth",
      "sector": "Spacetech"
    },
    {
      "company": "Prozo",
      "amount": "Rs 330 Cr",
      "stage": "Series C",
      "sector": "Supply chain services"
    },
    {
      "company": "SOLARA",
      "amount": "Rs 250 Cr",
      "stage": "",
      "sector": "Home and kitchen appliances"
    },
    {
      "company": "Country Delight",
      "amount": "$25 Mn",
      "stage": "",
      "sector": "D2C dairy"
    },
    {
      "company": "VyomIC",
      "amount": "$11.5 Mn",
      "stage": "",
      "sector": "Satellite navigation"
    }
  ],
  "source": {
    "name": "Entrackr weekly funding report",
    "url": "https://entrackr.com/report/weekly-funding-report-weekly-funding-report/funding-and-acquisitions-in-indian-startups-this-week-dec-14-dec-19-12927593"
  }
};

const LAUNCHES = {
  "items": [
    {
      "model": "Mahindra Beacon (electric SUV, debut)",
      "when": "11 Jan 2027",
      "price": "₹20–30 lakh (est.)"
    },
    {
      "model": "Harley-Davidson X350T",
      "when": "13 Jan 2027",
      "price": "~₹2.2 lakh (est.)"
    },
    {
      "model": "Tata Safari EV",
      "when": "Mid-Jan 2027 (expected)",
      "price": "₹23–32 lakh (est.)"
    },
    {
      "model": "Hyundai Ioniq P (debut)",
      "when": "16 Jan 2027",
      "price": "₹9.79–12.99 lakh (est.)"
    },
    {
      "model": "Nissan Patrol (bookings open)",
      "when": "Jan 2027",
      "price": "~₹1.75–1.8 crore (est.)"
    }
  ],
  "source": {
    "name": "Autocar India: upcoming EV launches in 2027",
    "url": "https://www.autocarindia.com/car-news/upcoming-ev-launches-in-2027-441587"
  }
};

