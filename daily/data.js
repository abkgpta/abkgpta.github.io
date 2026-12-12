// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "12 Dec 2026, 6:48 AM IST";

const QUOTE = {
  "text": "A problem well stated is a problem half solved.",
  "author": "Charles F. Kettering"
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
        "title": "MotoGP announces major schedule change for 2027",
        "source": "Crash.net",
        "url": "https://www.crash.net/motogp/news/1112336/1/motogp-announces-major-schedule-change-2027",
        "img": "https://www.crash.net/sites/default/files/2026-12/gng_1364180_hires.jpg",
        "why": "Sprints move to 16:00 and Grands Prix to 15:00 local; Sunday warm-up is scrapped and the Hero Walk shifts to Saturday."
      },
      {
        "title": "Production-spec Norton Atlas spotted ahead of India launch",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/production-spec-norton-atlas-spotted-ahead-of-india-launch-441562",
        "img": "https://asset.autocarindia.com/static/news/images/20261211_093337_33ba04b4.jpg",
        "why": "TVS will build the 585cc, 69hp parallel-twin Atlas and Atlas GT at Hosur; launch expected late 2026 or early 2027."
      },
      {
        "title": "Tormox MC10 launched starting from Rs 2.50 lakh",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/tormox-mc10-launched-starting-from-rs-250-lakh-441561",
        "img": "https://asset.autocarindia.com/static/news/images/20261211_090630_15d91fad.jpg",
        "why": "An off-road-only electric dirt bike with an 11kW motor and up to 140km claimed range; deliveries from January."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Volkswagen Virtus facelift revealed in full, bookings commence",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/volkswagen-virtus-facelift-revealed-in-full-bookings-commence-441555",
        "img": "https://asset.autocarindia.com/static/news/images/20261211_055302_50db9c07.jpg",
        "why": "Adds Level 2 ADAS, a 360-degree camera and an 8-speed automatic for the 1.0 TSI; deliveries begin January 2027."
      },
      {
        "title": "Mercedes-AMG C-Class goes electric with new 680hp C 53",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/mercedes-amg-c-class-goes-electric-with-new-680hp-c-53-441542",
        "img": "https://asset.autocarindia.com/static/news/images/20261209_105926_2432b744.jpg",
        "why": "Dual motors, 0-100kph in a claimed 3.2s, a 94kWh battery and 330kW charging replace the old combustion C 43."
      },
      {
        "title": "SCOOP! Honda Avancier India-bound in 2027",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/scoop-honda-avancier-india-bound-in-2027-441510",
        "img": "https://asset.autocarindia.com/static/news/images/20261204_112900_29dd10fa.jpg",
        "why": "A limited-volume, fully imported three-row SUV priced above the ₹50 lakh ZR-V, sized close to the Fortuner."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Quantum Machines Launches Quanta AI System for Autonomous Quantum Processor Calibration",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/08/quantum-machines-launches-quanta-ai-quantum-processor-calibration/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-08_16-06.png",
        "why": "An agentic AI takes raw chips to calibrated gates unaided, hitting 99.9% single-qubit fidelity in early demos."
      },
      {
        "title": "EeroQ Announces 2026 Tapeout of Largest Quantum Computing Architecture",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/08/eeroq-announces-2026-tapeout-of-largest-quantum-computing-architecture/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/EeroQ-quantum-forms-and-waves.png",
        "why": "The Maple Lake chip controls over 16,000 electrons and will be made on standard CMOS at Sandia."
      },
      {
        "title": "ETH Spin-off Qendra Develops Control Systems for Quantum Computers",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/10/eth-spin-off-qendra-quantum-computer-control-systems/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-10_15-19.png",
        "why": "Control hardware for trapped-ion and neutral-atom machines that picks corrective pulses mid-calculation."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Raphe mPhibr Becomes India's First Defence Tech Unicorn At $2.25 Bn Valuation",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/raphe-mphibr-becomes-indias-first-defence-tech-unicorn-at-2-25-bn-valuation/",
        "img": "https://asset.inc42.com/2026/12/Raphe-unicorn-social.jpg",
        "why": "A ₹200 Cr Series C with General Catalyst makes the drone maker India's 144th unicorn."
      },
      {
        "title": "Banking Infrastructure Startup TBX Raises $30 Mn To Expand Into Middle East, US",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/banking-infrastructure-startup-tbx-raises-30-mn-to-expand-into-middle-east-us/",
        "img": "https://asset.inc42.com/2025/08/transbnk-funding-social-.png",
        "why": "Unbound leads the Series C for the former TransBnk, taking total funding to about $60 Mn."
      },
      {
        "title": "Wealthtech Startup ZFunds Raises ₹50 Cr To Scale AI Tools, Add Insurance",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/wealthtech-startup-zfunds-raises-%E2%82%B950-cr-to-scale-ai-tools-add-insurance",
        "img": "https://asset.inc42.com/2026/12/ZFunds-Founders-.jpg",
        "why": "Elevation-led Series A; platform assets grew 4X to over ₹3,000 Cr since its 2024 seed round."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Atomberg's IPO Oversubscribed 1.51X Within Hours On Day 1",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/atombergs-ipo-oversubscribed-1-51x-within-hours-on-day-1/",
        "img": "https://asset.inc42.com/2026/10/Atomberg-Financials-social-1.png",
        "why": "Retail bid 3.8X its quota on the ₹1,329 Cr issue, which closes on December 15."
      },
      {
        "title": "PRISM IPO: Issue Subscribed 20% On Day 1 So Far",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/prism-ipo-issue-subscribed-20-on-day-1-so-far/",
        "img": "https://asset.inc42.com/2025/10/oyo-featured-.jpg",
        "why": "OYO's parent seeks a near ₹23,000 Cr valuation and is expected to list on December 18."
      },
      {
        "title": "Fibe IPO Subscribed 33% On Day 2 So Far, QIB Quota Fully Booked",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/fibe-ipo-subscribed-33-on-day-2-so-far-qib-quota-fully-booked/",
        "img": "https://asset.inc42.com/2026/12/Fibe-WTF-soc-1.jpg",
        "why": "Institutions filled their quota but retail and NII demand stayed weak on the ₹1,418 Cr issue."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Sat 12 Dec",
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
        "time": "2:00 PM",
        "title": "Meeting"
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
    "day": "Sun 13 Dec",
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
    "day": "Mon 14 Dec",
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
    "day": "Tue 15 Dec",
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
    "day": "Wed 16 Dec",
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
    "title": "Beyond Beliefs",
    "artist": "Ben Böhmer",
    "id": "0SbDNXZYqfsMarINcb72X5",
    "why": "Slow-building melodic house that sits between Bicep's synth lines and the warmth of RÜFÜS DU SOL's Innerbloom."
  },
  "playlist": {
    "name": "Weekly Discovery Fred again.. KETTAMA Overmono Bicep",
    "url": "https://open.spotify.com/playlist/3WE0sxCqmsfKL3UIVrB7Pd",
    "date": "2026-12-07"
  },
  "lately": [
    "Daft Punk",
    "Susumu Yokota",
    "CAMELPHAT",
    "Fred again..",
    "AVAION",
    "BUNT."
  ]
};

