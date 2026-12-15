// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "15 Dec 2026, 6:52 AM IST";

const QUOTE = {
  "text": "Design is not for philosophy, it's for life.",
  "author": "Issey Miyake"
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
        "title": "FADA: India two-wheeler sales rise by 28 percent compared to 2025",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/industry/fada-india-two-wheeler-sales-rise-by-28-percent-compared-to-2025-441580",
        "img": "https://asset.autocarindia.com/static/news/images/20261214_105715_d732f37b.jpg",
        "why": "November retail hit 33.85 lakh units; Hero led with 35.3% share and EVs rose to 6.6% of sales."
      },
      {
        "title": "TVS '82 Legacy Series Debuts: Custom Builds On Ronin, Apache RR, RTR, RTX",
        "source": "RushLane",
        "url": "https://rushlane.com/tvs-82-legacy-series-debuts-custom-builds-on-ronin-apache-rr-rtr-rtx-12563369.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/tvs-82-series-custom-bikes-showcased-5.jpg",
        "why": "Four customs built with Smoked Garage to mark TVS Racing's 1982 origins, unveiled at MotoSoul 6.0 in Goa."
      },
      {
        "title": "TVS Ronin Pangong Teal, Apache RTX Dolomite Beige Launched From Rs 1.66 Lakh",
        "source": "RushLane",
        "url": "https://www.rushlane.com/tvs-ronin-pangong-teal-apache-rtx-dolomite-beige-launch-12563370.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-tvs-Apache-RTX-Dolomite-Beige-Launch-1.jpg",
        "why": "New colours on top variants: Ronin at ₹1,65,670 and Apache RTX at ₹2,21,500, ex-showroom Delhi."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "3 New JSW Motors EVs To Launch In 2027, Including Chery Q: Report",
        "source": "RushLane",
        "url": "https://www.rushlane.com/3-new-jsw-motors-evs-to-launch-in-2027-including-chery-q-report-12563367.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/chery-q-electric-hatchback-india-launch.jpg",
        "why": "Chery-based EVs start as CKD kits, with JSW aiming for 70% localisation within a year of each launch."
      },
      {
        "title": "Tata Punch Records 9 Lakh Sales In 5 Years: New Milestone",
        "source": "RushLane",
        "url": "https://www.rushlane.com/tata-punch-records-9-lakh-sales-in-5-years-new-milestone-12563336.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/01/2026-tata-punch-facelift-first-drive-review.jpg",
        "why": "Fastest SUV to 9 lakh across ICE, CNG and EV; Punch EV recently crossed 5,000 monthly sales."
      },
      {
        "title": "Renault, Nissan Sales Breakup Nov 2026: Duster Double, Tekton New Low",
        "source": "RushLane",
        "url": "https://www.rushlane.com/renault-nissan-sales-breakup-nov-2026-duster-double-tekton-new-low-12563362.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/10/renault-duster-hybrid-launch-price-5.jpg",
        "why": "Duster more than doubled to 1,347 in its first hybrid month, while Nissan Tekton fell to 194."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "U.S. Restricts Exports of Critical Quantum Computing Technologies",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/14/u-s-restricts-exports-of-critical-quantum-computing-technologies/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/9218312.jpg",
        "why": "Worldwide licences now needed for large cryo-coolers, chip design software and more, effective December 15."
      },
      {
        "title": "C12 Reports Three Advances in Carbon Nanotube Quantum Computing",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/14/c12-three-advances-carbon-nanotube-quantum-computing/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-14_20-31.png",
        "why": "Charge noise now near its error-correction threshold, and four nanotube devices share one chip resonator."
      },
      {
        "title": "QuamCore Secures $34 Million in Series A-1 Funding",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/14/quamcore-raises-34-million-superconducting-quantum-computer/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-14_21-01.png",
        "why": "The Israeli firm targets a 128-qubit compact superconducting system demo by end-2027; total funding $69 million."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Nabhdrishti Aerospace Raises ₹77 Cr To Scale Jet Engine Manufacturing",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/nabhdrishti-aerospace-raises-%E2%82%B977-cr-to-scale-jet-engine-manufacturing",
        "img": "https://asset.inc42.com/2026/12/nabhdrishti_founders_1200x675.jpg",
        "why": "Building an 85,000 sq ft plant near Bengaluru airport, targeting 1,000 engines a month by December 2027."
      },
      {
        "title": "Toy Maker Skillmatics Raises ₹600 Cr From Premji Invest, Sofina",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/toy-maker-skillmatics-raises-%E2%82%B9600-cr-from-premji-invest-sofina",
        "why": "A $65 Mn round for the profitable educational-games maker, which says it grew at a 53% CAGR over three years."
      },
      {
        "title": "Constl Raises $60 Mn To Scale Fibre Connectivity For AI, Data Centres",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/constl-raises-60-mn-to-scale-fibre-connectivity-for-ai-data-centres/",
        "why": "360 ONE Asset backs the Delhi NCR fibre builder as rivals pour hundreds of millions into AI-ready networks."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "ixigo To Acquire Majority Stake In Yatra India For Up To ₹1,408 Cr",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/ixigo-to-acquire-majority-stake-in-yatra-india-for-up-to-%e2%82%b91408-cr/",
        "img": "https://asset.inc42.com/2026/12/soc-32-1.jpg",
        "why": "Buys 55.59% at ₹110 a share plus a 26% open offer; first closing expected by April 15, 2027."
      },
      {
        "title": "Atomberg IPO: Issue Oversubscribed On Day 2, NIIs Lead Demand",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/atomberg-ipo-issue-oversubscribed-9x-on-day-2-so-far",
        "why": "The ₹1,329.4 Cr issue, priced at ₹120–127, drew strong retail and non-institutional bids by day 2."
      },
      {
        "title": "IPO-Bound Fibe Nets ₹424 Cr From Anchor Investors",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/ipo-bound-fibe-nets-%E2%82%B9424-cr-from-anchor-investors/",
        "img": "https://asset.inc42.com/2026/12/soc-27.jpg",
        "why": "The ₹1,418 Cr issue closed December 14 at a ₹170–179 band, with listing tentatively set for December 17."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Tue 15 Dec",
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
    "title": "Cherry",
    "artist": "Daphni",
    "id": "7qdthSAP02SdvLGisBEVtI",
    "why": "Daphni is Dan Snaith's (Caribou) club alias: a looping, hypnotic house cut that sits right beside your recent Four Tet and Floating Points plays."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/6nKxveI9nJXBT99OKmtcnX",
    "date": "2026-12-14"
  },
  "lately": [
    "Four Tet",
    "Leon Vynehall",
    "Bicep",
    "Floating Points",
    "Burial",
    "Kiasmos"
  ]
};

