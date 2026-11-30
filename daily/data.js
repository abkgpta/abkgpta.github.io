// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "30 Nov 2026, 6:54 AM IST";

const QUOTE = {
  "text": "When the point of contact between the product and the people becomes a point of friction, then the industrial designer has failed.",
  "author": "Henry Dreyfuss"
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
        "title": "MotoGP Valencia GP: Fernandez wins finale with Marquez second on farewell",
        "source": "Autosport",
        "url": "https://www.autosport.com/motogp/news/motogp-valencia-gp-fernandez-wins-finale-with-marquez-second-on-farewell/10879044/",
        "img": "https://cdn-1.motorsport.com/images/amp/0qgKao8Y/s6/raul-fernandez-trackhouse-raci-2.jpg",
        "why": "Fernandez beat Marquez by 2.2s in his final race, Acosta third; Aprilia took the constructors' title, ending Ducati's run."
      },
      {
        "title": "Royal Enfield Himalayan 750 India launch price Rs 4.89 lakh – bookings open Dec 1",
        "source": "RushLane",
        "url": "https://www.rushlane.com/royal-enfield-himalayan-750-india-launch-price-rs-4-89-lakh-bookings-open-dec-1-12562270.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/new-royal-enfield-himalayan-750-launch-price-22.jpg",
        "why": "The 743cc twin makes 55 PS and 63 Nm; spoked-wheel version costs Rs 5.14 lakh."
      },
      {
        "title": "350cc to 500cc motorcycle sales Oct 2026 – RE, Honda, Triumph, KTM, Bajaj",
        "source": "RushLane",
        "url": "https://www.rushlane.com/350cc-to-500cc-motorcycle-sales-oct-2026-re-honda-triumph-ktm-12562167.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/09/new-honda-cb350c-launch-price-5.jpg",
        "why": "The segment grew 10.32% to 1,42,177 units; Royal Enfield held 81.79% share, Honda CB350 rose 73.61%."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Honda Alpha electric SUV teased again – illuminated H logo, LED light, big touchscreen",
        "source": "RushLane",
        "url": "https://www.rushlane.com/honda-alpha-electric-suv-teased-again-h-logo-led-touchscreen-12562332.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/honda-alpha-electric-suv-teaser-new-out-1.jpg",
        "why": "Honda's first made-in-India electric SUV gets its global premiere in India on 2 December."
      },
      {
        "title": "Top 10 electric cars Oct 2026 – Punch, XEV 9S, Windsor, Nexon, Harrier, eVitara",
        "source": "RushLane",
        "url": "https://www.rushlane.com/top-10-electric-cars-oct-2026-punch-xev-9s-windsor-nexon-12562296.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/03/new-tata-punch-ev-waiting-period-1.jpeg",
        "why": "EV dispatches rose 75% to 39,170; Punch EV hit 5,060, the first Indian EV car past 5,000 a month."
      },
      {
        "title": "Mini Cooper SE launch price Rs 53.90 L – Paul Smith Editions ICE and EV range",
        "source": "RushLane",
        "url": "https://www.rushlane.com/mini-cooper-se-launch-price-rs-53-90-l-paul-smith-editions-12562214.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/bmw-india-mini-launch-kareena-kapoor-2.jpg.jpg",
        "why": "Fully imported, with a 54.2 kWh battery, 402 km WLTP range and 218 hp; deliveries begin in December."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "USTC demonstrates 123-qubit ultracold-atom optical lattice processor",
        "source": "Quantum Computing Report",
        "url": "https://quantumcomputingreport.com/ustc-demonstrates-123-qubit-ultracold-atom-optical-lattice-processor-using-spin-selective-orbit-qubits/",
        "img": "https://quantumcomputingreport.com/wp-content/uploads/2026/11/image-223.png",
        "why": "Rubidium-87 atoms form a 123-qubit cluster state; two-qubit CZ gates average 94.8% fidelity."
      },
      {
        "title": "Qedma, IBM, RIKEN and BlueQubit resolve prethermal Floquet dynamics on 74 qubits",
        "source": "Quantum Computing Report",
        "url": "https://quantumcomputingreport.com/qedma-ibm-riken-and-bluequbit-resolve-prethermal-floquet-dynamics-on-74-qubits-beyond-classical-convergence-limits/",
        "img": "https://quantumcomputingreport.com/wp-content/uploads/2026/11/image-217.png",
        "why": "Run mainly on IBM's 156-qubit Heron r3, past the point where classical tensor-network methods stopped converging."
      },
      {
        "title": "University of Waterloo delivers quantum photon sources to Canadian Space Agency for QEYSSat",
        "source": "Quantum Computing Report",
        "url": "https://quantumcomputingreport.com/university-of-waterloo-delivers-quantum-photon-sources-to-canadian-space-agency-for-qeyssat-mission/",
        "img": "https://quantumcomputingreport.com/wp-content/uploads/2026/11/image-219.png",
        "why": "Two ground light sources for a quantum-key satellite uplink; the mission launches no earlier than 2027."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "India's Astrobase raises $75M to build SpaceX-style reusable rockets",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/11/29/indias-astrobase-raises-75m-to-build-spacex-style-reusable-rockets/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/11/astrobase-co-founders.jpg",
        "why": "Peak XV led the Series A; its 800 kN Everest engine is about 80% 3D-printed, first orbital launch targeted for 2029."
      },
      {
        "title": "Flipkart's losing its edge, and Walmart's patience",
        "source": "Inc42",
        "url": "https://inc42.com/features/flipkarts-losing-its-edge-and-walmarts-patience/",
        "img": "https://asset.inc42.com/2026/11/Flipkart-Outline-social.jpg",
        "why": "CEO Kalyan Krishnamurthy steps down on 4 Dec; the IPO slips to 2028 at the earliest after an ₹8,468 Cr FY26 group loss."
      },
      {
        "title": "IRDAI's bitter pill for insurtechs",
        "source": "Inc42",
        "url": "https://inc42.com/features/irdais-bitter-pill-for-insurtechs/",
        "img": "https://asset.inc42.com/2026/11/IRDAI-Cap-insuretech_Markets-soc.jpg",
        "why": "A proposed cap on management expenses (12.5% for life, 20% for general insurers) could squeeze insurtech distribution from April 2027."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "PV dispatches seen rising 7–8% in November, industry on course for a record 5.3–5.4 million units in 2026",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/pv-dispatches-seen-rising-78-percent-in-november-industry-on-course-for-a-record-5354-million-units-in-2026-136223",
        "img": "https://img.autocarpro.in/autocarpro/e4f48f7f-a427-4930-8994-33cad2e90ab2_image.png",
        "why": "November wholesale is estimated at 4.45–4.50 lakh units, but dealer stock is about 2.9 lakh, up from 2–2.1 lakh."
      },
      {
        "title": "ICRA raises FY2027 CV industry growth forecast to 8-10%",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/icra-raises-fy2027-cv-industry-growth-forecast-to-8-10-percent-136222",
        "img": "https://img.autocarpro.in/autocarpro/996dac6b-53bb-4019-9ee9-66bad0d38b8d_whatevs-_1_.jpg",
        "why": "Up from 4–6% after commercial vehicle wholesale grew 29% in Q2 FY27; ICRA expects H2 to slow."
      },
      {
        "title": "MRAI seeks zero duty on aluminium scrap imports in Budget 2027-28",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/mrai-seeks-zero-duty-on-aluminium-scrap-imports-in-budget-2027-28-136224",
        "img": "https://img.autocarpro.in/autocarpro/f7432361-d14c-45c4-b01a-7eb3d498acc4_Industrial-Scrapyard-of-Compressed-Metal.png",
        "why": "Recyclers want the 2.5% duty removed; India's secondary aluminium industry gets nearly 85% of its feedstock from imported scrap."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Mon 30 Nov",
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
  }
];

