// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "4 Dec 2026, 6:53 AM IST";

const QUOTE = {
  "text": "When I am working on a problem, I never think about beauty. I think only how to solve the problem. But when I have finished, if the solution is not beautiful, I know it is wrong.",
  "author": "R. Buckminster Fuller"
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
        "title": "JSW Combat PHEV Launch Price Rs 40.99 L – 359 HP, 89 Km EV Range",
        "source": "RushLane",
        "url": "https://www.rushlane.com/jsw-combat-phev-launch-price-rs-40-99-l-359-hp-89-km-ev-range-12562744.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/jsw-combat-phev-launch-price-india-48.jpg",
        "why": "JSW Motors' first SUV: Jetour T2-based plug-in hybrid with an 18.4 kWh LFP pack; deliveries from mid-January."
      },
      {
        "title": "November 2026 car sales: PV sales grow 10.5 percent YoY",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/industry/november-2026-car-sales-pv-sales-grow-105-percent-yoy-441469",
        "img": "https://asset.autocarindia.com/static/news/images/20261201_134847_66bc1058.jpg",
        "why": "Wholesales topped 4.6 lakh; MG was the only carmaker up month-on-month, Toyota fell on both measures."
      },
      {
        "title": "New Volkswagen Virtus E25 Ready Production Starts – 1st Car Rolls Out, Up To 95% Localisation",
        "source": "RushLane",
        "url": "https://www.rushlane.com/new-volkswagen-virtus-e25-ready-production-starts-12562696.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/Virtus-Facelift-Production-Starts-1.jpg",
        "why": "The sedan's first major update since 2022 is built at Chakan on MQB-A0-IN; launch set for 11 December."
      }
    ]
  },
  {
    "topic": "Motorcycles",
    "stories": [
      {
        "title": "Kawasaki KLE500 S Launch Price Rs 6.70 Lakh – 52 PS, LCD Display",
        "source": "RushLane",
        "url": "https://www.rushlane.com/kawasaki-kle500-s-launch-price-rs-6-70-lakh-52-ps-lcd-display-12562728.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/2027-Kawasaki-KLE500-S-Launch-price-india-7.jpg",
        "why": "Ninja 500's 451cc twin in a 21/17-inch spoked adventure bike, priced Rs 1.8 lakh above the Himalayan 750."
      },
      {
        "title": "TVS Motor Sales Rise 12% To 5.81 Lakh Units In November",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/tvs-motor-sales-rise-12-percent-to-581-lakh-units-in-november-136270",
        "img": "https://img.autocarpro.in/autocarpro/9a7c2682-145e-4f47-8986-56af8f2b2f50_image.png",
        "why": "Electric two-wheelers jumped 54% to 58,950 units and exports rose 16%, though sales fell 17% from October."
      },
      {
        "title": "Hero MotoCorp Sales Nov 2026 – 5.29 Lakh Domestic, VIDA Retail Up 106%",
        "source": "RushLane",
        "url": "https://www.rushlane.com/hero-motocorp-sales-nov-2026-5-29-lakh-domestic-vida-retail-up-106-12562530.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/10/india-two-wheeler-sales-exports-splendor-top-1.jpg",
        "why": "Total sales fell 7.8% YoY as motorcycles dropped, while scooters grew and VIDA reached a 12.6% e2W share."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "IonQ and C-DAC Sign MoU to Explore Quantum Computing in India",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/03/ionq-cdac-mou-quantum-computing-india/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-03_17-39.png",
        "why": "Could put IonQ trapped-ion systems on C-DAC's Qniverse platform, used by 15,000+ people at 300+ institutions."
      },
      {
        "title": "Nvidia Partners With SpaceX To Launch Datacenters Into Space",
        "source": "The Next Platform",
        "url": "https://www.nextplatform.com/compute/2026/12/02/nvidia-partners-with-spacex-to-launch-datacenters-into-space/5313880",
        "img": "https://image.nextplatform.com/5313884.jpg?imageId=5313884&x=0&y=0&cropw=100&croph=100&panox=0&panoy=0&panow=100&panoh=100&width=1200&height=683",
        "why": "Kyber Galaxy, a rack a third the size of NVL72 with 72 Rubin GPUs, is due to fly on SpaceX satellites next year."
      },
      {
        "title": "Olivaw raises seed funding to coordinate commercial robot fleets and building infrastructure",
        "source": "Robotics & Automation News",
        "url": "https://roboticsandautomationnews.com/2026/12/03/olivaw-raises-seed-funding-to-coordinate-commercial-robot-fleets-and-building-infrastructure/107853/",
        "img": "https://roboticsandautomationnews.com/wp-content/uploads/2026/12/olivaw-robotics-1.png",
        "why": "Munich startup links robots from 20+ makers with elevators and doors; a customer runs 30+ cleaning robots at an airport."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Inference startup Baseten raises $3B at $30B valuation",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/03/inference-startup-baseten-raises-3b-at-30b-valuation/",
        "img": "https://techcrunch.com/wp-content/uploads/2022/05/GettyImages-183583746.jpg",
        "why": "Series G led by Sands and Altimeter more than doubles June's valuation; Baseten says its revenue run rate tripled."
      },
      {
        "title": "Cognition reaches $78B valuation just 3 months after hitting $48B",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/05/Scott-wu-headshot-e1780070238342.png",
        "why": "The Devin maker raised over $3B as its annualised revenue run rate passed $1.4B, up from about $900M in September."
      },
      {
        "title": "Eternal Launches Enterprise AI Platform Ether",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/eternal-launches-enterprise-ai-platform-ether/",
        "img": "https://asset.inc42.com/2026/12/Ref-Image-2.png",
        "why": "Built inside Zomato and used by 15,000+ Eternal staff, the no-code app and agent builder is now open to all enterprises."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Indian shares extend losses on caution ahead of RBI policy; rate-sensitives drag",
        "source": "Reuters (via Business Recorder)",
        "url": "https://www.brecorder.com/news/40451918/indian-shares-extend-losses-on-caution-ahead-of-rbi-policy-rate-sensitives-drag",
        "img": "https://i.brecorder.com/large/2026/10/23073943b1eaca5.jpg",
        "why": "Third straight fall, with Sensex at 83,367; most analysts expect a 25 bps hike at today's 10 AM decision."
      },
      {
        "title": "Hyundai Crosses 1 Crore Car Sales – Bayon Marks Milestone, i10 Leads With 21.6 Lakh, Creta 15.4 Lakh",
        "source": "RushLane",
        "url": "https://www.rushlane.com/hyundai-1-crore-car-sales-bayon-becomes-milestone-car-i10-leads-overall-12562709.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/new-hyundai-bayon-13.jpg",
        "why": "Ten million domestic sales in about 30 years; a Rs 45,000 crore plan brings 26 launches and updates by 2030."
      },
      {
        "title": "Indian rupee ends choppy day flat, all eyes turn to RBI policy outcome",
        "source": "Reuters (via Business Recorder)",
        "url": "https://www.brecorder.com/news/40451919/indian-rupee-ends-choppy-day-flat-all-eyes-turn-to-rbi-policy-outcome",
        "img": "https://i.brecorder.com/large/2026/11/270758541ca9304.webp",
        "why": "Closed at 92.96 per dollar as the dollar index hit a 21-month high; swaps fully price a 50 bps hike."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Fri 4 Dec",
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
    "day": "Sat 5 Dec",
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
    "day": "Sun 6 Dec",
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
    }
  ],
  "note": "Off-season. At the first 850cc test on 1 Dec, Fabio Quartararo was fastest on his Honda debut, ahead of Fermin Aldeguer and Pedro Acosta.",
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
    "title": "Midnight on Rainbow Road",
    "artist": "Leon Vynehall",
    "id": "3j63zGG3rkxxJ0cBmQF6Op",
    "why": "A slow-building six-minute track from the English house producer, in the same warm, melodic lane as the Fred again.. and Caribou plays this week."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/22x2MMJpxobbJRbLDY42ar",
    "date": "2026-11-30"
  },
  "lately": [
    "Fred again..",
    "Daft Punk",
    "Caribou",
    "Floating Points",
    "FC Kahuna",
    "Aphex Twin"
  ]
};

