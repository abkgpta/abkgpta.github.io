// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "9 Dec 2026, 6:58 AM IST";

const QUOTE = {
  "text": "Premature optimization is the root of all evil.",
  "author": "Donald Knuth"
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
        "title": "2W Retail Sales Nov 2026 – Hero, Honda, TVS, Bajaj, RE, Suzuki, Yamaha, Ather, Ampere, Ola",
        "source": "RushLane",
        "url": "https://www.rushlane.com/2w-retail-sales-nov-2026-hero-honda-tvs-bajaj-re-suzuki-yamaha-12562942.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/08/Jupiter-Spectral-Dual-Tone-Top-Variant.jpg",
        "why": "A record 33.85 lakh two-wheelers retailed in November, up 28% year on year; EVs hit 6.61% share."
      },
      {
        "title": "2027 Triumph Bonneville T100 India Launch Price Rs 9.69 L – Cheaper By Rs 1.16 L",
        "source": "RushLane",
        "url": "https://www.rushlane.com/2027-triumph-bonneville-t100-india-launch-price-rs-9-69-l-cheaper-by-rs-1-16-l-12563005.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-2027-triumph-bonneville-t100-india-launch.jpg",
        "why": "Price drops despite new IMU-based cornering ABS and traction control; India-assembled from Thai CKD kits."
      },
      {
        "title": "Four Australians on the 2027 WorldSBK entry lists but only two will be at Phillip Island",
        "source": "MCNews",
        "url": "https://www.mcnews.com.au/2027-worldsbk-entry-lists/",
        "img": "https://www.mcnews.com.au/wp-content/uploads/2026/10/2026-WSBK-WorldSBK-Rnd11-Estoril-Sun-Alex-Lowes-2.jpg",
        "why": "112 entries from 13 makers; Michelin replaces Pirelli as control tyre and Ducati fields nine Superbikes."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Mahindra XEV 9e STILUXE Launch Price Rs 22.75 L – Features All 4 Packs",
        "source": "RushLane",
        "url": "https://www.rushlane.com/mahindra-xev-9e-stiluxe-launch-price-rs-22-75-l-baas-13-55-l-12563039.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-mahindra-xev-9e-stiluxe-launch-price-1.jpg",
        "why": "Replaces the XEV 9e range at Rs 22.75–30.45 lakh, with 70 or 79 kWh packs; deliveries from January."
      },
      {
        "title": "Electric Car Sales Nov 2026 – Tata, Mahindra, MG, Kia, VinFast, Maruti, BYD, Hyundai, BMW, Tesla",
        "source": "RushLane",
        "url": "https://www.rushlane.com/electric-car-sales-nov-2026-tata-mahindra-mg-kia-vinfast-maruti-12563071.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/08/mahindra-xev-9s-baas-launch-price.jpg",
        "why": "34,746 EVs registered, up 97% year on year; Tata, Mahindra and MG hold 78% of the market."
      },
      {
        "title": "India Two-Wheeler Sales Rise 28% to Record 33.85 Lakh: FADA",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/india-two-wheeler-sales-rise-28-percent-to-record-3385-lakh-fada-136400",
        "img": "https://img.autocarpro.in/autocarpro/076a29ae-4370-42bb-af4d-3351e28e0f2c_Screenshot-20261207-at-10.03.59AM.png",
        "why": "Rural retail grew 33.8% vs 20.3% urban; Hero and Honda gained share while Bajaj and Royal Enfield slipped."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "EeroQ Announces 2026 Tapeout of Largest Quantum Computing Architecture",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/08/eeroq-announces-2026-tapeout-of-largest-quantum-computing-architecture/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/EeroQ-quantum-forms-and-waves.png",
        "why": "Maple Lake chip controls 16,000+ electrons and will be fabbed at Sandia on standard CMOS processes."
      },
      {
        "title": "Quantum Machines Launches Quanta AI System for Autonomous Quantum Processor Calibration",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/08/quantum-machines-launches-quanta-ai-quantum-processor-calibration",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-08_16-06.png",
        "why": "An AI agent brings up unseen quantum chips to calibrated gates with no human input; wider release early 2027."
      },
      {
        "title": "Munich's Olivaw raises b2venture-led seed round to unify robot fleets",
        "source": "Tech.eu",
        "url": "https://tech.eu/2026/12/03/munichs-olivaw-raises-b2venture-led-seed-round-to-unify-robot-fleets",
        "img": "https://cdn.tech.eu/uploads/2026/12/olivaw-featured-992.png",
        "why": "Vendor-neutral software runs robots from 20+ makers and links them to lifts, doors and alarms."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Exclusive: Firstclub Eyes $100 Mn Round, Doubles Valuation To $500 Mn-Plus; Naver To Join",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/exclusive-firstclub-eyes-100-mn-round-doubles-valuation-to-500-mn-plus-naver-to-join/",
        "img": "https://asset.inc42.com/2025/09/firstclub-funding-featured.png",
        "why": "Premium quick-commerce startup would double its valuation in six months; Naver's first India bet."
      },
      {
        "title": "ARKLE Energy Nets ₹20 Cr To Expand Battery Production",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/arkle-energy-nets-%e2%82%b920-cr-to-expand-battery-production/",
        "img": "https://asset.inc42.com/2026/12/ARKLE-Energy-Founders-SM.png",
        "why": "Hyderabad vanadium flow battery maker builds 88% in-house and plans to grow capacity from 10 to 100 MWh."
      },
      {
        "title": "Mela Ventures Announces First Close Of Fund II At ₹440 Cr",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/mela-ventures-announces-first-close-of-fund-ii-at-%e2%82%b9440-cr/",
        "img": "https://asset.inc42.com/2026/12/Mela-Ventures-Team-SM.png",
        "why": "Deeptech fund targets ₹1,000 Cr to back 16–20 pre-Series A and Series A startups; 90% domestic LPs."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Cortex To Invest ₹60,000 Cr To Build AI Data Centres In Maharashtra",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/cortex-to-invest-%e2%82%b960000-cr-to-build-ai-data-centres-in-maharashtra/",
        "img": "https://asset.inc42.com/2026/12/soc-26.jpg",
        "why": "TCG's data centre arm plans 510 MW+ across Mumbai region and Pune; first phase due September 2028."
      },
      {
        "title": "Amid Starlink Launch Delay, US Regulator Flags India's Satcom Barriers",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/amid-starlink-launch-delay-us-regulator-flags-indias-satcom-barriers/",
        "img": "https://asset.inc42.com/2026/12/Satcom-social.png",
        "why": "FCC draft on satellite reciprocity cites Indian entry barriers; Starlink still awaits approvals and spectrum."
      },
      {
        "title": "Atomberg Sets ₹120-₹127 IPO Price Band, Eyes $752 Mn Valuation",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/atomberg-sets-%e2%82%b9120-%e2%82%b9127-ipo-price-band-eyes-752-mn-valuation/",
        "img": "https://asset.inc42.com/2026/10/Atomberg-Financials-social-1.png",
        "why": "₹1,329 Cr issue for the BLDC fan maker; ₹100 Cr of fresh capital is earmarked for R&D."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Wed 9 Dec",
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
    "day": "Thu 10 Dec",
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
    "day": "Fri 11 Dec",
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
    "day": "Sat 12 Dec",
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
    "day": "Sun 13 Dec",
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
    "title": "Archangel",
    "artist": "Burial",
    "id": "5kadOt1O3LrIV46dns9v7u",
    "why": "From the London producer's 2007 album Untrue: pitched vocal fragments over shuffling UK garage, a root of today's UK club sound."
  },
  "playlist": {
    "name": "Weekly Discovery Fred again.. KETTAMA Overmono Bicep",
    "url": "https://open.spotify.com/playlist/3WE0sxCqmsfKL3UIVrB7Pd",
    "date": "2026-12-07"
  },
  "lately": [
    "Fred again..",
    "KETTAMA",
    "BEAM",
    "Overmono",
    "BICEP",
    "Nathan Micay"
  ]
};

