// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "27 Dec 2026, 7:03 AM IST";

const QUOTE = {
  "text": "In the beginning I looked around and could not find quite the car I dreamed of. So I decided to build it myself.",
  "author": "Ferry Porsche"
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
        "title": "New Royal Enfield Roadster Spied – RE's First 250cc?",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/new-royal-enfield-roadster-spied-res-first-250cc-12563953.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-royal-enfield-250cc-bike-spied-cover.jpg",
        "why": "A camouflaged roadster smaller than the Guerilla, likely liquid-cooled; a 250cc RE platform is reportedly due in 2027."
      },
      {
        "title": "TVS Apache RTE Race Bike Sets Two New Performance Records",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/tvs-apache-rte-race-bike-sets-two-new-performance-records-details-12563909.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/tvs-racing-sets-two-new-performance-records-with-apache-rte-race-bike-cover.jpg",
        "why": "TVS's all-electric race bike hit 288 km/h and a 9.962-second quarter mile at Hosur's TAAL track."
      },
      {
        "title": "2027 Kawasaki Ninja H2 India Launch Price Rs 40.80 L – 31 bhp Less",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/2027-kawasaki-ninja-h2-india-launch-price-rs-40-80-l-31-bhp-less-12563980.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/2027-kawasaki-ninja-h2-india-launch-3.jpg",
        "why": "The BS6.2 supercharged H2 drops from 240 to 209 hp after changes to cylinders, pistons and supercharger intake."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Mahindra Beacon Spied With 5 Screens, Digital ORVM Before 11th Jan Launch",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/mahindra-beacon-spied-with-5-screens-digital-orvm-before-11th-jan-launch-12563967.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/mahindra-beacon-flagship-suv-5-screens-confirmed-4.jpg",
        "why": "Two of the flagship EV's five screens replace side mirrors, which would be a first for a car in India."
      },
      {
        "title": "2027 Maruti Car Launches – Fronx, WagonR, YMC, Y43, G Vitara, Jimny",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/2027-maruti-car-launches-fronx-wagonr-ymc-y43-g-vitara-jimny-12563582.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/maruti-samurai-electric-car-spied-7.jpg",
        "why": "Maruti's 2027 plan spans the YMC electric SUV, a Y43 sub-Brezza SUV and four facelifts."
      },
      {
        "title": "New Chery SUV Patented In India – Likely To Be Based On Tivoli",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/new-chery-suv-patented-in-india-likely-to-be-based-on-tivoli-12564009.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/tivoli-based-chery-suv-patented-in-india-7.jpg",
        "why": "A Tivoli-based Chery design, possibly JSW Motors' next model, on the platform behind Mahindra's XUV3XO."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Skyroot Targets 40 Rockets A Year With Tirupati Manufacturing Campus",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/skyroot-targets-40-rockets-a-year-with-tirupati-manufacturing-campus/",
        "img": "https://asset.inc42.com/2026/12/skyroot-vikram-1-social-.png",
        "why": "A 300-acre rocket campus; Skyroot plans full commercial Vikram launches from its third mission in 2027."
      },
      {
        "title": "Why Bengaluru Draws Half Of India's AI Startup Funding",
        "source": "Inc42",
        "url": "https://inc42.com/features/why-bengaluru-draws-half-of-indias-ai-startup-funding/",
        "img": "https://asset.inc42.com/2026/12/AI-Investments-story-social.jpg",
        "why": "Bengaluru took $1.9 Bn, 52% of AI-native startup funding since 2020, and hosts 150 of 279 such startups."
      },
      {
        "title": "CloudSEK CEO Alleges AI-Driven Attack Campaign After Exposing Ransomware Group",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/cloudsek-ceo-alleges-ai-driven-attack-campaign-after-exposing-ransomware-group/",
        "img": "https://asset.inc42.com/2026/12/soc-35.jpg",
        "why": "After CloudSEK exposed WhiteArmor's affiliate panel, the gang claimed a breach; sources close to CloudSEK deny it."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Bounce Raises $27 Mn Led By Sofina, Eicher Motors Joins As Strategic Investor",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/bounce-raises-27-mn-led-by-sofina-eicher-motors-joins-as-strategic-investor/",
        "img": "https://asset.inc42.com/2024/04/Bounce-Infinty-social.png",
        "why": "Royal Enfield's parent will help with manufacturing as Bounce grows from 15,000 to 100,000 e-scooters."
      },
      {
        "title": "Traya raises $54 Mn from Verlinvest in Series C round",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/traya-raises-54-mn-from-verlinvest-in-series-c-round-12936072",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/22/traya-2026-12-22-12-35-07.png",
        "why": "The hair-health brand's FY26 revenue rose 72.6% to Rs 585 Cr; funds go to offline centres and R&D."
      },
      {
        "title": "Mainrōse Gets Unilever Ventures' Backing To Take Its Fragrance Bet Beyond Mists",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/mainrose-gets-unilever-ventures-backing-to-take-its-fragrance-bet-beyond-mists/",
        "img": "https://asset.inc42.com/2026/12/Mainrose-profiling-Social.jpg",
        "why": "A ₹15 Cr seed round for the D2C body-mist brand, which plans to widen into bath and body care."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Big Offers, Uneven Rewards: Inside India's 22 New-Age Tech IPOs Worth ₹32,860 Cr In 2026",
        "source": "Inc42",
        "url": "https://inc42.com/features/big-offers-uneven-rewards-inside-indias-22-new-age-tech-ipos-worth-%E2%82%B932860-cr-in-2026/",
        "img": "https://asset.inc42.com/2026/12/IPO-in-2026-YIR-Soc0.jpg",
        "why": "SEDEMAC and Tonbo gained over 170%; Zetwerk's ₹5,012 Cr issue was the year's largest startup IPO."
      },
      {
        "title": "Rajasthan Takes 100+ Govt Websites Offline After Suspected Ransomware Threat",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/rajasthan-takes-100-govt-websites-offline-after-suspected-ransomware-threat/",
        "img": "https://asset.inc42.com/2026/12/ransomware-UPI-social-.png",
        "why": "The precautionary shutdown hit property registration; banks including Bank of India also tightened access."
      },
      {
        "title": "Eternal Gets ₹99 Cr GST Demand Order From Maharashtra Authorities",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/eternal-gets-%e2%82%b999-cr-gst-demand-order-from-maharashtra-authorities/",
        "img": "https://asset.inc42.com/2026/12/zomato-eternal.jpg",
        "why": "The Zomato and Blinkit parent faces an FY23 short-payment demand and plans to appeal."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Sun 27 Dec",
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
    "day": "Mon 28 Dec",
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
    "day": "Tue 29 Dec",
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
    "day": "Wed 30 Dec",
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
    "day": "Thu 31 Dec",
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
    "title": "1998",
    "artist": "Binary Finary",
    "id": "0ZcJZSx8cZndVwZrudIFy9",
    "why": "A 1998 trance anthem with a big melodic break, from the same late-90s era as the Three Drives, YORK and Paul van Dyk in your plays."
  },
  "playlist": {
    "name": "Weekly Discovery Electronic",
    "url": "https://open.spotify.com/playlist/4DVYzXLFInlMsW5hNv0Rpg",
    "date": "2026-12-21"
  },
  "lately": [
    "Three Drives On A Vinyl",
    "Paul Oakenfold",
    "YORK",
    "Grace",
    "BT",
    "Paul van Dyk"
  ]
};

