// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "1 Dec 2026, 6:55 AM IST";

const QUOTE = {
  "text": "A chair is a very difficult object. A skyscraper is almost easier. That is why Chippendale is famous.",
  "author": "Ludwig Mies van der Rohe"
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
        "title": "Marc Marquez confirmed for Valencia Test",
        "source": "motogp.com",
        "url": "https://www.motogp.com/en/news/2026/11/30/marc-marquez-confirmed-for-valencia-test/1269410",
        "img": "https://resources.motogp.pulselive.com/photo-resources/2026/11/30/971568f4-78f8-43e1-9b62-543fb1eadec9/LG9_4930.jpg?width=1200&height=630",
        "why": "Recently retired Marquez makes a one-day return on Ducati's 850cc bike at today's test, sharing the box with Pedro Acosta."
      },
      {
        "title": "Honda 2W Sales Breakup Oct 2026 – Activa, Shine, Unicorn, Dio, Hornet, CB350, SP160",
        "source": "RushLane",
        "url": "https://www.rushlane.com/honda-2w-sales-breakup-oct-2026-activa-shine-unicorn-dio-12561884.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/08/new-honda-activa-scooter-sales.jpg",
        "why": "Honda sold 734,472 two-wheelers in October, up 12.89%; the Activa alone sold 386,029 units domestically."
      },
      {
        "title": "New Electric Scooter Patented In India – Next From Keeway?",
        "source": "RushLane",
        "url": "https://www.rushlane.com/new-electric-scooter-patented-in-india-next-from-keeway-12562395.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/ezi-tecojet-patented-in-india.jpg",
        "why": "EZI TecoJet e-scooter design patented in India: 4,000W motor, 120+ km claimed range, optional ADAS radar; launch unconfirmed."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Bharat NCAP 2.0 Rollout Planned for October 2027: Report",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/bharat-ncap-20-rollout-planned-for-october-2027-report-136244",
        "why": "Adds accident avoidance and vulnerable road-user protection; 12 of about 18 carmakers have volunteered."
      },
      {
        "title": "JLR India Expects to Beat Projected 8–10% Luxury Car Market Growth in FY27",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/jlr-india-expects-to-beat-projected-810-percent-luxury-car-market-growth-in-fy27-136241",
        "img": "https://img.autocarpro.in/autocarpro/b652c453-cb65-43a6-abf6-9ac222daa658_landrover.avif",
        "why": "JLR cut UK-import prices about 18–23% after the India–UK trade deal; local assembly brought the Defender 110 to Rs 99 lakh."
      },
      {
        "title": "Upcoming car launches and debuts in December 2026",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/upcoming-car-launches-and-debuts-in-december-2026-441438",
        "img": "https://asset.autocarindia.com/static/news/images/20261127_122008_d85251bb.jpg",
        "why": "Honda Alpha EV debuts on 2 Dec, the JSW Combat PHEV on 3 Dec, and the VW Virtus facelift launches 11 Dec."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "South Korea November exports double to record on chip boom",
        "source": "Reuters (via Investing.com)",
        "url": "https://www.investing.com/news/economy-news/south-korea-november-exports-double-to-record-on-chip-boom-5057202",
        "img": "https://content-media.investing.com/trkd-images/LYNXMPEMB021J_L.jpg",
        "why": "Korean chip exports rose 264.9% to a record $62.98B, driven by high-bandwidth memory and data-centre demand."
      },
      {
        "title": "Two Research Teams Achieve Beyond-Break-Even Autonomous Quantum Error Correction in 3D Microwave Cavities",
        "source": "Quantum Computing Report",
        "url": "https://quantumcomputingreport.com/two-research-teams-achieve-beyond-break-even-autonomous-quantum-error-correction-in-3d-microwave-cavities/",
        "img": "https://quantumcomputingreport.com/wp-content/uploads/2026/11/image-224.png",
        "why": "Logical qubits outlived the best physical qubits (1.04x and 1.18x) without measurement feedback, per two Nature Physics papers."
      },
      {
        "title": "QuTech Demonstrates Coherent Control of a Majorana-Based Qubit in Coupled Kitaev Chains",
        "source": "Quantum Computing Report",
        "url": "https://quantumcomputingreport.com/qutech-demonstrates-coherent-control-of-a-majorana-based-qubit-in-coupled-kitaev-chains/",
        "img": "https://quantumcomputingreport.com/wp-content/uploads/2026/11/image-200.png",
        "why": "Coherent Rabi control of a Majorana qubit reported in Nature, though coherence lasts only tens of nanoseconds."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Ripik.ai Raises $14 Mn To Bring AI Intelligence To Factory Floors",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/ripik-ai-raises-14-mn-to-bring-ai-intelligence-to-factory-floors/",
        "img": "https://asset.inc42.com/2026/11/IMG_0456.JPG-1.jpg",
        "why": "Gaja Capital led the Series B for the industrial vision-AI startup, which says six of the ten largest steelmakers use it."
      },
      {
        "title": "Accel-Backed Vibe Coding Startup Rocket To Shut Down On December 31",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/accel-backed-vibe-coding-startup-rocket-to-shut-down-on-december-31/",
        "img": "https://asset.inc42.com/2025/09/Untitled-design-48.png",
        "why": "Shutting after a $40-50 Mn round collapsed amid alleged ARR overstatement, which the company denies."
      },
      {
        "title": "ED Searches Aspora, Dodo Payments Over Alleged FEMA Violations",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/ed-searches-aspora-dodo-payments-over-alleged-fema-violations/",
        "img": "https://asset.inc42.com/2026/11/crypto-scam-social-.png",
        "why": "ED alleges about ₹4,000 Cr of remittances were routed via stablecoins outside banking channels."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "7.9% Q2 GDP growth reinforces India's position as a global bright spot: PM",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/economy/news/momentous-7-9-q2-gdp-growth-shows-india-scaling-new-heights-pm-modi-126113000856_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2026-09/17/thumb/fitandfill/1200X628/1789626495-8535.jpg",
        "why": "Q2 FY27 GDP grew 7.9%, up from 7.8% in Q1, with manufacturing GVA at 9.3% and nominal GDP up 12.5%."
      },
      {
        "title": "Marico Buys Additional 20% Stake In Cosmix Wellness For ₹114 Cr",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/marico-buys-additional-20-stake-in-cosmix-wellness-for-%e2%82%b9114-cr/",
        "img": "https://asset.inc42.com/2026/11/ftr-7.jpg",
        "why": "Marico takes its Cosmix stake to 80%, after October's ₹1,012 Cr Plix stake purchase."
      },
      {
        "title": "BNP Paribas & Millennium Sell Meesho Shares Via ₹1,782 Cr Bulk Deals",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/bnp-paribas-millennium-sell-meesho-shares-via-%e2%82%b91782-cr-bulk-deals/",
        "img": "https://asset.inc42.com/2026/11/meesho-bulk-deal-social-.png",
        "why": "The sale came the day Meesho entered the MSCI India Index, with the stock up about 50% this year."
      }
    ]
  }
];