const RACING = {
  "items": [
    {
      "when": "1 Dec 2026",
      "what": "MotoGP: Valencia Test, first official run of the 850cc 2027 bikes"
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
    "name": "Autosport: Valencia GP report",
    "url": "https://www.autosport.com/motogp/news/motogp-valencia-gp-fernandez-wins-finale-with-marquez-second-on-farewell/10879044/"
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
    "title": "Loud Places",
    "artist": "Jamie xx",
    "id": "1jy7SkRcmBCTcv4ZMtwz29",
    "why": "From Jamie xx's 2015 album In Colour, with Romy of The xx singing; a slow-building house track that fits the melodic dance music in your recent plays."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/22x2MMJpxobbJRbLDY42ar",
    "date": "2026-11-30"
  },
  "lately": [
    "Kolter",
    "CHRIS STASSY",
    "dentist",
    "SELKER",
    "Nick Curly",
    "Dennis Ferrer"
  ]
};

const LEARN = {
  "term": "Dash-to-axle ratio and stance",
  "body": "Dash-to-axle is the horizontal distance between the base of the windscreen (where the A-pillar meets the cowl) and the centre of the front wheel, and car designers treat it as the strongest single cue to a vehicle's layout. A long dash-to-axle tells the eye the engine sits longitudinally behind the front axle, as on rear-drive BMWs or Jaguars, which is why it reads as premium and powerful. Transverse front-wheel-drive packages push the cabin forward over the wheels, giving a short dash-to-axle and a longer front overhang that reads as practical rather than sporting. The proportion is fixed largely by package hard points: engine, crash structure, pedestrian-protection space and wheel size, so a designer can exaggerate it with a rearward cowl point, a long bonnet shut line or dark lower panels, but cannot fake it entirely. It is often treated as purely aesthetic, yet on EV skateboards there is no engine to package, and many still imitate a long dash-to-axle simply because buyers have learned to read it as quality.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Cowl",
        "note": "Base of windscreen, A-pillar root"
      },
      {
        "label": "Axle",
        "note": "Centre of the front wheel"
      },
      {
        "label": "Long",
        "note": "Engine behind axle: reads as premium",
        "hl": true
      },
      {
        "label": "Short",
        "note": "Transverse FWD: cabin pushed forward"
      }
    ],
    "caption": "The gap between windscreen and wheel sets the stance."
  },
  "past": [
    "Optical correction: designing for the eye",
    "Tolerance stack-up: worst case vs RSS",
    "Fitts's law for physical controls",
    "Form hierarchy: primary, secondary, tertiary",
    "Natural mapping: controls that explain themselves"
  ]
};

