// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "21 Dec 2026, 6:57 AM IST";

const QUOTE = {
  "text": "Good design is actually a lot harder to notice than poor design, in part because good designs fit our needs so well that the design is invisible.",
  "author": "Don Norman"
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
        "title": "US Senate passes new chip export controls",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/20/us-senate-passes-new-chip-export-controls/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/11/GettyImages-2264644532.jpg?resize=1200,800",
        "why": "The bill folds in text from the AI Overwatch, Chip Security and Match Acts, and now moves to the House."
      },
      {
        "title": "Ashwini Vaishnaw Launches Chip Design Pillar Under Semicon 2.0",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/ashwini-vaishnaw-launches-chip-design-pillar-under-semicon-20-136696",
        "img": "https://img.autocarpro.in/autocarpro/a0ac0769-2817-4183-a11f-5f6748316511_image001_20261219092308_d9341b.jpg",
        "why": "India wants 200 companies in chip design by 2032, inside a programme worth Rs 1,27,500 crore."
      },
      {
        "title": "Quobly Details a Full CMOS Platform For Silicon Quantum Processors",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/18/quobly-details-a-full-cmos-platform-for-silicon-quantum-processors/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/stmicroelectronics-crolles-fab-big-room.jpg",
        "why": "Built with STMicroelectronics on its commercial 28nm process and 300mm wafers, using an existing chip fab."
      }
    ]
  },
  {
    "topic": "Motorcycles",
    "stories": [
      {
        "title": "TVS Sales Breakup Nov 2026 – Jupiter, Apache, XL, iQube, Raider, Ntorq, Radeon, Ronin",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/tvs-sales-breakup-nov-2026-jupiter-apache-xl-iqube-raider-ntorq-radeon-ronin-12563702.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/09/new-tvs-apache-160-sales-high.jpg",
        "why": "TVS sold 4,00,526 two-wheelers at home; its electric scooters rose 49.80% to 57,210 units."
      },
      {
        "title": "Yamaha Sales Breakup Nov 2026 – RayZR, XSR, Fascino, RZ, R15, MT15, Aerox, EC06",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/yamaha-sales-breakup-nov-2026-rayzr-xsr-fascino-rz-12563676.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/03/yamaha-r15-sales-new.jpeg",
        "why": "Domestic sales fell 10.63% to 52,144, yet the XSR climbed to second place with 8,066 units."
      },
      {
        "title": "Honda patent hints at possible supercharged Africa Twin",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/honda-patent-hints-at-possible-supercharged-africa-twin-441613",
        "img": "https://asset.autocarindia.com/static/news/images/20261217_123259_7301a43d.jpg",
        "why": "Drawings pair an electric supercharger with the 999cc twin, though they appear to show the Talon side-by-side."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Volvo Cars, Geely Plan Joint Venture to Run Belgium Plant",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/volvo-cars-geely-plan-joint-venture-to-run-belgium-plant-136708",
        "img": "https://img.autocarpro.in/autocarpro/95c17b54-eb51-404c-b1f4-c146d778edfa_Untitled-design_20261220_194742_0000.png",
        "why": "Volvo gives up 75% of its Ghent plant at a preliminary equity value of €343 million, keeping 25%."
      },
      {
        "title": "Mercedes CBU Model Price Cut Up To Rs 65 Lakh – Here's Why",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/mercedes-cbu-model-price-cut-up-to-rs-65-lakh-heres-why-12563660.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/mercedes-benz-g-class.jpg",
        "why": "Imported models drop by Rs 7.50 lakh to Rs 65 lakh; the Maybach SL 680 Monogram gets the largest cut."
      },
      {
        "title": "Mahindra Scorpio Lifestyler Spied Near Pune Plant – Massive Road Presence",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/mahindra-scorpio-lifestyler-spied-near-pune-plant-massive-road-presence-12563662.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/mahindra-scorpio-lifestyler-spied-near-pune-plant.jpg",
        "why": "The lifestyle pickup is expected by April 2027, with a 203 PS 2.0-litre turbo petrol."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Rockets, Drones, And AI: Inside India's 2026 Unicorn Class",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/rockets-drones-and-ai-inside-indias-2026-unicorn-class/",
        "img": "https://asset.inc42.com/2026/12/New-Unicorn-YIR-Soc-100.jpg",
        "why": "India added 13 unicorns in 2026, up from eight in 2025, including Skyroot, its first in spacetech."
      },
      {
        "title": "Jungle Ventures sees Atomberg's $1 billion IPO as blueprint for AI startups",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/companies/news/companies-start-ups-jungle-ventures-atomberg-ipo-india-ai-deeptech-investment-strategy-126122000289_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2026-12/20/thumb/fitandfill/1200X628/1797754937-66.jpeg",
        "why": "The appliance maker put 6.71% of operating revenue into R&D in FY26, far above its listed peers."
      },
      {
        "title": "Sugar.fit raises $17 Mn in Series B round led by Bertelsmann India",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/sugarfit-raises-17-mn-in-series-b-round-led-by-bertelsmann-india-12920433",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/18/sugarfit-2026-12-18-10-15-01.png",
        "why": "Tanglin and B Capital joined the round; FY25 revenue rose 77% to Rs 66.5 crore."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "JK Tyre Plans Rs 6,000 Crore Capex to Expand Output: Report",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/jk-tyre-plans-rs-6000-crore-capex-to-expand-output-report-136707",
        "img": "https://img.autocarpro.in/autocarpro/977728fb-cdc2-4d9e-a38c-74952d61457a_Untitled-design_20261220_192414_0000.png",
        "why": "The three-year plan would lift capacity by about 25% from 36 million tyres a year."
      },
      {
        "title": "Belrise Industries to Acquire Spain's Audeline Investments for €90.82 Million",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/belrise-industries-to-acquire-spains-audeline-investments-for-9082-million-136672",
        "img": "https://img.autocarpro.in/autocarpro/078bbac4-05d3-4af7-9be7-1b58b63503cb_High-Res-Design-AP.png",
        "why": "A 100% buyout of a group whose turnover grew from €13 million in 2023 to €31.3 million in 2025."
      },
      {
        "title": "Motherson To Acquire IMI In Philippines And Akebono Brake In Japan",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/motherson-to-acquire-imi-in-philippines-and-akebono-brake-in-japan-136598",
        "img": "https://img.autocarpro.in/autocarpro/c47ce5b5-8c01-4edc-969f-9dddac9145dd_ACI-Image-_16_.png",
        "why": "Two deals add an electronics maker with about $912 million in revenue and a brake maker with about $1 billion."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Mon 21 Dec",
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
    "day": "Tue 22 Dec",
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
    "title": "Pick Up",
    "artist": "DJ Koze",
    "id": "7dFvYtokT2xQH1HvaQgbgY",
    "why": "A looping, filtered disco-house cut from DJ Koze's 2018 album Knock Knock, close in spirit to the Daft Punk and Four Tet you've been playing."
  },
  "playlist": {
    "name": "Weekly Discovery Electronic",
    "url": "https://open.spotify.com/playlist/4DVYzXLFInlMsW5hNv0Rpg",
    "date": "2026-12-21"
  },
  "lately": [
    "Daft Punk",
    "Fatima Yamaha",
    "Three Drives",
    "Bonobo",
    "BICEP",
    "Four Tet"
  ]
};

const LEARN = {
  "term": "Metamerism: when matched colours stop matching",
  "body": "Two parts are a metameric match when they look identical under one light but have different spectral reflectance curves, so a change of light can pull them apart. It happens because the eye reduces a whole spectrum to three cone responses, and many different spectra can produce the same three values. In CMF work it bites when one colour is carried across moulded plastic, paint and fabric, since each uses different pigments or dyes. The usual control is to compare samples in a light booth under several illuminants, such as D65 daylight, incandescent A and a store or LED source, and to ask suppliers for spectral data as well as a visual match. A low Delta E is often quoted as proof of a match, but that is overstated: one figure holds only for the illuminant, observer and measuring geometry it was calculated with.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Two parts",
        "note": "Same colour name, different pigments"
      },
      {
        "label": "D65",
        "note": "Daylight: the parts look identical"
      },
      {
        "label": "Light A",
        "note": "Warm lamp: the match breaks",
        "hl": true
      },
      {
        "label": "Spectra",
        "note": "Match the curves and it holds"
      }
    ],
    "caption": "One pair of parts, judged under two lights"
  },
  "source": {
    "name": "Wikipedia: Metamerism (color)",
    "url": "https://en.wikipedia.org/wiki/Metamerism_(color)"
  },
  "past": [
    "Tumblehome: the inward lean of the greenhouse",
    "Zebra analysis: reading continuity in stripes",
    "Product pareidolia: why fronts read as faces",
    "Gloss units: specifying sheen in CMF",
    "Curvature combs: reading a curve before the surface"
  ]
};

const DESIGN = {
  "name": "Honda CB750 Four",
  "designer": "Yoshiro Harada (project lead) and team, Honda",
  "year": "1969",
  "why": "It puts the engine on show: four cylinders across the frame, answered by four separate mufflers that tie the road bike to Honda's Grand Prix racers. A front disc brake and raised handlebar sit with that hardware openly, so the mechanical layout does the styling work.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Honda_CB750_K0_cropped.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Honda_CB750_K0_cropped.jpg"
  },
  "source": {
    "name": "Honda: The Dream CB750 FOUR",
    "url": "https://global.honda/en/heritage/episodes/1969cb750four.html"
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