const CALENDAR = [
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
  },
  {
    "day": "Fri 4 Dec",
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
    "day": "Sat 5 Dec",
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
      "when": "1 Dec 2026 (today)",
      "what": "MotoGP: Valencia official test, first running of the 850cc 2027 bikes"
    },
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
    }
  ],
  "note": "Valencia GP (29 Nov): Raul Fernandez (Trackhouse Aprilia) won the season finale, 2.2s ahead of Marc Marquez in his final race, with Pedro Acosta third. Aprilia won the constructors' title.",
  "source": {
    "name": "motogp.com: 2027 pre-season dates",
    "url": "https://www.motogp.com/en/news/2026/09/02/confirmadas-las-fechas-de-la-pretemporada-de-motogp-2027/1088122"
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
    "title": "Grey",
    "artist": "Kölsch",
    "id": "4rjA5kJJWbwU1prXCvg6Fk",
    "why": "From the Danish producer's 2015 Kompakt album 1989; melodic, slow-building techno that sits between the progressive trance and house in your recent plays."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/22x2MMJpxobbJRbLDY42ar",
    "date": "2026-11-30"
  },
  "lately": [
    "Three Drives On A Vinyl",
    "KETTAMA",
    "Fred again..",
    "Oasis",
    "Tourist",
    "deadmau5"
  ]
};

