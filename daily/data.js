// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "18 Dec 2026, 6:58 AM IST";

const QUOTE = {
  "text": "Content precedes design. Design in the absence of content is not design, it's decoration.",
  "author": "Jeffrey Zeldman"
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
        "title": "Proposed ABS rules could increase two-wheeler prices by up to 10 percent",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/industry/proposed-abs-rules-could-increase-two-wheeler-prices-by-up-to-10-percent-441612",
        "img": "https://asset.autocarindia.com/static/news/images/20261217_113312_1ce1783c.jpeg",
        "why": "Draft rule makes ABS mandatory on all two-wheelers built from April 2028; comments open for 30 days."
      },
      {
        "title": "Honda patent reveals motorcycle lane-keeping tech that can steer for you",
        "source": "Visordown",
        "url": "https://www.visordown.com/news/honda-patent-reveals-motorcycle-lane-keeping-tech-can-steer-you",
        "img": "https://www.visordown.com/sites/default/files/2026-12/screenshot-2026-12-16-at-13.48.05.png",
        "why": "Surround-view camera and IMU predict the bike's path and add steering corrections; a switch turns it off."
      },
      {
        "title": "Top 10 Motorcycles Nov 2026 – Splendor, Shine, Pulsar, Deluxe, Apache, Classic, Unicorn",
        "source": "RushLane",
        "url": "https://www.rushlane.com/top-10-motorcycles-nov-2026-splendor-shine-pulsar-deluxe-12563593.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2025/06/2025-tvs-apache-rtr-200-4v-launch-price.jpg",
        "why": "Domestic motorcycle sales fell 9.52% year on year in November while exports rose; Splendor still leads."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "1,604hp BYD Denza Z becomes fastest production EV around Nurburgring",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/1604hp-byd-denza-z-becomes-fastest-production-ev-around-nurburgring-441616",
        "img": "https://asset.autocarindia.com/static/news/images/20261217_135332_c51c6522.jpg",
        "why": "A 6:50.964 Nordschleife lap beat the previous production-EV record by about 4.6 seconds."
      },
      {
        "title": "Maruti Y43 compact SUV spied testing for the first time",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/maruti-y43-compact-suv-spied-testing-for-the-first-time-441608",
        "img": "https://asset.autocarindia.com/static/news/images/20261217_083710_d06a1f18.jpg",
        "why": "A sub-Brezza SUV aimed at the Punch and Exter, expected in the second half of 2027."
      },
      {
        "title": "Next-gen BMW M3 ICE design previewed via patent filing",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/next-gen-bmw-m3-ice-design-previewed-via-patent-filing-441605",
        "img": "https://asset.autocarindia.com/static/news/images/20261217_064210_06ef0337.jpg",
        "why": "Indian design patent shows the combustion M3's bodykit well ahead of its expected 2028 debut."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Small pipes could be a big business—if Autofac can automate it",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/17/small-pipes-could-be-a-big-business-if-autofac-can-automate-it",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/CN9A0173.jpg",
        "why": "Root Ventures-led seed to automate fluid-line making, where inspection was about 80% of cycle time."
      },
      {
        "title": "Nabhdrishti Aerospace Raises ₹77 Cr To Scale Jet Engine Manufacturing",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/nabhdrishti-aerospace-raises-%E2%82%B977-cr-to-scale-jet-engine-manufacturing/",
        "img": "https://asset.inc42.com/2026/12/nabhdrishti_founders_1200x675.jpg",
        "why": "Building an 85,000 sq ft Bengaluru plant, targeting 1,000 engines a month by December 2027."
      },
      {
        "title": "US Air Force Opens Search for Fundamentally New Qubit Designs",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/16/us-air-force-opens-search-for-fundamentally-new-qubit-designs/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/Rethinking-the-qubit-1.png",
        "why": "Up to $1.5 million per project for new qubit ideas; white papers due 26 January 2027."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Ramp's valuation nearly doubles in 6 months with $3B raise",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/16/ramps-valuation-nearly-doubles-in-six-months-with-3b-raise/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/ramp-founders.jpg",
        "why": "Third raise this year, at a $78 billion valuation; expects $2.5 billion annualised revenue by year end."
      },
      {
        "title": "Defence Tech Startup ASTRM Raises $8.3 Mn To Build Battlefield AI Platform",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/defence-tech-startup-astrm-raises-8-3-mn-to-build-battlefield-ai-platform/",
        "img": "https://asset.inc42.com/2026/12/Untitled-Design-21.png",
        "why": "Elevation Capital-led round for a year-old Bengaluru startup building a battlefield operating system."
      },
      {
        "title": "Men's Fashion Startup Drip Club Raises $9 Mn At $30 Mn Valuation",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/mens-fashion-startup-drip-club-raises-9-mn-at-30-mn-valuation/",
        "why": "Seed round for an invite-only men's shopping app, with Peak XV, CRED and Kunal Shah reported as backers."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Kwality Wall's to acquire 63.7% stake in Go Zero at Rs 600 Cr valuation",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/kwality-walls-to-acquire-637-stake-in-go-zero-at-rs-600-cr-valuation-12917180",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/17/kwality-2026-12-17-09-55-13.png",
        "why": "Ice cream major takes control of the low-calorie brand, which expects Rs 200–220 Cr turnover in FY27."
      },
      {
        "title": "Fibe shares list at discount to IPO price on NSE and BSE",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/fibe-shares-list-at-discount-to-ipo-price-on-nse-and-bse-12917299",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/06/30/fibe-2026-06-30-14-03-15.png",
        "why": "Opened below its Rs 179 issue price after retail investors subscribed only 0.58 times."
      },
      {
        "title": "Carlsberg India fixes IPO price band at Rs 404-425, eyes Rs 24,485 Cr valuation",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/carlsberg-india-fixes-ipo-price-band-at-rs-404-425-eyes-rs-24485-cr-valuation-12906861",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/14/carlsberg-ipo-2026-12-14-14-05-59.png",
        "why": "Offer for sale of about Rs 3,673 Cr runs 17–21 December; FY26 profit rose 22%."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Fri 18 Dec",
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
  },
  {
    "day": "Sun 20 Dec",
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
    "day": "Mon 21 Dec",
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
  "runs": 2,
  "km": "12.7",
  "latest": {
    "date": "22 Nov",
    "km": "11.0",
    "pace": "8:27"
  }
};

