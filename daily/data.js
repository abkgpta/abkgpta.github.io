// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "13 Dec 2026, 6:53 AM IST";

const QUOTE = {
  "text": "Engineering is done with numbers. Analysis without numbers is only an opinion.",
  "author": "David Akin"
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
        "title": "LiveWire files for bankruptcy",
        "source": "Autocar India",
        "url": "https://autocarindia.com/industry/livewire-files-for-bankruptcy-441563",
        "img": "https://asset.autocarindia.com/static/news/images/20261211_111332_e763b22f.jpg",
        "why": "Harley-backed LiveWire entered Chapter 11 with up to $9 million in financing; an asset auction is set for January 28."
      },
      {
        "title": "2027 Bajaj Pulsar NS160 UG TFT variant at showroom, launch soon",
        "source": "RushLane",
        "url": "https://www.rushlane.com/2027-bajaj-pulsar-ns160-ug-tft-variant-at-showroom-launch-soon-12563347.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/2027-bajaj-pulsar-ns160-ug-tft-reach-showrooms-8.jpg",
        "why": "Adds a 5-inch TFT with Google Maps mirroring and five ride modes via ride-by-wire; expected around Rs 1.44 lakh."
      },
      {
        "title": "Yamaha star beats pre-race favourite to win Valentino Rossi's 100km of Champions",
        "source": "Crash.net",
        "url": "https://crash.net/motogp/news/1112368/1/yamaha-star-beats-pre-race-favourite-win-valentino-rossis-100km-champions",
        "img": "https://www.crash.net/sites/default/files/2026-10/gng_1355470_hires_1600x900.jpg",
        "why": "Augusto Fernandez and Filippo Farioli won from 12th on the grid at the VR46 ranch; pole-sitter Marini's pair was second."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Scoop! Chery Q-based EV among 3 new JSW Motors launches in 2027",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/chery-q-based-ev-among-3-new-jsw-motors-launches-in-2027-441564",
        "img": "https://asset.autocarindia.com/static/news/images/20261211_111221_5b019fe6.jpeg",
        "why": "A 4,195mm compact electric hatch on Chery's T12 platform, expected in the Rs 12–25 lakh segment with 70% localisation targeted."
      },
      {
        "title": "Maserati Tridente concept previews upcoming V8-powered GT",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/maserati-tridente-concept-previews-upcoming-v8-powered-gt-441557",
        "img": "https://asset.autocarindia.com/static/news/images/20261211_063317_072f9211.jpg",
        "why": "Gullwing doors, a Kammback tail and a near-screenless 2+2 cabin preview Maserati's 'Emotional Modernity' design direction."
      },
      {
        "title": "MG announces up to 5 percent price hike from January 2027",
        "source": "Autocar India",
        "url": "https://autocarindia.com/car-news/mg-announces-up-to-5-percent-price-hike-from-january-2027-441559",
        "img": "https://asset.autocarindia.com/static/news/images/20261211_065509_19a3a409.jpg",
        "why": "MG's second hike in under six months; Mahindra, Kia, Renault, Audi and others have also announced January increases."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Alice & Bob Selected for Phase 2 of France's PROQCIMA Programme",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/11/alice-bob-selected-phase-2-france-proqcima",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-12_00-29.png",
        "why": "France's defence-led race for a 1,000-logical-qubit machine by 2032; Phase 2 focuses on cat-qubit error correction."
      },
      {
        "title": "PsiQuantum and GlobalFoundries Extend Silicon Photonics Partnership",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/09/psiquantum-globalfoundries-extend-silicon-photonics-partnership/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-09_20-22.png",
        "why": "A three-year extension; PsiQuantum expects about $360 million invested by 2029 to make millions more photonic chips."
      },
      {
        "title": "NSF Launches $33 Million Quantum+X Research Challenge",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/11/nsf-33-million-quantum-x-research-challenge/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-08_14-19-1.png",
        "why": "A three-year prize for quantum algorithms in energy, biotech and payments, ending in a $5 million first prize."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "slice Raises $100 Mn At $570 Mn Valuation To Build AI-Native Bank",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/slice-raises-100-mn-at-570-mn-valuation-to-build-ai-native-bank/",
        "img": "https://asset.inc42.com/2026/08/slice-soc.jpg",
        "why": "The small finance bank's valuation is about 54% below its last $1.25 Bn mark, though H1 FY27 profit rose almost 10X."
      },
      {
        "title": "From aerospace to AI: 22 Gujarat startups secure funding at SFIC 2026",
        "source": "YourStory",
        "url": "https://yourstory.com/2026/12/gujarat-startups-funding-280-crore-sfic-2026",
        "img": "https://images.yourstory.com/cs/2/07f6d7f0ed8e11ed819979969b4b51e2/AI7-1797080545494.jpg",
        "why": "About Rs 280 crore committed across 76 deals at Gandhinagar; Kepler Aerospace and Soket AI took the largest cheques."
      },
      {
        "title": "Frido Raises ₹250 Cr To Expand Product Portfolio, Retail Footprint",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/frido-raises-%E2%82%B9250-cr-to-expand-product-portfolio-retail-footprint",
        "img": "https://asset.inc42.com/2026/12/Frido-SM.png",
        "why": "The ergonomic furniture and footwear brand says its revenue run rate grew 10X to ₹600 Cr in under three years."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Inside IPO-Bound Navi's Cap Table: Sachin Bansal Holds 81% Stake Ahead Of Listings",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/inside-ipo-bound-navis-cap-table-sachin-bansal-holds-81-stake-ahead-of-listings/",
        "img": "https://asset.inc42.com/2026/12/Navi-social-2.jpg",
        "why": "Navi filed for a ₹3,000 Cr all-fresh-issue IPO; Prosus now holds 12.26% after its $100 Mn investment."
      },
      {
        "title": "New-Age Tech Stocks Add $6.5 Bn In M-Cap This Week, Swiggy Zooms 21%",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/new-age-tech-stocks-add-6-5-bn-in-m-cap-this-week-swiggy-zooms-21/",
        "img": "https://asset.inc42.com/2026/12/Tech-Stocks_Dec-12-Soc-100.jpg",
        "why": "Swiggy rallied after reports Instamart will exit about 10 smaller cities; AI-infra stocks E2E and ESDS fell about 9%."
      },
      {
        "title": "Enforce SIM Binding For New Accounts By Jan 1: Govt To Messaging Apps",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/enforce-sim-binding-for-new-accounts-by-jan-1-govt-to-messaging-apps/",
        "img": "https://asset.inc42.com/2026/12/sim-binding-social-.png",
        "why": "WhatsApp, Telegram and others must tie new accounts to a SIM from January 1, a day after reports it was dropped."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Sun 13 Dec",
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
    "title": "Open Eye Signal (George FitzGerald Remix)",
    "artist": "Jon Hopkins",
    "id": "7uYCH3AQN52oZWOK43lksx",
    "why": "A British producer's club-ready rework of a Jon Hopkins classic, bridging your recent ambient plays and UK electronic."
  },
  "playlist": {
    "name": "Weekly Discovery Fred again.. KETTAMA Overmono Bicep",
    "url": "https://open.spotify.com/playlist/3WE0sxCqmsfKL3UIVrB7Pd",
    "date": "2026-12-07"
  },
  "lately": [
    "Susumu Yokota",
    "Domenique Dumont",
    "Aphex Twin",
    "Hiroshi Yoshimura",
    "The Kyoto Connection",
    "Gigi Masin"
  ]
};

