// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "30 Dec 2026, 7:09 AM IST";

const QUOTE = {
  "text": "The most dangerous phrase in the language is, “We’ve always done it this way.”",
  "author": "Grace Hopper"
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
        "title": "Harley-Davidson bids $27.5m for LiveWire assets while Dust Moto hangs in the balance",
        "source": "Visordown",
        "url": "https://www.visordown.com/news/harley-davidson-bids-275m-livewire-assets-while-dust-moto-hangs-balance",
        "img": "https://www.visordown.com/sites/default/files/2026-05/livewire-dust_pulse_masonry21.jpeg",
        "why": "Harley is the stalking-horse bidder after LiveWire's Chapter 11 filing; rival offers are due 25 January 2027."
      },
      {
        "title": "2027 KTM 160 Duke Launch Price Rs 1.93 L – 20 PS, Quickshifter, 10 Yr Warranty",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/2027-ktm-160-duke-launch-price-rs-1-93-l-20-ps-quickshifter-12564101.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/2027-ktm-duke-160-launch-price-7.jpg",
        "why": "Power rises to 20 PS and the tank grows from 10.1 to 13.5 litres for about ₹1,300 more."
      },
      {
        "title": "125cc Motorcycle Sales Nov 2026 – Shine, Pulsar, Raider, Splendor, Glamour, Xtreme",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/125cc-motorcycle-sales-nov-2026-shine-pulsar-raider-12564130.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/10/new-tvs-raider-125-updated-reach-showrooms.jpg",
        "why": "The segment fell 19.45% YoY to 2,55,360 units, while Honda Shine and SP 125 took 56.78% share."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Mahindra Beacon Gets Soft-Close Doors, Frameless Windows – New Teaser Confirms",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/mahindra-beacon-gets-soft-close-doors-frameless-windows-12564075.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-mahindra-beacon-teaser-frameless-window-soft-close-doors-2.jpg",
        "why": "The electric SUV, expected to be over 4.7m long with three rows, launches on 11 January 2027."
      },
      {
        "title": "Hyundai Boulder Production Version Rendered – 4.9m SUV",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/hyundai-boulder-production-version-rendered-4-9m-suv-12564027.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/hyundai-boulder-suv-rendered-before-launch.jpg",
        "why": "Hyundai has confirmed an off-road-focused SUV for India by 2030; a Boulder link is not yet confirmed."
      },
      {
        "title": "Toyota Sales Breakup Nov 2026 – Hyryder Leads, Innova Crysta Overtakes Hycross",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/toyota-sales-breakup-nov-2026-hyryder-leads-innova-crysta-12564029.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/toyota-innova-hycross-facelift-launch-price-2.jpg",
        "why": "Toyota's domestic sales fell 15.96% YoY to 25,283 units; Innova Crysta rose 61.15% to 4,256."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Chiratae-Backed Minus Zero Winds Down After Five Years",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/chiratae-backed-minus-zero-winds-down-after-five-years/",
        "img": "https://asset.inc42.com/2026/12/Minus-Zero-profile-social.png",
        "why": "The autonomous-driving startup raised a $1.7 Mn seed round in 2022 and worked with $3 Mn and 20 people."
      },
      {
        "title": "What India Actually Shipped in 2026: 13 Semiconductor Milestones",
        "source": "Analytics India Magazine",
        "url": "https://analyticsindiamag.com/deep-tech/what-india-actually-shipped-in-2026-13-semiconductor-milestones",
        "img": "https://gspoceeuwjazjpplxtxe.supabase.co/storage/v1/object/public/imported-images/1798103533996-bvh8y4.jpg",
        "why": "Axiro shipped over 40 million RF chips this year, per MeitY; CG Semi's G1 plant can make 300 million units a year."
      },
      {
        "title": "Perfios Aims Big AI Win With Small Models",
        "source": "Inc42",
        "url": "https://inc42.com/features/perfios-aims-big-ai-win-with-small-models/",
        "img": "https://asset.inc42.com/2026/12/Perfios-AI-Strategy-social.jpg",
        "why": "Perfios, about 90% BFSI, targets a 30% business uplift from small, task-specific AI models."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "PhysicsWallah To Acquire Majority Stake In SmartSchool",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/physicswallah-to-acquire-majority-stake-in-smartschool/",
        "img": "https://asset.inc42.com/2026/11/PhysicsWallah-IPO-social-2-1.jpg",
        "why": "PW will buy up to 65.85% in tranches to FY32, starting with 25.85% for up to ₹43.72 Cr."
      },
      {
        "title": "Year Of Hiring Reset, UNMANND Nets $5 Mn & More",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/year-of-hiring-reset-unmannd-nets-5-mn-more/",
        "img": "https://asset.inc42.com/2026/12/Social-Daily-Brief-78.png",
        "why": "Counter-drone startup UNMANND raised about ₹46.5 Cr in an Accel-led seed round for its FURY interceptor."
      },
      {
        "title": "How Newtral Is Using AI To End Manufacturers' Compliance Woes",
        "source": "Inc42",
        "url": "https://inc42.com/startups/how-newtral-is-using-ai-to-end-manufacturers-compliance-woes/",
        "img": "https://asset.inc42.com/2026/12/Newtral_socl0.jpg",
        "why": "The seed-funded startup sells AI compliance tools to manufacturers on $20K–$50K enterprise contracts."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Jio Allianz Gets IRDAI Nod To Enter India's General Insurance Market",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/jio-allianz-gets-irdai-nod-to-enter-indias-general-insurance-market/",
        "why": "The JV's registration takes India to 30 general insurers; partners put in ₹640.1 Cr in September."
      },
      {
        "title": "Ola Electric Surges Over 8% On F&O Entry, Meesho Also Makes The Cut",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/ola-electric-surges-over-8-on-fo-entry-meesho-also-makes-the-cut/",
        "img": "https://asset.inc42.com/2026/08/Ola-electric-ftr-1.jpg",
        "why": "Both stocks enter NSE derivatives from 27 January 2027; Ola's Q2 FY27 revenue fell 39% to ₹421 Cr."
      },
      {
        "title": "Nifty, Sensex 2026: 10-yr winning streak set to end after wild ride",
        "source": "Siasat Daily",
        "url": "https://www.siasat.com/nifty-sensex-2026-10-yr-winning-streak-set-to-end-after-wild-ride-3607694/",
        "img": "https://cdn.siasat.com/wp-content/uploads/2026/12/Nifty_50_slips_below_peak_fb50183b-1.jpg",
        "why": "The Nifty 50 was about 3.2% below its 2025 close on 24 December, the Sensex about 3.6% lower."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Wed 30 Dec",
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
    "title": "Jasmine - Demo",
    "artist": "Jai Paul",
    "id": "1BYc1M6fuvRA9s9wSugS2h",
    "why": "A hazy, falsetto-led 2012 single that blurs R&B and electronics, a natural next step from the Frank Ocean and berlioz in your recent plays."
  },
  "playlist": {
    "name": "Weekly Trance Discovery",
    "url": "https://open.spotify.com/playlist/1ao4dnvF8DaQUsEwgADo3e",
    "date": "2026-12-28"
  },
  "lately": [
    "Frank Ocean",
    "Radiohead",
    "berlioz",
    "Aphex Twin",
    "Thom Yorke",
    "Sade"
  ]
};

