// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "25 Dec 2026, 6:53 AM IST";

const QUOTE = {
  "text": "It is possible to fly without motors, but not without knowledge and skill.",
  "author": "Wilbur Wright"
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
        "title": "TVS Apache RTE Race Bike Sets Two New Performance Records – Details",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/tvs-apache-rte-race-bike-sets-two-new-performance-records-details-12563909.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/tvs-racing-sets-two-new-performance-records-with-apache-rte-race-bike-cover.jpg",
        "why": "TVS's electric race bike ran a 9.962s quarter mile and hit 288 km/h at Hosur's TAAL track."
      },
      {
        "title": "All MotoGP teams agree on introducing a transfer window",
        "source": "Autosport",
        "url": "https://www.autosport.com/motogp/news/all-motogp-teams-agree-on-introducing-a-transfer-window-carlos-ezpeleta/10884768/",
        "img": "https://cdn-1.motorsport.com/images/amp/6AlvlZwY/s6/carlos-ezpeleta-ceo-de-dorna-s-2.jpg",
        "why": "After a 2027 rider market that ran until 23 Dec, a football-style signing window could come next cycle."
      },
      {
        "title": "Bajaj Freedom CNG Price Hiked Up To Rs 2K – Base, Mid Variants Axed",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/bajaj-freedom-cng-price-hiked-up-to-rs-2k-base-mid-variants-axed-12563884.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2024/12/bajaj-freedom-cng-price-cut-december-2024-cover.jpg",
        "why": "Only the top Disc LED variant remains, now Rs 1,19,776, up Rs 9,776 since the 2024 launch."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Tata Motors weighs Maruti-like mass-premium retail split",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/tata-motors-weighs-maruti-like-mass-premium-retail-split-441671",
        "img": "https://asset.autocarindia.com/static/news/images/20261224_120745_bb3ae1be.jpg",
        "why": "Sierra, Harrier and Safari could move to premium outlets ahead of Avinya, like Maruti's Arena and Nexa."
      },
      {
        "title": "Nissan, Toyota in talks for engine development and supply tie-up",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/nissan-toyota-in-talks-for-engine-development-and-supply-tie-up-441670",
        "img": "https://asset.autocarindia.com/static/news/images/20261224_080559_39088b63.jpeg",
        "why": "Per Reuters, Toyota may supply hybrid powertrains to Nissan to cut costs against Chinese carmakers."
      },
      {
        "title": "Skoda Peaq spied in India for the first time",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/skoda-peaq-spied-in-india-for-the-first-time-441669",
        "img": "https://asset.autocarindia.com/static/news/images/20261224_071331_6a55b589.jpg",
        "why": "Skoda's flagship electric SUV, up to 647 km range, is expected as a Q2 2027 import at Rs 60–70 lakh."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "AI tech companies now seek up to 7-year long-term memory supply agreements, report says",
        "source": "Tom's Hardware",
        "url": "https://tomshardware.com/tech-industry/semiconductors/ai-tech-companies-now-seek-up-to-7-year-long-term-memory-supply-agreements-report-says-customers-from-mobile-automotive-industries-also-locking-down-multi-year-contracts-to-secure-memory-chips",
        "img": "https://cdn.mos.cms.futurecdn.net/7kzT6AooiLQM6sBGz8YDKg-2000-80.jpg",
        "why": "SK hynix has deals covering over half its 2027–28 output; carmakers and phone makers are locking in too."
      },
      {
        "title": "Sarvam AI posts Rs 45 Cr revenue in FY26, losses widen to Rs 366 Cr",
        "source": "Entrackr",
        "url": "https://entrackr.com/fintrackr/sarvam-ai-posts-rs-45-cr-revenue-in-fy26-losses-widen-to-rs-366-cr-12942753",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/24/sarvam-2026-12-24-10-39-36.png",
        "why": "GPU and infrastructure costs hit Rs 340 Cr at India's sovereign-LLM startup; it got a Rs 104 Cr IndiaAI grant."
      },
      {
        "title": "New Super Humanoid packs a massive 1,300-pound lifting capacity",
        "source": "Interesting Engineering",
        "url": "https://interestingengineering.com/ai-robotics/knr-systems-super-humanoid-industrial-robot",
        "img": "https://cms.interestingengineering.com/wp-content/uploads/2026/12/SUPER-HUMANOID-ROBOT.jpg",
        "why": "KNR Systems' 9.5 ft humanoid targets shipbuilding, steel and nuclear decommissioning, piloted before going autonomous."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Bounce raises $27 Mn led by Sofina, Eicher Motors joins the round",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/bounce-raises-27-mn-led-by-sofina-eicher-motors-joins-the-round-12940405",
        "why": "Eicher adds a manufacturing and supply-chain tie-up as Bounce plans to grow its rental fleet from 15,000 to 1 lakh."
      },
      {
        "title": "Ice cream brand Hocco raises Rs 460 Cr from Sofina",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/ice-cream-brand-hocco-raises-rs-460-cr-from-sofina-12938683",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2025/09/29/hocco-2025-09-29-10-10-18.png",
        "why": "Rs 290 Cr is primary capital for manufacturing and cold chain, aiming for pan-India presence by 2028."
      },
      {
        "title": "Unacademy's Roman Saini, Sumit Jain launch AI fund Longshot Capital",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/unacademys-roman-saini-sumit-jain-launch-ai-fund-longshot-capital-gaurav-munjal-joins-as-advisor-12943051",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/24/01-2026-12-24-11-34-42.png",
        "why": "A new AI and deeptech fund targeting a Rs 700 Cr corpus, with a first close planned for January 2027."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Groww crosses 5 Cr demat accounts, commands over 20% market share",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/groww-crosses-5-cr-demat-accounts-commands-over-20-market-share-12940263",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2025/11/21/groww-2025-11-21-14-36-06.png",
        "why": "First Indian platform past 5 crore demat accounts, 20.48% of India's 24.6 crore total."
      },
      {
        "title": "Scripbox files confidential IPO papers with SEBI",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/scripbox-files-confidential-ipo-papers-with-sebi-12942808",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/11/05/scripbox-2026-11-05-11-28-35.png",
        "why": "The wealthtech turned profitable in FY25 with Rs 12.7 Cr net profit on Rs 107.2 Cr revenue."
      },
      {
        "title": "INDmoney's operating revenue grows 63% to Rs 269 Cr in FY26",
        "source": "Entrackr",
        "url": "https://entrackr.com/fintrackr/indmoneys-operating-revenue-grows-63-to-rs-269-cr-in-fy26-12944101",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/24/indmoney-2026-12-24-15-20-48.png",
        "why": "EBITDA loss narrowed 86% to Rs 23.6 Cr; about 70% of revenue now comes from recurring investor activity."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Fri 25 Dec",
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
    "day": "Sat 26 Dec",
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
    "day": "Sun 27 Dec",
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
  "note": "Off-season. Qatar GP at Lusail follows on 12–14 Mar 2027. Ducati has named Raul Fernandez to replace the retiring Marc Marquez, and Trackhouse signed Moto2 champion Manu Gonzalez to complete the 2027 grid.",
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
    "title": "Out Of The Blue",
    "artist": "System F",
    "id": "7fIfO8fZ55Eq5qtd5vCd6z",
    "why": "Ferry Corsten's 1999 trance anthem as System F, around 140 BPM, a close cousin of the Three Drives and Paul van Dyk tracks in your recent plays."
  },
  "playlist": {
    "name": "Weekly Discovery Electronic",
    "url": "https://open.spotify.com/playlist/4DVYzXLFInlMsW5hNv0Rpg",
    "date": "2026-12-21"
  },
  "lately": [
    "Three Drives On A Vinyl",
    "Paul van Dyk",
    "Paul Oakenfold",
    "Olive",
    "YORK",
    "Reflekt"
  ]
};