const LEARN = {
  "term": "Ellipse degree and the minor-axis rule",
  "body": "An ellipse's degree is the angle at which a circle is seen: 0° is edge-on (a straight line), 90° is a true circle, and the ratio of minor to major axis equals the sine of that angle. In any view, the minor axis of a wheel, knob or bore lies along its axis of rotation; drawing it any other way is the most common sketching error and makes wheels look as if they wobble. Horizontal circles open up the further they sit from eye level, so the base of a cup shows a rounder ellipse than its rim. The true centre of a circle in perspective lies behind the ellipse's geometric centre, towards the far edge, which matters when placing hubs, axles and spokes. Ellipse guides in 5° steps are useful, but the idea that you can draw everything from the template is overstated: in strong perspective the ellipse tilts and its centre shifts, so the guide only works once the axis is set by construction.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "0°",
        "note": "Edge-on: the circle reads as a line"
      },
      {
        "label": "30°",
        "note": "Minor axis is half the major (sin 30°)"
      },
      {
        "label": "90°",
        "note": "Face-on: a true circle"
      },
      {
        "label": "Minor axis",
        "note": "Always runs along the axis of rotation",
        "hl": true
      }
    ],
    "caption": "How a circle turns into an ellipse as the view rotates"
  },
  "past": [
    "Trimmed vs untrimmed NURBS patches",
    "K-factor: where a sheet-metal bend neither stretches nor shrinks",
    "Weld lines: where melt fronts meet",
    "The Kamm tail: cutting the teardrop short",
    "Root-2 rectangles and ISO 216 sizes"
  ]
};

const DESIGN = {
  "name": "Wassily Chair (Model B3)",
  "designer": "Marcel Breuer",
  "year": "1925",
  "why": "Breuer built a club chair out of bent, chrome-plated tubular steel and tensioned strips of fabric or leather, so the bulk of a traditional armchair became a drawing of lines and planes. It showed how a new industrial material could make furniture lighter, cheaper to make and more honest about its structure.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Marcel_Breuer_-_Wassily_Chair.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Marcel_Breuer_-_Wassily_Chair.jpg"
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