const LEARN = {
  "term": "Weber's law: designing above the just-noticeable difference",
  "body": "Weber's law says the smallest change a person can detect, the just-noticeable difference (JND), is roughly a constant fraction of the starting magnitude: ΔI / I = k. For a designer this means steps should be judged as ratios, not fixed amounts: a 1 mm change reads clearly on a 2 mm radius but disappears on a 20 mm one, so a radius or gap hierarchy needs each level to differ by a clear multiple. The same logic applies to gloss, line weight, button travel and colour, where CMF tolerances such as ΔE are set so variation stays below the JND while intentional contrasts sit well above it. The trap is the middle zone: two radii, two greys or two gloss levels that are almost but not quite the same read as a mistake, not a choice. The law is often overstated as exact; k differs by sense and by person, and it breaks down at very small and very large magnitudes, so it is a guide for spacing decisions, not a formula for perception.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "ΔI / I = k",
        "note": "Detectable change scales with the base value"
      },
      {
        "label": "Below JND",
        "note": "Hide tolerance and process variation here"
      },
      {
        "label": "Dead zone",
        "note": "Almost-equal steps read as errors"
      },
      {
        "label": "Above JND",
        "note": "Make intended contrasts a clear ratio",
        "hl": true
      }
    ],
    "caption": "Space design steps by ratio, never by near-misses"
  },
  "past": [
    "Reveals and shadow gaps: featuring the joint",
    "Figure–ground: designing the negative space",
    "Ellipse degree and the minor-axis rule",
    "Trimmed vs untrimmed NURBS patches",
    "K-factor: where a sheet-metal bend neither stretches nor shrinks"
  ]
};

const DESIGN = {
  "name": "Audi TT (first generation, 8N)",
  "designer": "Freeman Thomas and Peter Schreyer (Audi)",
  "year": "1998",
  "why": "The TT is built from a few strict geometric moves: near-symmetrical front and rear arches, a domed roof and a flat beltline, so the car reads like a Bauhaus object rather than a styled sports coupé. It went from the 1995 concept to production with remarkably little dilution, and its exposed fuel filler, aluminium detailing and circular vents became a reference for disciplined, reductive automotive form.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Audi_TT_8N,_1._Genertion,_front_rechts_(2007-05-06_Sp).JPG?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Audi_TT_8N,_1._Genertion,_front_rechts_(2007-05-06_Sp).JPG"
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

