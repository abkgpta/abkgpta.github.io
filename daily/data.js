// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "31 Dec 2026, 7:02 AM IST";

const QUOTE = {
  "text": "The best is the enemy of the good.",
  "author": "Voltaire"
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
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Indian Startup Funding Climbs To Four-Year High Of $11.1 Bn In 2026",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/indian-startup-funding-climbs-to-four-year-high-of-11-1-bn-in-2026/",
        "img": "https://asset.inc42.com/2026/12/AFR-FUNDING_YIR-FTR-100.jpg",
        "why": "Funding rose 8% from $10.2 Bn; growth-stage money overtook late-stage for the first time since 2014."
      },
      {
        "title": "Nexus Venture-Backed MoveInSync Files IPO Papers, Eyes ₹320 Cr Fresh Issue",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/nexus-venture-backed-moveinsync-files-ipo-papers-eyes-%e2%82%b9320-cr-fresh-issue/",
        "img": "https://asset.inc42.com/2026/12/FT-16.png",
        "why": "The commute-tech firm's operating revenue grew 44.2% to ₹778.6 Cr in FY26; ₹200.7 Cr goes to debt."
      },
      {
        "title": "Can Battery Smart's ₹1,650 Cr IPO Clear The Path To Profits?",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/can-battery-smarts-%e2%82%b91650-cr-ipo-clear-the-path-to-profits/",
        "img": "https://asset.inc42.com/2026/12/Battery-Smart-Shareholding-Pattern-social.jpg",
        "why": "The EV battery-swap network lost ₹280.1 Cr in FY26, but its EBITDA loss narrowed to ₹9.5 Cr."
      }
    ]
  },
  {
    "topic": "Motorcycles",
    "stories": [
      {
        "title": "2027 Yamaha R1 and R1M Final Editions revealed",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/2027-yamaha-r1-and-r1m-final-editions-revealed-441701",
        "img": "https://asset.autocarindia.com/static/news/images/20261228_104908_42b02552.jpg",
        "why": "The 200hp 997cc superbike gets a send-off in Japan; sales start 10 February 2027."
      },
      {
        "title": "Ather Energy Begins Trial Production at Maharashtra Factory",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/ather-energy-begins-trial-production-at-maharashtra-factory-136906",
        "img": "https://img.autocarpro.in/autocarpro/40929c4d-d2ac-4601-aca9-3ea79e813fdc_9312c2dc813844bb9593b6965dec5e40_UntitledDesign_17_.jpg",
        "why": "The third plant starts at 5 lakh units a year; the Konarc scooter is the first off the line."
      },
      {
        "title": "2027 Triumph Scrambler, Tracker 400 Spied With 4″ TFT Cluster",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/2027-triumph-scrambler-tracker-400-spied-with-4-tft-cluster-12564142.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/triumph-scrambler-tracker-400-tft-screen-cruise-control-cover.jpg",
        "why": "Triumph's 400 range, now eight models from ₹2.10–3.01 lakh, is set for a display upgrade."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "December PV Dispatches Likely to Dip up to 2% to Around 4 Lakh Units; 2026 to End at Record 5.36 Million",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/december-pv-dispatches-likely-to-dip-up-to-2-percent-to-around-4-lakh-units-2026-to-end-at-record-536-million-136915",
        "img": "https://img.autocarpro.in/autocarpro/128d115e-c9a0-4644-97d2-ff5da4e0ad46_pexelstomfisk5992514.jpg",
        "why": "About 17.5% annual growth; SUVs near a record 58% share and CNG cars pass one million."
      },
      {
        "title": "Renault Triber Turbo CNG Launch In January 2027 – Details",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/renault-triber-turbo-cng-launch-in-january-2027-details-12564166.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/09/renault-triber-turbo-review-3.jpg",
        "why": "Renault's first factory-fitted CNG car pairs the 100 PS 1.0 turbo with CNG, expected around 21–22 January."
      },
      {
        "title": "Mercedes Benz At Bharat Mobility 2027 – New GLB, Electric AMG GT 63, GT 53",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/mercedes-at-bharat-mobility-2027-new-glb-electric-amg-12564117.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/mercedes-india-auto-expo-2027-launches-1.jpg",
        "why": "Mercedes plans five launches and seven cars at the show, led by the new five- and seven-seat GLB."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "India's Defence AI And The Missing Link",
        "source": "Inc42",
        "url": "https://inc42.com/features/indias-defence-ai-and-the-missing-link/",
        "img": "https://asset.inc42.com/2026/12/Defense-ai_AI-Shift-soc.jpg",
        "why": "ASTRM raised $8.3 Mn for cross-vendor defence interoperability; IIT Kanpur gets a ₹500 Cr drone hub."
      },
      {
        "title": "BYD Takes On Tesla FSD With Free Lifetime City Driving Assist In China",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/byd-takes-on-tesla-fsd-with-free-lifetime-city-driving-assist-in-china-12564085.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/byd-gods-eye-self-driving-tech-1.jpg",
        "why": "An over-the-air rollout to about 3 million cars, against Tesla's 64,000 yuan FSD fee in China."
      },
      {
        "title": "Can India Make AI Companies Answer For Their Systems' Mistakes?",
        "source": "Inc42",
        "url": "https://inc42.com/features/can-india-make-ai-companies-answer-for-their-systems-mistakes/",
        "img": "https://asset.inc42.com/2026/12/SOC-7.jpg",
        "why": "MeitY's AI consultation paper, released 24 December, is open for comments until 31 January 2027."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "The remains of the year: Six standout India Inc stories that shaped 2026",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/industry/news/the-remains-of-the-year-six-standout-india-inc-stories-that-shaped-2026-126123001239_1.html",
        "why": "From Jio Platforms' record ₹30,188 crore IPO to the Tata Sons boardroom dispute and SpiceJet's halt."
      },
      {
        "title": "Cyberattacks On Banks, NFBCs Surge 112% YoY In 2026",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/cyberattacks-on-banks-nfbcs-surge-112-yoy-in-2026/",
        "img": "https://asset.inc42.com/2026/12/bank-cyberattack-illustration-social-1200x675-1.jpg",
        "why": "384 incidents at RBI-regulated entities this year; a revised customer-protection framework starts 1 January."
      },
      {
        "title": "Talbros Automotive to Acquire Marelli's 50% Stake in Joint Venture for ₹150 Crore",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/talbros-automotive-to-acquire-marellis-50-percent-stake-in-joint-venture-for-rs-150-crore-136914",
        "img": "https://img.autocarpro.in/autocarpro/0c5aa318-f764-4117-acbf-c22862985672_e7dc428b852e4bd98312e1d4bc867a9f_talbros.jpg",
        "why": "Talbros takes full control of the chassis JV for €15.22 million, with a four-year Marelli tech agreement."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Thu 31 Dec",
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
    "day": "Fri 1 Jan",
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
    "day": "Sat 2 Jan",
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
    "day": "Sun 3 Jan",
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
    "day": "Mon 4 Jan",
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
  "note": "Off-season. From 2027 the Sunday GP moves to 15:00 local and the Sprint to 16:00, and the warm-up is dropped. Qatar GP at Lusail follows on 12–14 Mar 2027.",
  "source": {
    "name": "motogp.com: 2027 pre-season dates",
    "url": "https://www.motogp.com/en/news/2026/09/02/2027-motogp-pre-season-dates-confirmed/1088122"
  }
};

const STRAVA = {
  "period": "last 30 days",
  "runs": 2,
  "km": "8.0",
  "latest": {
    "date": "22 Dec",
    "km": "3.0",
    "pace": "9:55"
  }
};

const MUSIC = {
  "song": {
    "title": "Can You Feel It",
    "artist": "Mr. Fingers",
    "id": "4mNwbj8hTUjbyZSHdQVIuL",
    "why": "Larry Heard's 1986 Chicago deep-house landmark, a warm, patient groove that sits between the DJ Seinfeld and Four Tet in your recent plays."
  },
  "playlist": {
    "name": "Weekly Trance Discovery",
    "url": "https://open.spotify.com/playlist/1ao4dnvF8DaQUsEwgADo3e",
    "date": "2026-12-28"
  },
  "lately": [
    "Hamid Al Shaeri",
    "Najib Alhoush",
    "Lapgan",
    "DJ Seinfeld",
    "Soul Wun",
    "Four Tet"
  ]
};

const LEARN = {
  "term": "Anisotropic finishes: brushed metal and directional highlights",
  "body": "A brushed or hairline finish cuts thousands of parallel micro-grooves into the surface, so it reflects light anisotropically: smooth along the grooves, scattered across them. The visible result is that a point light becomes a long streak running perpendicular to the brush direction, which is why a brushed panel's highlight moves differently from a polished one as you turn the part. That makes grain direction a design decision, not a finishing detail: it should follow the product's main axis, stay continuous across adjacent parts, and switch to a circular or spun grain on round features, where the highlight becomes a radial spoke. Grain also hides wear selectively, masking scratches that run with it while making cross-grain scratches stand out, so it belongs on the drawing alongside grit, coating and gloss. The common claim that brushing hides fingerprints is overstated: it disguises fine marks, but oily prints still show, especially under clear anodise or lacquer.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Grooves",
        "note": "Parallel micro-scratches from the abrasive"
      },
      {
        "label": "Streak ⟂",
        "note": "Highlight stretches across the grain"
      },
      {
        "label": "Grain map",
        "note": "Set direction per part on the drawing",
        "hl": true
      },
      {
        "label": "Wear",
        "note": "Hides with-grain marks, shows cross-grain"
      }
    ],
    "caption": "Specify grain direction like a dimension"
  },
  "past": [
    "Weber's law: designing above the just-noticeable difference",
    "Reveals and shadow gaps: featuring the joint",
    "Figure–ground: designing the negative space",
    "Ellipse degree and the minor-axis rule",
    "Trimmed vs untrimmed NURBS patches"
  ]
};

