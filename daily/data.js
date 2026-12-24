// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "24 Dec 2026, 7:03 AM IST";

const QUOTE = {
  "text": "Don't undertake a project unless it is manifestly important and nearly impossible.",
  "author": "Edwin Land"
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
        "title": "TVS Norton Manx R First Edition Launch Price GBP 50K (Rs 59 Lakh)",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/tvs-norton-manx-r-first-edition-launch-price-gbp-50k-rs-59-lakh-12563835.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/tvs-norton-manx-r-first-edition-4.jpg",
        "why": "Norton's new 1,200cc 72° V4 makes 206 bhp; the 201 kg First Edition costs £50,000 in the UK."
      },
      {
        "title": "New Bajaj Pulsar NS125 Launch Price Rs 1 Lakh – TFT, Google Maps, Ride Modes",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/new-bajaj-pulsar-ns125-launch-price-rs-1-lakh-tft-google-maps-ride-modes-12563856.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/New-Bajaj-Pulsar-NS125-launch-price-1.jpg",
        "why": "Three variants from Rs 1.00–1.11 lakh; the top one gets a 5-inch TFT with Google Maps mirroring."
      },
      {
        "title": "KTM Sales Breakup Nov 2026 – 125, 160, 200, 250, 350, 390",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/ktm-sales-breakup-nov-2026-125-160-200-250-350-390-12563878.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/ktm-160-duke-updated-reach-showrooms-6.jpg",
        "why": "KTM sold 9,761 units, down 11.26% YoY; the 160/200 range led with 4,529 units."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Maruti Fronx CNG Facelift Spied With New Alloy Wheel Design Before Launch",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/maruti-fronx-cng-facelift-spied-with-new-alloy-wheel-design-before-launch-12563833.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/maruti-fronx-cng-facelift-spied-testing-before-lauch-4.jpg",
        "why": "Expected in 2027 with the Baleno's 3-cylinder Z12E engine, and possibly a segment-first series hybrid."
      },
      {
        "title": "Hyundai Fortuner Rival Interior, Exterior Spied Before Launch",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/hyundai-fortuner-rival-interior-exterior-spied-before-launch-12563739.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/hyundai-ni1i-fortuner-rival-spied-testing-exterior-interior-cover.jpg",
        "why": "Codenamed Ni1i, it may use the Sorento's N3 platform, with production expected at Talegaon near Pune in 2027."
      },
      {
        "title": "India Made VW Virtus For Africa Scores 2 Star Safety – Global NCAP",
        "source": "Rushlane",
        "url": "https://www.rushlane.com/india-made-vw-virtus-for-africa-scores-2-star-safety-global-ncap-12563741.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/vw-virtus-polo-sedan-2-airbag-gncap-crash-test-7.jpg",
        "why": "The two-airbag African spec scored 2 stars for adults; the six-airbag India-spec Virtus holds 5 stars."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "US House sends AI chip export curbs to Trump after a 331-0 vote",
        "source": "The Next Web",
        "url": "https://thenextweb.com/news/house-passes-ai-chip-export-controls-331-0-trump",
        "img": "https://media.thenextweb.com/2026/12/us-capitol-washington-dc-west-front-plaza.jpg",
        "why": "It writes curbs on Nvidia's top chips into law and raises the maximum fine per violation to $1.2 million."
      },
      {
        "title": "China's Hygon turns to diamond to cool its 3,000W answer to Nvidia's B300",
        "source": "TechRadar",
        "url": "https://techradar.com/pro/chinas-hygon-turns-to-diamond-to-cool-its-3-000w-answer-to-nvidias-b300-but-its-own-numbers-show-how-wide-the-gap-still-is",
        "img": "https://cdn.mos.cms.futurecdn.net/vF48qY67eRwpbseexRPm59-1920-80.png",
        "why": "The DCU-4G has 288GB HBM3E but, by Hygon's own figures, 42–64% of the B300's AI compute."
      },
      {
        "title": "10 big developments in India's deep-tech and defence sectors",
        "source": "YourStory",
        "url": "https://yourstory.com/2026/12/10-big-developments-in-indias-deep-tech-and-defence-sectors",
        "img": "https://images.yourstory.com/cs/2/07f6d7f0ed8e11ed819979969b4b51e2/LADAKH26-1797770438838.jpg",
        "why": "Includes Semicon 2.0's chip design pillar: seed funding of up to Rs 15 crore for startups and MSMEs."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "BlueGreen Ventures Makes Maiden Investment In IPO-Bound Battery Smart",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/bluegreen-ventures-makes-first-fund-investment-in-battery-smart/",
        "why": "The first cheque from BlueGreen's debut fund goes to the EV battery-swapping network ahead of its IPO."
      },
      {
        "title": "Metafin Nets ₹150 Cr From Lightrock To Expand Rural Solar Financing",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/metafin-nets-%e2%82%b9150-cr-from-lightrock-to-expand-rural-solar-financing/",
        "why": "Lightrock's ₹150 Cr backs Metafin's expansion of solar financing in rural India."
      },
      {
        "title": "Acko Faces ₹8.24 Cr Claim From Coverfox Ahead Of IPO",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/acko-faces-%e2%82%b98-24-cr-claim-from-coverfox-ahead-of-ipo/",
        "why": "A ₹8.24 Cr claim from Coverfox surfaces as the insurtech prepares to list."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Jio Financial Services, Allianz Infuse ₹200 Cr Into Reinsurance JV",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/jio-financial-services-allianz-infuse-%e2%82%b9200-cr-into-reinsurance-jv/",
        "why": "Fresh ₹200 Cr capital for the Jio Financial–Allianz reinsurance joint venture."
      },
      {
        "title": "PRISM Moves To Pare Debt After IPO",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/prism-moves-to-pare-debt-after-ipo/",
        "why": "OYO's parent turns to cutting borrowings, the main use it set for its IPO proceeds."
      },
      {
        "title": "Norwest Sells Amagi Shares Worth ₹77 Cr",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/norwest-sells-amagi-shares-worth-%e2%82%b977-cr/",
        "why": "Another partial exit by Norwest from the listed media-tech SaaS company."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Thu 24 Dec",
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
  "km": "8.0",
  "latest": {
    "date": "22 Dec",
    "km": "3.0",
    "pace": "9:55"
  }
};