const LEARN = {
  "term": "Gaussian curvature: synclastic, anticlastic, developable",
  "body": "At any point a surface has two principal curvatures, k1 and k2; Gaussian curvature K is their product and mean curvature H is their average. Where both bend the same way (K > 0) the surface is synclastic, like a dome or a crowned roof; where they bend opposite ways (K < 0) it is anticlastic, a saddle, such as the waist between a fender and a door; where one is zero (K = 0) it is developable, like a cylinder or cone. Gauss's Theorema Egregium shows K is intrinsic, unchanged by bending without stretching, which is why flat sheet metal, leather, veneer or fabric can wrap a cylinder freely but must stretch, be drawn in a die, or be cut with darts and seams to cover a dome. In CAD, a Gaussian curvature colour map exposes flat spots, accidental saddles and sign changes that zebra stripes only hint at, while mean curvature helps find local dents. The idea that more double curvature always reads as more premium is overstated: crown adds stiffness and catches highlights, but uncontrolled K looks bloated and adds tooling and material cost.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "K = k1·k2",
        "note": "Product of the two principal curvatures"
      },
      {
        "label": "K > 0",
        "note": "Synclastic: dome, crowned roof"
      },
      {
        "label": "K = 0",
        "note": "Developable: unrolls flat, no stretch",
        "hl": true
      },
      {
        "label": "K < 0",
        "note": "Anticlastic: saddle, body-side waist"
      }
    ],
    "caption": "Flat sheet bends freely only to K = 0"
  },
  "source": {
    "name": "Wikipedia: Gaussian curvature",
    "url": "https://en.wikipedia.org/wiki/Gaussian_curvature"
  },
  "past": [
    "Munsell colour: hue, value and chroma",
    "Mould texture: VDI 3400 grades and draft",
    "The Kano model: must-bes, performance and delight",
    "Design for disassembly",
    "Itten's seven colour contrasts"
  ]
};

const DESIGN = {
  "name": "Herman Miller Aeron chair",
  "designer": "Bill Stumpf and Don Chadwick (for Herman Miller)",
  "year": "1994",
  "why": "Stumpf and Chadwick replaced foam and upholstery with a suspended Pellicle mesh held in glass-fibre reinforced plastic frames, so the seat breathes and spreads pressure, and the open structure became the chair's visual identity. Offering it in three sizes (A, B and C) rather than one adjustable average treated body-size variation as a design input, and its skeletal, technical look changed what an office chair was expected to be.",
  "source": {
    "name": "Wikipedia: Aeron chair",
    "url": "https://en.wikipedia.org/wiki/Aeron_chair"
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

