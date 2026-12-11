// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "11 Dec 2026, 6:59 AM IST";

const QUOTE = {
  "text": "If you think good design is expensive, you should look at the cost of bad design.",
  "author": "Ralf Speth"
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
        "title": "India Two-Wheeler Sales Rise 28% to Record 33.85 Lakh: FADA",
        "source": "Autocar Professional",
        "url": "https://autocarpro.in/news/india-two-wheeler-sales-rise-28-percent-to-record-3385-lakh-fada-136400",
        "img": "https://img.autocarpro.in/autocarpro/076a29ae-4370-42bb-af4d-3351e28e0f2c_Screenshot-20261207-at-10.03.59AM.png",
        "why": "November retail hit 33,85,408 units; Hero led with a 35.28% share and EVs rose to 6.61% of sales."
      },
      {
        "title": "Updated Bajaj Pulsar NS160 reached dealerships ahead of launch",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/updated-bajaj-pulsar-ns160-reached-dealerships-ahead-of-launch-441544",
        "img": "https://asset.autocarindia.com/static/news/images/20261210_082650_c6db9334.jpg",
        "why": "Adds a 5-inch TFT, electronic throttle and ride modes; the 17hp 160cc engine is expected to stay unchanged."
      },
      {
        "title": "Agostini responds to Rossi and his \"vulgar remarks\" about Marquez",
        "source": "Autosport",
        "url": "https://www.autosport.com/motogp/news/agostini-responds-to-rossi-and-his-vulgar-statements-about-marquez/10881688/",
        "img": "https://cdn-1.motorsport.com/images/amp/2y3NmGn6/s6/giacomo-agostini.jpg",
        "why": "The off-season row over Marquez's tenth title rumbles on after Agostini's suggested peace dinner was rebuffed by Rossi."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Tata Targets 1 Lakh Car Production Per Month – Punch 28k",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/tata-targets-1-lakh-car-production-per-month-punch-28k-12563178.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/01/2026-tata-punch-facelift.jpg",
        "why": "Tata sold 67,252 cars in November and aims for 1 lakh units a month by FY28; Punch output rises to about 28,000."
      },
      {
        "title": "2027 Hyundai Santa Fe Facelift Debuts – New Exteriors, Interiors",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/2027-hyundai-santa-fe-facelift-debuts-new-exteriors-interiors-12563144.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-2027-hyundai-sata-fe-facelift-debuts.jpg",
        "why": "Vertical LED signatures and a full-width light bar front and rear, while the boxy profile and flared arches carry over."
      },
      {
        "title": "Honda Motor to Appoint Mahito Shikama as President",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/honda-motor-to-appoint-mahito-shikama-as-president-136395",
        "img": "https://img.autocarpro.in/autocarpro/cc2a661b-6732-438a-a4b0-8d18d6ae0b4f_Untitled-Design-_2_.png",
        "why": "A 49-year-old software and autonomy lead takes over from April 2027 after Honda scaled back its all-EV 2040 goal."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "IBM Showcases Scale of its Quantum Business; Projects Annual Revenue Potential of $30 Billion Within a Decade",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/10/ibm-showcases-scale-of-its-quantum-business-projects-annual-revenue-potential-of-30-billion-within-a-decade/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/IBM-Modular-Cryogenics-1-1920x720-1.jpg",
        "why": "IBM expects close to $5 Bn a year by 2030 and plans to link two Nighthawk chips into a 1,000+ qubit system in 2027."
      },
      {
        "title": "JPMorganChase and Infleqtion Test Logical Qubits on a Mortgage Pooling Problem",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/10/jpmorganchase-infleqtion-30-logical-qubits-mortgage-pooling/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-07_13-39-2.png",
        "why": "All 30 logical qubits on Infleqtion's Sqale ran a finance problem; error detection lifted valid results by about 69%."
      },
      {
        "title": "PsiQuantum and GlobalFoundries Extend Silicon Photonics Partnership",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/09/psiquantum-globalfoundries-extend-silicon-photonics-partnership/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-09_20-22.png",
        "why": "A three-year extension; PsiQuantum expects to spend about $360 Mn on the programme by the end of 2029."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Oolka Secures $45 Mn To Expand AI-Led Credit And Personal Finance Services",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/oolka-secures-45-mn-to-expand-ai-led-credit-and-personal-finance-services/",
        "img": "https://asset.inc42.com/2026/12/Oolka-Founder-Photo-socials.jpg",
        "why": "Bessemer-led Series B; users grew to 1.5 Cr from 60 lakh in April, and its AI agent handled 6 Cr messages in November."
      },
      {
        "title": "Exclusive: Simplismart set to raise $42 Mn led by Peak XV at $243 Mn valuation",
        "source": "Entrackr",
        "url": "https://entrackr.com/exclusive/exclusive-simplismart-set-to-raise-42-mn-led-by-peak-xv-at-243-mn-valuation-12862115",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/10/27/simplismart-2026-10-27-18-04-55.png",
        "why": "AI inference startup's valuation rises 2.6X from its Series B, on FY26 revenue of just ₹3.5 Cr."
      },
      {
        "title": "Anubal Fusion Bags ₹25 Cr To Advance Nuclear Fusion R&D",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/anubal-fusion-bags-₹25-cr-to-advance-nuclear-fusion-rd/",
        "img": "https://asset.inc42.com/2026/12/soc-101.jpg",
        "why": "Rainmatter and Speciale Invest back a laser-driven fusion startup that will also build Indian high-energy lasers and diode chips."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Govt Withdraws SIM Binding Mandate Amid Industry Outcry",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/govt-withdraws-sim-binding-mandate-amid-industry-outcry/",
        "img": "https://asset.inc42.com/2026/12/SIM-Binding-social.jpg",
        "why": "Messaging apps get a graded approach instead, such as warning users when a contact's account is not SIM-bound."
      },
      {
        "title": "Atomberg raises Rs 596 Cr from anchor investors ahead of IPO",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/atomberg-raises-rs-596-cr-from-anchor-investors-ahead-of-ipo-12896916",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/10/30/atomberg-ipo-2026-10-30-16-33-07.png",
        "why": "The BLDC fan maker's ₹1,329.56 Cr IPO opens today at ₹120–127 a share; anchors were allotted at the top of the band."
      },
      {
        "title": "OYO parent firm PRISM prices IPO at Rs 12-13 per share",
        "source": "YourStory",
        "url": "https://yourstory.com/2026/12/oyo-parent-firm-prism-prices-ipo-at-rs-12-13-per-share",
        "img": "https://images.yourstory.com/cs/7/3fb20ae02dc911e9af58c17e6cc3d915/Imagedj6x-1610122030996.jpg",
        "why": "Opens 11 December to raise ₹3,350 Cr, about half the earlier target; 84% of FY26 revenue came from outside India."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Fri 11 Dec",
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
    "day": "Sat 12 Dec",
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
    "title": "Melt!",
    "artist": "Kelly Lee Owens",
    "id": "1f4cKwcKfNiLbQr8x2tZ3C",
    "why": "Driving, melodic techno from the Welsh producer's 2020 album Inner Song, between Overmono's drums and Floating Points' synths."
  },
  "playlist": {
    "name": "Weekly Discovery Fred again.. KETTAMA Overmono Bicep",
    "url": "https://open.spotify.com/playlist/3WE0sxCqmsfKL3UIVrB7Pd",
    "date": "2026-12-07"
  },
  "lately": [
    "Susumu Yokota",
    "Floating Points",
    "Leon Vynehall",
    "Overmono",
    "Aphex Twin",
    "DjRUM"
  ]
};

