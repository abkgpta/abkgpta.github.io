// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "20 Dec 2026, 7:03 AM IST";

const QUOTE = {
  "text": "People ignore design that ignores people.",
  "author": "Frank Chimero"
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
        "title": "Royal Enfield Sales Breakup Nov 2026 – Classic Leads, Hunter Overtakes Bullet",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/royal-enfield-sales-breakup-nov-2026-classic-leads-hunter-overtakes-bullet-12563624.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/04/2026-Royal-Enfield-Hunter-350-launch-price-27.jpeg",
        "why": "Domestic sales rose 12.74% to 1,01,926 units; Hunter 350 passed Bullet 350, and 350cc models made up 91% of sales."
      },
      {
        "title": "New Bajaj ADV Close To Production – Spied In Brazil Before Launch",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/new-bajaj-adv-close-to-production-spied-in-brazil-before-launch-12563606.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-bajaj-adv-bike-looks-production-ready-spied-brazil.jpg",
        "why": "Bajaj's adventure bike debuts in Brazil first, likely with tweaked Pulsar and Dominar engines. An India launch isn't confirmed."
      },
      {
        "title": "2027 Yamaha MT-15 Facelift Showcased To Dealers – Launch Soon",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/2027-yamaha-mt-15-facelift-showcased-to-dealers-launch-soon-12563580.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/10/new-yamaha-mt-125-facelift-debuts.jpg",
        "why": "A visual refresh: high-mounted projector headlamp, new tank and shrouds. The 155cc engine is expected to carry over."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "BYD Challenges Defender Design Rights in UK Court",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/byd-challenges-defender-design-rights-in-uk-court-136680",
        "img": "https://img.autocarpro.in/autocarpro/d4f51968-b0e2-4910-bbda-220266e8ddc4_detail_1_pc.webp",
        "why": "BYD wants the Defender's UK design rights invalidated after JLR objected to its Ti7; a Dutch court already blocks EU sales."
      },
      {
        "title": "Ceer Exobot SUV design patented in India",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/ceer-exobot-suv-design-patented-in-india-441630",
        "img": "https://asset.autocarindia.com/static/news/images/20261219_062148_eac444d5.png",
        "why": "Saudi carmaker CEER's 850hp tri-motor electric SUV is patented here, though no India entry has been announced."
      },
      {
        "title": "MINI to Introduce Alexa+ Powered Intelligent Personal Assistant from March 2027",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/mini-to-introduce-alexa-powered-intelligent-personal-assistant-from-march-2027-136686",
        "img": "https://img.autocarpro.in/autocarpro/473754ef-ce1a-471a-b29c-2cfc2178c59b_1920_DI26_000611451.jpg",
        "why": "Generative AI voice comes to MINI Operating System 9 cars, with a public debut at CES 2027."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "InCore Semiconductors raises Series A round from ENRISSION INDIA CAPITAL, Peak XV",
        "source": "Entrackr",
        "url": "https://entrackr.com/snippets/incore-semiconductors-raises-series-a-round-from-enrission-india-capital-peak-xv-12917399",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/17/incore-2026-12-17-11-00-37.png",
        "why": "The Chennai RISC-V startup says its SoC Generator cuts chip design time to as little as four weeks."
      },
      {
        "title": "QphoX Announces €25 Million Series A to Connect and Scale Quantum Computers",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/16/qphox-announces-e25-million-series-a-to-connect-and-scale-quantum-computers/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/QphoX-Delft-Netherlands_team-1-1024x768.jpeg",
        "why": "Its transducer turns microwave photons into optical ones so quantum processors can link over fibre; IBM already uses it."
      },
      {
        "title": "UK PM pledges to make Britain a world leader in AI chip manufacturing",
        "source": "Tech.eu",
        "url": "https://tech.eu/2026/12/17/uk-pm-pledges-to-make-britain-a-world-leader-in-ai-chip-manufacturing/",
        "img": "https://cdn.tech.eu/uploads/2026/12/uk-ai-712.png",
        "why": "A ten-year plan builds on a £1.1bn AI Hardware Plan, after £146.8m in contracts to Fractile, OLIX and Lumai."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "CRED reports Rs 2,846 Cr revenue and Rs 159 Cr operating loss in FY26",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/cred-reports-rs-2846-cr-revenue-and-rs-159-cr-operating-loss-in-fy26-12921209",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/18/cred-2026-12-18-14-06-20.png",
        "why": "Revenue grew 4% while operating losses fell 46%; its lending book passed Rs 23,000 Cr in AUM."
      },
      {
        "title": "Truecaller to acquire AI voice assistant startup TaskGenie, creator of hiRobin",
        "source": "Entrackr",
        "url": "https://entrackr.com/snippets/truecaller-to-acquire-ai-voice-assistant-startup-taskgenie-creator-of-hirobin-12921223",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/18/truecaller-hirobin-2026-12-18-14-00-33.png",
        "why": "hiRobin answers and makes calls on its own in several languages and has passed one million downloads."
      },
      {
        "title": "L Catterton leads Rs 330 Cr Series C round in supply chain startup Prozo",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/l-catterton-leads-rs-330-cr-series-c-round-in-supply-chain-startup-prozo-12920489",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/18/prozo-2026-12-18-10-57-49.png",
        "why": "Prozo runs 70+ fulfilment centres for consumer brands; this round is about $35.8 Mn."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Tech Mahindra Raises Pininfarina Stake to 98.05%, Delisting Next",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/tech-mahindra-raises-pininfarina-stake-to-9805-percent-delisting-next-136682",
        "img": "https://img.autocarpro.in/autocarpro/20471134-cc6b-4fe2-ad2a-03aa5f510fe3_mrgen3.5banner.jpg",
        "why": "The tender offer leaves about 1.95% with others, clearing the way to take the Italian design house off Euronext Milan."
      },
      {
        "title": "Ajax Engineering Enters Global Excavator Attachments Market with Veerya Acquisition",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/ajax-engineering-enters-global-excavator-attachments-market-with-veerya-acquisition-136688",
        "img": "https://img.autocarpro.in/autocarpro/8f172bc2-c50d-4516-8833-bc1e82f553f5_Screenshot-20261219-155242.png",
        "why": "An all-cash buy of an export-led maker: about 95% of Veerya's revenue is exports, with a 34% EBITDA margin in FY26."
      },
      {
        "title": "Battery Smart files DRHP to raise Rs 1,650 Cr through IPO",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/battery-smart-files-drhp-to-raise-rs-1650-cr-through-ipo-12927546",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/19/ipo-2026-11-29-13-51-06-2026-12-19-12-40-49.png",
        "why": "The EV battery-swapping network grew revenue 33% to Rs 315 Cr in FY26; Tiger Global is its largest shareholder."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Sun 20 Dec",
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
    "title": "My Red Hot Car",
    "artist": "Squarepusher",
    "id": "14gKf3BQqT78Bec1E6h2lB",
    "why": "Squarepusher is a Warp Records labelmate of Aphex Twin, and this 2001 Go Plastic cut chops UK garage into the same restless, glitchy electronics you've been playing."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/6nKxveI9nJXBT99OKmtcnX",
    "date": "2026-12-14"
  },
  "lately": [
    "Aphex Twin",
    "Pink Floyd",
    "slowthai",
    "Skepta",
    "AJ Tracey"
  ]
};