const LEARN = {
  "term": "K-factor: where a sheet-metal bend neither stretches nor shrinks",
  "body": "When sheet metal is bent, the outer fibres stretch and the inner fibres compress; somewhere between them lies the neutral axis, which keeps its original length. The K-factor is that axis's position as a fraction of thickness, measured from the inside face, and it sets the flat-pattern length through the bend allowance: BA = (π/180) × angle × (R + K·t). The common shortcut that K is 0.5, with the neutral axis at mid-thickness, only holds for generous bend radii; in tight bends the material yields more on the outside and the axis shifts inward, so K typically falls towards 0.3–0.45. K also depends on material, temper, grain direction and tooling such as air bending versus bottoming, which is why fabricators calibrate it from test bends rather than trusting a CAD default. For an industrial designer it explains why flat blanks drawn by eye come out short or long, and why inside radius should be specified in relation to sheet thickness, not as an arbitrary sharp corner.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Outside",
        "note": "Outer fibres stretch in tension"
      },
      {
        "label": "Neutral",
        "note": "Axis at K·t keeps its original length",
        "hl": true
      },
      {
        "label": "Inside",
        "note": "Inner fibres compress"
      },
      {
        "label": "Unfold",
        "note": "BA = angle·(R + K·t) sets the flat blank"
      }
    ],
    "caption": "Where the neutral axis sits sets the flat pattern"
  },
  "source": {
    "name": "Wikipedia: Bending (metalworking)",
    "url": "https://en.wikipedia.org/wiki/Bending_(metalworking)"
  },
  "past": [
    "Weld lines: where melt fronts meet",
    "The Kamm tail: cutting the teardrop short",
    "Root-2 rectangles and ISO 216 sizes",
    "Metamerism: when matched colours stop matching",
    "Tumblehome: the inward lean of the greenhouse"
  ]
};

const DESIGN = {
  "name": "KitchenAid Model K stand mixer",
  "designer": "Egmont Arens",
  "year": "1937",
  "why": "Arens wrapped the motor, gearbox and tilt-head in one continuous streamlined casting, giving a low-cost mixer the silhouette that KitchenAid still sells, and later trademarked, today. It shows how a strong, stable overall form can outlive decades of colour, motor and attachment changes underneath.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/KitchenAid_Model_K.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:KitchenAid_Model_K.jpg"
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