const LEARN = {
  "term": "Developable surfaces and single curvature",
  "body": "A developable surface can be unrolled onto a flat plane without stretching, tearing or compressing, which mathematically means its Gaussian curvature is zero at every point. Apart from the plane, only three families qualify: generalised cylinders, cones and tangent surfaces of space curves; all are ruled by straight lines, but not every ruled surface is developable (a hyperbolic paraboloid is ruled yet has negative curvature). This matters because sheet metal, plywood, paper, leather and glass bend cheaply into developable forms, while double curvature (non-zero Gaussian curvature) has to be stretch-formed, pressed, moulded or blown, which adds tooling cost and springback. 'Single curvature' is useful shorthand, but the reliable check is a Gaussian curvature map in CAD: any region that is not zero will need material to stretch. That is why boatbuilders, sheet-metal enclosures and many architectural cladding systems rationalise free forms into developable panels.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Plane",
        "note": "K = 0, flat: no forming needed"
      },
      {
        "label": "Cylinder",
        "note": "K = 0, bends from flat sheet"
      },
      {
        "label": "Cone",
        "note": "K = 0, unrolls to a sector",
        "hl": true
      },
      {
        "label": "Sphere",
        "note": "K > 0, must stretch: press or mould"
      }
    ],
    "caption": "Zero Gaussian curvature means it unrolls flat."
  },
  "source": {
    "name": "Wikipedia: Developable surface",
    "url": "https://en.wikipedia.org/wiki/Developable_surface"
  },
  "past": [
    "Dash-to-axle ratio and stance",
    "Optical correction: designing for the eye",
    "Tolerance stack-up: worst case vs RSS",
    "Fitts's law for physical controls",
    "Form hierarchy: primary, secondary, tertiary"
  ]
};

const DESIGN = {
  "name": "Jaguar E-Type (Series 1)",
  "designer": "Malcolm Sayer",
  "year": "1961",
  "why": "Sayer, an aerodynamicist from the Bristol Aeroplane Company, shaped the body mathematically from the D-Type racer, so the long bonnet and tapering tail come from airflow rather than styling. Its monocoque centre section and few, continuous surfaces gave a form that reads as one gesture from nose to tail.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/1961_Jaguar_E-Type_S1_3.8.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:1961_Jaguar_E-Type_S1_3.8.jpg"
  },
  "source": {
    "name": "Wikipedia: Jaguar E-Type",
    "url": "https://en.wikipedia.org/wiki/Jaguar_E-Type"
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
      "model": "Honda Alpha EV (global debut)",
      "when": "2 Dec 2026",
      "price": "TBA"
    },
    {
      "model": "JSW Combat PHEV (unveil)",
      "when": "3 Dec 2026 (expected)",
      "price": "TBA"
    },
    {
      "model": "Italjet Dragster 300 (India Bike Week)",
      "when": "4 Dec 2026",
      "price": "TBA"
    },
    {
      "model": "Volkswagen Virtus facelift",
      "when": "11 Dec 2026 (expected)",
      "price": "TBA"
    },
    {
      "model": "Hyundai Ioniq P",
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
    "name": "Autocar India: upcoming cars",
    "url": "https://www.autocarindia.com/upcoming-cars"
  }
};