const LEARN = {
  "term": "Tumblehome: the inward lean of the greenhouse",
  "body": "Tumblehome is the inward slope of a body side above its widest point, a term borrowed from ship hulls that narrow above the waterline. On a car it is read mainly at the greenhouse: the glass leans in from the beltline toward a roof that is narrower than the shoulders, which makes the body look planted over its wheels. More tumblehome gives that wide-shouldered stance but costs head and shoulder room, so packaging pushes back against the sketch. It also shapes engineering: a drop glass must follow a constant curvature, usually cylindrical or close to it, so it can slide down into a door that is thinner than the glass is curved. The common shorthand that more tumblehome is always sportier is overstated; it only reads well when the shoulder and wheel track support it, otherwise the cabin simply looks pinched.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Shoulder",
        "note": "Widest line, set over the wheels"
      },
      {
        "label": "Beltline",
        "note": "Where painted body meets glass"
      },
      {
        "label": "Lean-in",
        "note": "Glass tilts inward: the tumblehome",
        "hl": true
      },
      {
        "label": "Roof",
        "note": "Narrower top, planted stance"
      }
    ],
    "caption": "Body section read from shoulder up to roof"
  },
  "source": {
    "name": "Wikipedia: Tumblehome",
    "url": "https://en.wikipedia.org/wiki/Tumblehome"
  },
  "past": [
    "Zebra analysis: reading continuity in stripes",
    "Product pareidolia: why fronts read as faces",
    "Gloss units: specifying sheen in CMF",
    "Curvature combs: reading a curve before the surface",
    "Ribs and bosses: stiffness without sink marks"
  ]
};

const DESIGN = {
  "name": "Ericsson Ericofon telephone",
  "designer": "Gösta Thames, Ralph Lysell and Hugo Blomberg (Ericsson)",
  "year": "1954",
  "why": "It folds the dial, earpiece and mouthpiece into one moulded plastic body, putting the dial underneath and the hook switch in the base, so the whole phone is the handset. That single sculpted form turned a two-part desk appliance into one object you pick up, and its colourful plastic shell made the telephone a piece of interior design.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ericofon_1956_1.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Ericofon_1956_1.jpg"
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
      "price": "Price not yet indicated"
    },
    {
      "model": "Harley-Davidson X350T",
      "when": "13 Jan 2027",
      "price": "~₹2 lakh (est.)"
    },
    {
      "model": "Tata Safari EV",
      "when": "Mid-Jan 2027 (expected)",
      "price": "₹22.5–30 lakh (est.)"
    },
    {
      "model": "Hyundai Ioniq P (debut)",
      "when": "16 Jan 2027",
      "price": "₹9.8–13 lakh (est.)"
    },
    {
      "model": "Nissan Patrol (bookings open)",
      "when": "Jan 2027",
      "price": "~₹1.75–1.8 crore (est.)"
    }
  ],
  "source": {
    "name": "Rushlane and Autocar India: upcoming launches",
    "url": "https://www.rushlane.com/new-mahindra-beacon-electric-suv-teased-premium-flagship-over-4-7m-launch-11-jan-2027-12563647.html"
  }
};

