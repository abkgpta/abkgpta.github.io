// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "5 Dec 2026, 6:59 AM IST";

const QUOTE = {
  "text": "Indifference towards people and the reality in which they live is actually the one and only cardinal sin in design.",
  "author": "Dieter Rams"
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
    "topic": "Indian business",
    "stories": [
      {
        "title": "RBI hikes repo rate by 50 bps, maintains 'calibrated tightening' stance",
        "source": "Business Today",
        "url": "https://www.businesstoday.in/latest/economy/story/rbi-hikes-repo-rate-by-50-bps-maintains-calibrated-tightening-stance-571176-2026-12-04",
        "img": "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202612/6b1242f36626a-sanjay-malhotra-043457918-16x9.jpg",
        "why": "Repo goes from 5.5% to 6%, a second hike after October; FY27 inflation forecast raised to 5.3%."
      },
      {
        "title": "Stock Market Today: Sensex, Nifty Settle With Gains Amid Repo Rate Hike",
        "source": "ETV Bharat",
        "url": "https://www.etvbharat.com/en/business/stock-market-on-december-4-2026-bse-sensex-nifty-rbi-repo-rate-fii-buying-enn26120401032",
        "img": "https://imgs.etvbharat.com/etvbharat/prod-images/04-12-2026/1200-675-28262338-thumbnail-16x9-stockmarketnews-aspera.jpg",
        "why": "Sensex rose 430 points to 83,797, ending a three-day fall, even as Brent held above $92."
      },
      {
        "title": "InCred Holdings' IPO To Open On December 9, KKR To Offload 4 Cr Shares",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/incred-holdings-ipo-to-open-on-december-9-kkr-to-offload-4-cr-shares/",
        "img": "https://asset.inc42.com/2025/11/InCred-FT.png",
        "why": "Fresh issue cut to ₹750 Cr from ₹1,250 Cr in the draft; listing expected on 16 December."
      }
    ]
  },
  {
    "topic": "Motorcycles",
    "stories": [
      {
        "title": "Suzuki e-Access Price Cut From Rs 1.88 Lakh To Rs 1.75 Lakh – Down Rs 13k",
        "source": "RushLane",
        "url": "https://www.rushlane.com/suzuki-e-access-price-cut-from-rs-1-88-lakh-to-rs-1-75-lakh-down-rs-13k-12562799.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-suzuki-e-access-price-cut.jpg",
        "why": "It sold just 534 units in October against the TVS iQube's 50,570, and is still pricier than rivals."
      },
      {
        "title": "New Bajaj Dominar 400 Launched At Rs 2.14 Lakh – TFT, Google Maps",
        "source": "RushLane",
        "url": "https://www.rushlane.com/new-bajaj-dominar-400-launched-at-rs-2-14-lakh-tft-google-maps-12562653.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-bajaj-dominar-400-tft-display-launch-price-4.jpg",
        "why": "A 5-inch TFT with Google Maps mirroring and USB-C; engine, gearbox and chassis hardware are unchanged."
      },
      {
        "title": "PICTURES: 850cc MotoGP front wing designs revealed at 2026 Valencia test",
        "source": "Crash.net",
        "url": "https://www.crash.net/motogp/news/1111811/1/pictures-850cc-motogp-front-wing-designs-revealed-2026-valencia-test",
        "img": "https://www.crash.net/sites/default/files/2026-12/gng_1369203_hires_1600x900.jpg",
        "why": "First public look at the 850cc bikes; KTM hid its fairing in zebra stripes, and 2027 aero is homologated in March."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Honda Alpha launched at Rs 18.99 lakh",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/honda-alpha-launched-at-rs-19-lakh-441472",
        "img": "https://asset.autocarindia.com/static/news/images/20261202_074854_2300c71f.jpg",
        "why": "Honda's first India-built EV: 51.3 kWh LFP pack, 502 km ARAI range, from Rs 10.89 lakh with battery rental."
      },
      {
        "title": "Honda hands over car development to India for domestic market",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/honda-hands-over-car-development-to-india-for-domestic-market-441479",
        "img": "https://asset.autocarindia.com/static/news/images/20261202_104042_8a81cf3f.jpeg",
        "why": "Project Ignite aims to cut development from about 49 months to 30, starting with a sub-four-metre SUV."
      },
      {
        "title": "Honda ZR-V Price Hiked By Rs 2 Lakh – First Two Batches Sold Out",
        "source": "RushLane",
        "url": "https://www.rushlane.com/honda-zr-v-price-hiked-by-rs-2-lakh-first-two-batches-sold-out-12562538.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/07/honda-zr-v-review.jpg",
        "why": "The imported hybrid SUV now costs Rs 50 lakh after both India-bound batches sold out."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "TSMC adds $100B to Arizona factory because everyone is thirsty for chips",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/04/tsmc-adds-100b-to-arizona-factory-because-everyone-is-thirsty-for-chips/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/TSMC-Wei-Getty.jpg",
        "why": "Its Arizona commitment has grown from $12B in 2020 to $265B, announced at a fifth fab's groundbreaking."
      },
      {
        "title": "Jeff Dean's new startup Discovery Loop raises whopping $1.2B seed",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/Jeff-Dean.jpg",
        "why": "Led by Radical and Khosla; a 43-person team that built its own version control, file system and scheduler."
      },
      {
        "title": "Atom Computing Expands Boulder Facilities with $200 Million Investment",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/03/atom-computing-boulder-expansion-200-million-investment/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-01_16-27-1.png",
        "why": "73,000 sq ft for research, microfabrication and manufacturing of neutral-atom quantum hardware, adding 200+ jobs."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Indian startup funding rebounds 26% to $857 Mn in November",
        "source": "Entrackr",
        "url": "https://entrackr.com/report/indian-startup-funding-rebounds-26-to-857-mn-in-november-12855566",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/01/feature-image-2026-12-01-09-34-45.png",
        "why": "73 deals, fewer than October's 108; GIVA's $100M led, and Bengaluru took $477M of the total."
      },
      {
        "title": "FabHotels Parent Travelstack's IPO To Open On December 4, Price Band Set At ₹166–175",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/fabhotels-parent-travelstacks-ipo-to-open-on-december-4-price-band-set-at-₹166-175/",
        "img": "https://asset.inc42.com/2025/12/Travel-Plus-social.jpg",
        "why": "₹662.7 Cr issue, mostly an offer for sale; FY26 revenue rose 35% to ₹968 Cr. Subscription closes 8 December."
      },
      {
        "title": "OpenAI's annualized revenue reportedly hovers at $50B",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/04/openais-annualized-revenue-reportedly-hovers-at-50b/",
        "img": "https://techcrunch.com/wp-content/uploads/2025/04/GettyImages-2197366846.jpg",
        "why": "Per the WSJ, roughly flat from two months earlier, suggesting the quarter fell short of projections."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Sat 5 Dec",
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
  },
  {
    "day": "Wed 9 Dec",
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
  "note": "Off-season. At the first 850cc test in Valencia, Fabio Quartararo topped the times on his Honda debut, ahead of Fermin Aldeguer and Pedro Acosta.",
  "source": {
    "name": "motogp.com and Crash.net: 2027 calendar",
    "url": "https://www.crash.net/motogp/news/1105265/1/motogp-reveals-2027-calendar-confirms-adelaide-and-argentina-dates"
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
    "title": "Blue Monday",
    "artist": "New Order",
    "id": "6hHc7Pks7wtBIW8Z6A0iFq",
    "why": "The 1983 Manchester track that fused synth-pop with club music, a natural next step from this week's Bronski Beat and Daft Punk plays."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/22x2MMJpxobbJRbLDY42ar",
    "date": "2026-11-30"
  },
  "lately": [
    "Bronski Beat",
    "Daft Punk",
    "a-ha",
    "M83",
    "Phil Collins",
    "Duran Duran"
  ]
};

const LEARN = {
  "term": "Living hinges: designing plastic to fold",
  "body": "A living hinge is a thin web of the same moulded plastic that joins two rigid parts, and it only survives repeated flexing in a few semi-crystalline polymers, chiefly polypropylene (and to a lesser degree polyethylene); in ABS, PC or nylon the same geometry cracks within a few cycles. The web is typically about 0.2 to 0.5 mm thick, with generous radii where it meets the thicker walls, so strain is spread along the hinge instead of concentrating at a sharp corner. Gate position matters as much as geometry: melt must flow across the hinge in one direction, not along it, so the polymer chains line up perpendicular to the fold line, and a weld line in the hinge will fail early. Flexing the hinge a few times straight out of the mould, while it is still warm, further orients the chains and greatly improves its life. The popular claim that a living hinge lasts 'forever' is overstated: well-designed PP hinges reach very high cycle counts, but thickness errors, poor gating, UV exposure or cold temperatures shorten that dramatically.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "PP",
        "note": "Semi-crystalline; ABS or PC will crack"
      },
      {
        "label": "Thin web",
        "note": "About 0.2–0.5 mm, with radiused shoulders"
      },
      {
        "label": "Flow across",
        "note": "Gate so melt crosses the fold line",
        "hl": true
      },
      {
        "label": "Flex warm",
        "note": "Bend right after moulding to orient chains"
      }
    ],
    "caption": "Geometry, material and flow decide hinge life."
  },
  "source": {
    "name": "Wikipedia: Living hinge",
    "url": "https://en.wikipedia.org/wiki/Living_hinge"
  },
  "past": [
    "Rolling-ball fillets vs curvature-continuous blends",
    "MAYA: Most Advanced Yet Acceptable",
    "Power vs precision grip (Napier)",
    "Developable surfaces and single curvature",
    "Dash-to-axle ratio and stance"
  ]
};

const DESIGN = {
  "name": "Braun Sixtant SM 31 shaver",
  "designer": "Hans Gugelot and Gerd Alfred Müller",
  "year": "1962",
  "why": "It paired a matte black, textured body with a bright, finely perforated metal shaving foil, so the colour and finish alone tell you which end does the work and where to hold it. The plain, slightly tapered block fits the hand without fuss, and it set the visual language for Braun shavers for decades.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Braun_Sixtant.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Braun_Sixtant.jpg"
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
      "model": "Mahindra XEV 9e (new variant)",
      "when": "8 Dec 2026",
      "price": "TBA"
    },
    {
      "model": "Volkswagen Virtus facelift",
      "when": "11 Dec 2026",
      "price": "Above ₹10.71–19.20 lakh (est.)"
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
    }
  ],
  "source": {
    "name": "Autocar India: upcoming car launches in December 2026",
    "url": "https://www.autocarindia.com/car-news/upcoming-car-launches-and-debuts-in-december-2026-441438"
  }
};