const LEARN = {
  "term": "Rolling-ball fillets vs curvature-continuous blends",
  "body": "A constant-radius (rolling-ball) fillet meets its neighbouring faces with tangent (G1) continuity, so curvature jumps abruptly from zero on a flat face to 1/r the moment the fillet begins. The eye reads that jump in reflections: highlight lines kink at the fillet boundary and the edge looks like a hard, separately applied band rather than part of the form. A curvature-continuous (G2) blend, built as a variable-section, conic or 'softened' blend, ramps curvature up gradually from the face, so highlights bend smoothly round the corner and the volume reads as one continuous piece. The cost is that a G2 blend needs more set-back to reach the same tightest radius, is harder to specify on drawings and to check with radius gauges, and can make CAD features less robust. The popular rule that 'G2 is always better' is overstated: on small, matte, textured or bead-blasted parts the difference is barely visible, and G1 fillets remain the sensible default where reflections do not matter.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "G1 fillet",
        "note": "Tangent only: curvature jumps 0 to 1/r"
      },
      {
        "label": "Kink",
        "note": "Highlight lines break at the boundary"
      },
      {
        "label": "G2 blend",
        "note": "Curvature ramps in, highlights flow round",
        "hl": true
      },
      {
        "label": "Trade-off",
        "note": "More set-back, harder to spec and check"
      }
    ],
    "caption": "Where curvature jumps, reflections break."
  },
  "past": [
    "MAYA: Most Advanced Yet Acceptable",
    "Power vs precision grip (Napier)",
    "Developable surfaces and single curvature",
    "Dash-to-axle ratio and stance",
    "Optical correction: designing for the eye"
  ]
};

const DESIGN = {
  "name": "Range Rover (first generation)",
  "designer": "Spen King and Gordon Bashford, styling by David Bache",
  "year": "1970",
  "why": "It turned a working 4x4 into something refined with a few disciplined moves: a tall, airy glasshouse, a long horizontal waistline, a clamshell bonnet and a floating roof over flat, honest body sides. Aluminium outer panels on a steel chassis kept the surfaces simple to make, and the proportions were so right that the template still defines the brand.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Range_Rover_Classic_(1970)_Classic-Gala_2022_1X7A0287.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Range_Rover_Classic_(1970)_Classic-Gala_2022_1X7A0287.jpg"
  },
  "source": {
    "name": "Wikipedia: Range Rover Classic",
    "url": "https://en.wikipedia.org/wiki/Range_Rover_Classic"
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
      "model": "Italjet Dragster 300 (India Bike Week)",
      "when": "4 Dec 2026",
      "price": "TBA"
    },
    {
      "model": "Mahindra XEV 9e Stiluxe",
      "when": "8 Dec 2026",
      "price": "TBA"
    },
    {
      "model": "Volkswagen Virtus facelift",
      "when": "11 Dec 2026",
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
    "name": "RushLane and Autocar India launch reports",
    "url": "https://www.rushlane.com/mahindra-xev-9e-stiluxe-teased-before-december-8th-launch-12562697.html"
  }
};