const LEARN = {
  "term": "Mould texture: VDI 3400 grades and draft",
  "body": "VDI 3400 grades spark-eroded mould texture with a single number defined as 20·log10(10·Ra), Ra in micrometres, so Ref 12 is about 0.4 µm (a fine satin), Ref 30 about 3.2 µm and Ref 45 about 18 µm (a coarse matt). Chemically etched patterns such as leather grains are specified by the texture house's own codes and depth instead, but the physics is the same: the textured wall is a field of tiny undercuts that must shear past the steel as the part ejects. That is why texture needs extra draft on side walls, a common rule being roughly 1 to 1.5° more per 0.025 mm of texture depth on top of the base draft; skimp and the part drags, leaving bright scuff streaks. Texture also scatters light, so it lowers gloss and makes the same resin read lighter and less saturated, which is why CMF samples must be approved on the actual grain, not on a polished chip. The popular idea that texture hides every moulding flaw is overstated: it masks scratches, flow lines and mild sink, but a gloss shift near gates, over thick ribs or across weld lines often becomes more visible on a fine grain, not less.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "VDI 12",
        "note": "Ra ≈ 0.4 µm: fine satin, shows sink"
      },
      {
        "label": "VDI 30",
        "note": "Ra ≈ 3.2 µm: mid matt, hides flow marks"
      },
      {
        "label": "VDI 45",
        "note": "Ra ≈ 18 µm: coarse, cuts gloss and chroma"
      },
      {
        "label": "+Draft",
        "note": "≈1–1.5° extra per 0.025 mm of depth",
        "hl": true
      }
    ],
    "caption": "VDI = 20·log10(10·Ra): one number for roughness"
  },
  "past": [
    "The Kano model: must-bes, performance and delight",
    "Design for disassembly",
    "Itten's seven colour contrasts",
    "Feedforward and feedback: the Interaction Frogger",
    "Surface degree and control-point economy"
  ]
};

const DESIGN = {
  "name": "Lamborghini Countach LP400",
  "designer": "Marcello Gandini (Bertone)",
  "year": "1974",
  "why": "Gandini drew the car as a wedge of flat planes with one unbroken line from nose to tail, turning the mid-engined supercar into a graphic shape that read instantly at any size. The production LP400 then had to add NACA ducts and air boxes for cooling, a useful study in how engineering reshapes a pure concept, while its upward-opening doors became a Lamborghini signature.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Lamborghini_Countach_LP400_IMG_2827b.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Lamborghini_Countach_LP400_IMG_2827b.jpg"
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
      "when": "11 Dec 2026",
      "price": "Above ₹10.71–19.20 lakh (est.)"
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