const LEARN = {
  "term": "Design for disassembly",
  "body": "Design for disassembly (DfD) plans how a product comes apart for repair, upgrade or recycling, not just how it goes together. Its levers are fewer and more uniform fastener types, joints that are visible and reachable, reversible joining (screws, releasable snap-fits) instead of permanent joining (adhesives, ultrasonic welds, overmoulding), and parts made of one material so plastics, metals and electronics can be separated cleanly. A useful measure is disassembly depth: how many parts must come off before you reach the high-value or failure-prone part, such as the battery, display or main board. DfD often pulls against DFMA, because a glued, sealed housing is cheaper, thinner and easier to waterproof than a screwed one; products like the Fairphone and the Framework laptop make the opposite trade, accepting some bulk for user-replaceable modules. Marking plastics with resin codes helps recyclers only if the parts can be split apart economically in the first place.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Access",
        "note": "Joints visible and reachable from outside"
      },
      {
        "label": "Release",
        "note": "Screws or releasable clips, not glue"
      },
      {
        "label": "Separate",
        "note": "One material per part, no co-moulding"
      },
      {
        "label": "Recover",
        "note": "Battery and board out in few steps",
        "hl": true
      }
    ],
    "caption": "Plan the way out, not just the way in."
  },
  "past": [
    "Itten's seven colour contrasts",
    "Feedforward and feedback: the Interaction Frogger",
    "Surface degree and control-point economy",
    "Living hinges: designing plastic to fold",
    "Rolling-ball fillets vs curvature-continuous blends"
  ]
};

const DESIGN = {
  "name": "Apple Macintosh 128K",
  "designer": "Jerry Manock and Terry Oyama",
  "year": "1984",
  "why": "Its compact upright case stacked the screen, floppy drive and logic board into a small desk footprint, and the drive slot under the screen gave the machine an almost friendly face. A recessed handle moulded into the top and a single-piece front made a computer feel like an appliance you could pick up and live with, not equipment to hide.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Macintosh_128k_transparency.png?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Macintosh_128k_transparency.png"
  }
};

const FUNDING = {
  "summary": "About $219 Mn raised by Indian startups, 30 Nov–4 Dec, up 49% from $147 Mn the week before.",
  "rounds": [
    {
      "company": "Astrobase",
      "amount": "$75 Mn",
      "stage": "Series A",
      "sector": "Advanced hardware & technology"
    },
    {
      "company": "FarMart",
      "amount": "$35 Mn",
      "stage": "Series C",
      "sector": "Agritech"
    },
    {
      "company": "Soket AI",
      "amount": "$23 Mn",
      "stage": "Seed",
      "sector": "AI"
    },
    {
      "company": "Ixana",
      "amount": "$16 Mn",
      "stage": "",
      "sector": "Advanced hardware & technology"
    },
    {
      "company": "Ambak",
      "amount": "$15 Mn",
      "stage": "Series A",
      "sector": "Fintech"
    },
    {
      "company": "Ripik.ai",
      "amount": "$14 Mn",
      "stage": "Series B",
      "sector": "AI"
    }
  ],
  "source": {
    "name": "Inc42 weekly funding report",
    "url": "https://inc42.com/buzz/from-astrobase-to-secret-alchemist-indian-startups-raised-about-219-mn-this-week"
  }
};

const LAUNCHES = {
  "items": [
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