const LEARN = {
  "term": "Munsell colour: hue, value and chroma",
  "body": "Albert Munsell's system (1905, refined as the 1943 Munsell Renotation) describes any colour by three perceptual dimensions: hue (ten principal hues such as 5R or 5PB), value (lightness from 0 black to 10 white) and chroma (distance from a neutral grey of the same value, with no fixed maximum). A notation like 5R 4/14 reads hue, then value/chroma, so designers can specify a colour without relying on a screen or a vague name. Because each hue reaches its strongest chroma at a different value, the colour solid is an irregular 'tree' rather than a sphere: vivid yellows peak near value 8, vivid purple-blues much lower, which is why a strong yellow can never be dark. For product form the key lesson is to separate value from hue: shape is read mostly through value contrast, so a two-tone split in colours of equal value flattens in greyscale, shadow and low light. The idea that Munsell steps are perfectly uniform is overstated: they were scaled by eye and are only roughly equal, and production colour tolerances are now set in CIELAB using ΔE formulas such as CIEDE2000, with Munsell, NCS or Pantone kept for communication.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Hue",
        "note": "Ten principal hues, e.g. 5R, 5PB"
      },
      {
        "label": "Value",
        "note": "Lightness: 0 black to 10 white",
        "hl": true
      },
      {
        "label": "Chroma",
        "note": "Distance from grey; peak varies by hue"
      },
      {
        "label": "5R 4/14",
        "note": "Notation: hue value/chroma"
      }
    ],
    "caption": "Value carries form; chroma's limit depends on hue"
  },
  "source": {
    "name": "Munsell Color: hue, value and chroma",
    "url": "https://munsell.com/color-blog/manual-color-defining-fundamental-characteristics-color/diagram-hue-value-chroma-relationship/"
  },
  "past": [
    "Mould texture: VDI 3400 grades and draft",
    "The Kano model: must-bes, performance and delight",
    "Design for disassembly",
    "Itten's seven colour contrasts",
    "Feedforward and feedback: the Interaction Frogger"
  ]
};

const DESIGN = {
  "name": "Polaroid SX-70 Land Camera",
  "designer": "Henry Dreyfuss Associates (for Edwin Land, Polaroid)",
  "year": "1972",
  "why": "A full single-lens-reflex instant camera that folds flat into a pocketable slab of brushed chrome and tan leather, with the mirror path designed into the collapsing body itself. Press the button and the print ejects and develops in your hand, so the whole product experience, from unfolding to the picture appearing, was choreographed as one object.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Polaroid_SX-70_Land_Camera,_designed_by_Henry_Dreyfuss,_manufactured_by_Polaroid,_1972_-_Design_Museum,_Kensington_-_London_-_DSC01627.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Polaroid_SX-70_Land_Camera,_designed_by_Henry_Dreyfuss,_manufactured_by_Polaroid,_1972_-_Design_Museum,_Kensington_-_London_-_DSC01627.jpg"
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
      "price": "Above ₹1.26–1.36 lakh (est.)"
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