const MUSIC = {
  "song": {
    "title": "Sun & Moon (Original Mix)",
    "artist": "Above & Beyond, Richard Bedford",
    "id": "4rfhAoZjGwraqwX1w47uij",
    "why": "Melodic trance at about 134 BPM from London trio Above & Beyond, right in line with the Three Drives and Oakenfold tracks you've been playing."
  },
  "playlist": {
    "name": "Weekly Discovery Electronic",
    "url": "https://open.spotify.com/playlist/4DVYzXLFInlMsW5hNv0Rpg",
    "date": "2026-12-21"
  },
  "lately": [
    "Three Drives On A Vinyl",
    "BICEP",
    "Paul Oakenfold",
    "Olive",
    "YORK",
    "Reflekt"
  ]
};

const LEARN = {
  "term": "Weld lines: where melt fronts meet",
  "body": "In injection moulding, a weld line (knit line) forms wherever two melt fronts meet: behind a core pin or hole, around an insert, or between two gates. The fronts arrive with partly frozen, cooler skins, so the polymer chains interdiffuse only shallowly and the joint is weaker and often visible as a fine V-notch or gloss change. Head-on knit lines are weaker than 'meld lines', where the fronts meet at a shallow angle and keep flowing together; glass-filled grades suffer most because the fibres lie parallel to the joint instead of bridging it. The designer's real levers are gate position, wall thickness and flow leaders, which move the line into a hidden, low-stress zone, while hotter melt and mould and good venting only weaken its appearance. A common overstatement is that process settings can remove weld lines; techniques like rapid heat-cycle moulding can hide them on gloss parts, but metallic and pearlescent finishes still show them because the flakes orient along the joint.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Split",
        "note": "Melt divides around a hole, pin or insert"
      },
      {
        "label": "Cool",
        "note": "Each front grows a cooler, stiffer skin"
      },
      {
        "label": "Meet",
        "note": "Fronts collide: weak, often visible line",
        "hl": true
      },
      {
        "label": "Relocate",
        "note": "Move gates so it lands hidden, low-stress"
      }
    ],
    "caption": "How a weld line forms and where to steer it"
  },
  "past": [
    "The Kamm tail: cutting the teardrop short",
    "Root-2 rectangles and ISO 216 sizes",
    "Metamerism: when matched colours stop matching",
    "Tumblehome: the inward lean of the greenhouse",
    "Zebra analysis: reading continuity in stripes"
  ]
};

const DESIGN = {
  "name": "Dyson DC01 vacuum cleaner",
  "designer": "James Dyson",
  "year": "1993",
  "why": "Cyclonic separation replaced the bag, so suction no longer dropped as the cleaner filled, and the clear bin turned that working principle into the product's visual identity. It is a case study in letting the mechanism shape the form and in iterating relentlessly on prototypes before committing to tooling.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Dyson_DC01._01.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Dyson_DC01._01.jpg"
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