const DESIGN = {
  "name": "Citroën DS",
  "designer": "Flaminio Bertoni (styling) and André Lefèbvre (engineering), Citroën",
  "year": "1955",
  "why": "The DS treats body and engineering as one idea: its hydropneumatic suspension, single-spoke wheel and smooth, tapering aerodynamic shell were all part of the same push to make a car glide. Bertoni's tapering tail, floating roof and almost seamless surfaces made every other 1955 saloon look like a box on wheels, and it still reads as a study in how a radical technical concept can drive a coherent form.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Citroen_DS_19_series_1.JPG?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Citroen_DS_19_series_1.JPG"
  }
};

const FUNDING = {
  "summary": "$197.6 Mn raised by Indian startups across 19 deals, 21–26 Dec, down 41.9% from $340 Mn the week before.",
  "rounds": [
    {
      "company": "Traya",
      "amount": "$54 Mn",
      "stage": "Series C",
      "sector": "Healthtech"
    },
    {
      "company": "Hocco",
      "amount": "$49.5 Mn",
      "stage": "Series D",
      "sector": "Ice cream / F&B"
    },
    {
      "company": "Bergner India",
      "amount": "$27 Mn",
      "stage": "Series B",
      "sector": "Kitchenware"
    },
    {
      "company": "Bounce",
      "amount": "$27 Mn",
      "stage": "Series F",
      "sector": "Electric two-wheelers"
    },
    {
      "company": "Metafin",
      "amount": "$15 Mn",
      "stage": "Series B",
      "sector": "Rural cleantech financing"
    },
    {
      "company": "Zouk",
      "amount": "$8 Mn",
      "stage": "Series C",
      "sector": "D2C fashion accessories"
    }
  ],
  "source": {
    "name": "Entrackr weekly funding report",
    "url": "https://entrackr.com/report/weekly-funding-report-weekly-funding-report/funding-and-acquisitions-in-indian-startups-this-week-dec-21-dec-26-12949767"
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