const MUSIC = {
  "song": {
    "title": "Baby I'm Yours",
    "artist": "Breakbot",
    "id": "5jr6pG3khBcBXZRm8NogSe",
    "why": "French disco-funk from the Ed Banger label, right between the Daft Punk and Michael Jackson you've had on lately."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/6nKxveI9nJXBT99OKmtcnX",
    "date": "2026-12-14"
  },
  "lately": [
    "Oasis",
    "Daft Punk",
    "Michael Jackson",
    "Electric Light Orchestra",
    "Arctic Monkeys",
    "Phil Collins"
  ]
};

const LEARN = {
  "term": "Product pareidolia: why fronts read as faces",
  "body": "Pareidolia is the tendency to see faces in non-face patterns, and two dots above a horizontal line is enough to trigger it; the brain's face-detection response is fast and largely automatic. Product fronts with a symmetric pair of lamps, ports or dials above a grille or slot are read this way whether or not the designer intended it, so headlamp angle and grille shape get interpreted as an expression. Windhager and colleagues (Human Nature, 2008) found that people consistently identified facial features in car fronts and agreed on traits such as aggressive or friendly, linked to the shape of the lamps and the grille. This is why designers tune the 'face' deliberately: narrow, downward-slanting lamps read as assertive, round lamps and an upturned air intake read as friendly or toy-like. The effect is a reading tendency, not a law: context, colour and proportion shift the response, and a face that is too literal can make a product feel cartoonish rather than designed.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Pattern",
        "note": "Two dots over a line: lamps over a grille"
      },
      {
        "label": "Detect",
        "note": "Brain flags a face fast and automatically",
        "hl": true
      },
      {
        "label": "Read",
        "note": "Lamp slant and grille shape read as mood"
      },
      {
        "label": "Tune",
        "note": "Shape the face on purpose, or break it up"
      }
    ],
    "caption": "Two lamps and a grille are enough to make a face"
  },
  "source": {
    "name": "Windhager et al., Face to Face: The Perception of Automotive Designs (Human Nature, 2008)",
    "url": "https://link.springer.com/article/10.1007/s12110-008-9047-z"
  },
  "past": [
    "Gloss units: specifying sheen in CMF",
    "Curvature combs: reading a curve before the surface",
    "Ribs and bosses: stiffness without sink marks",
    "Radius hierarchy: ordering fillets from large to small",
    "Gaussian curvature: synclastic, anticlastic, developable"
  ]
};

const DESIGN = {
  "name": "Olivetti Programma 101",
  "designer": "Mario Bellini",
  "year": "1965",
  "why": "Bellini wrapped one of the first desktop programmable computers in a low, sloping aluminium shell sized for an office desk, with the keyboard, printer and magnetic-card slot laid out in one readable sweep. It turned a room-sized category into a personal object, and the form signalled approachability at a time when computers were machines for specialists.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Olivetti_Programma_101_(Enter_Museum).jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Olivetti_Programma_101_(Enter_Museum).jpg"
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
    },
    {
      "model": "Nissan Patrol (bookings open)",
      "when": "Jan 2027",
      "price": "~₹1.75 crore (est.)"
    }
  ],
  "source": {
    "name": "Autocar India: upcoming launches and bike news",
    "url": "https://www.autocarindia.com/car-news/upcoming-car-launches-and-debuts-in-december-2026-441438"
  }
};