const DESIGN = {
  "name": "Land Rover Series I",
  "designer": "Maurice Wilks",
  "year": "1948",
  "why": "With steel rationed after the war, Wilks built the body from flat aluminium-alloy panels that needed only simple tooling and never rusted, on a separate ladder chassis with four-wheel drive. Every surface was shaped by how it could be made and repaired, and that honest, utilitarian form became the template for the Defender line.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Land_Rover_Series_I_1948_(HUE_166).jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Land_Rover_Series_I_1948_(HUE_166).jpg"
  },
  "source": {
    "name": "Wikipedia: Land Rover Series",
    "url": "https://en.wikipedia.org/wiki/Land_Rover_Series"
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
      "model": "Honda Alpha EV (debut)",
      "when": "2 Dec 2026",
      "price": "~₹16 lakh (expected)"
    },
    {
      "model": "JSW Combat SUV (unveil)",
      "when": "Early Dec 2026",
      "price": "₹30–50 lakh (reported est.)"
    },
    {
      "model": "Italjet Dragster 300",
      "when": "4–5 Dec 2026 (India Bike Week)",
      "price": "TBA"
    },
    {
      "model": "Volkswagen Virtus facelift",
      "when": "11 Dec 2026",
      "price": "₹10.7–19.2 lakh (current range)"
    },
    {
      "model": "Hyundai Ioniq P",
      "when": "16 Jan 2027",
      "price": "₹9.8–13 lakh (est.)"
    },
    {
      "model": "Hero Xpulse 450",
      "when": "Early 2027",
      "price": "~₹3 lakh (est.)"
    }
  ],
  "source": {
    "name": "Business Today / Autocar India",
    "url": "https://businesstoday.in/latest/trends/photo/december-car-launches-new-fortuner-honda-alpha-ev-jsw-combat-and-the-one-you-can-actually-buy-567675-2026-11-17"
  }
};