const LEARN = {
  "term": "Ribs and bosses: stiffness without sink marks",
  "body": "In an injection-moulded part, ribs add bending stiffness without thickening the whole wall, because stiffness grows with the cube of section height while material grows only linearly. The usual rule is a rib thickness of about 50–60% of the nominal wall (lower for sink-prone semi-crystalline resins), a height of no more than about three times the wall, at least 0.5° of draft per side and a small root radius of roughly 0.25–0.5 of the wall. Ribs are spaced at least two to three wall thicknesses apart so the tool steel between them can be cooled and the plastic can fill. Screw bosses follow the same logic: the boss wall stays under about 60% of the nominal wall, its outer diameter is typically about twice the hole, and it is tied to nearby walls with gussets or ribs rather than standing free as a thick lump. The idea that more and taller ribs always help is overstated: tall thin ribs short-shot, trap gas and warp parts, and any rib too thick for the wall shows up as a sink mark on the cosmetic A-side.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "t",
        "note": "Nominal wall: everything is sized from it"
      },
      {
        "label": "0.5–0.6t",
        "note": "Rib thickness, so the A-side doesn't sink",
        "hl": true
      },
      {
        "label": "≤ 3t",
        "note": "Rib height before fill and warp suffer"
      },
      {
        "label": "≥ 2–3t",
        "note": "Rib spacing so the tool can be cooled"
      }
    ],
    "caption": "Size ribs from the wall: thin, short, well spaced"
  },
  "past": [
    "Radius hierarchy: ordering fillets from large to small",
    "Gaussian curvature: synclastic, anticlastic, developable",
    "Munsell colour: hue, value and chroma",
    "Mould texture: VDI 3400 grades and draft",
    "The Kano model: must-bes, performance and delight"
  ]
};

const DESIGN = {
  "name": "Olympus OM-1 camera",
  "designer": "Yoshihisa Maitani (Olympus)",
  "year": "1972",
  "why": "Maitani cut the bulk of the 1960s SLR by moving the shutter-speed ring to the lens mount and using a smaller, air-damped mirror, giving a full system camera far smaller and quieter than its rivals. The compact body was the start of a whole modular system of lenses, motor drives and backs, proving that miniaturisation could be a product strategy rather than a compromise.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Olympus_OM-1_with_a_FZuiko_Auto-S_50mm_f-1.8_lens.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Olympus_OM-1_with_a_FZuiko_Auto-S_50mm_f-1.8_lens.jpg"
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

