// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "2 Jan 2027, 6:58 AM IST";

const QUOTE = {
  "text": "The details are not the details. They make the design.",
  "author": "Charles Eames"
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
        "title": "Royal Enfield reports 46% growth in December sales to record 151,000 units",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/industry/auto/royal-enfield-reports-46-growth-in-december-sales-to-record-151-000-units-127010100347_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2025-05/15/thumb/fitandfill/1200X628/1747327203-8404.jpg",
        "why": "Its best month ever; above-350cc sales nearly doubled (up 96%), helped by the Himalayan 750 and Flying Flea C6."
      },
      {
        "title": "Hero MotoCorp dispatches rise 19.3% in December 2026",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/hero-motocorp-dispatches-rise-193-percent-in-december-2026-136953",
        "img": "https://img.autocarpro.in/autocarpro/76cb94af-7910-413b-9215-6716fa42bc52_Screenshot-20270101-151537.png",
        "why": "5,44,625 units; VIDA electric dispatches jumped about 133% to 31,462 while exports fell 11.9%."
      },
      {
        "title": "MotoGP 2027: Team launches and pre-season testing schedule",
        "source": "Motorsport.com",
        "url": "https://au.motorsport.com/motogp/news/motogp-2027-team-launches-and-pre-season-testing-schedule/10884629/",
        "img": "https://cdn-1.motorsport.com/images/amp/6VRnobw6/s6/2022-ktm-motogp-launch-teaser.jpg",
        "why": "Trackhouse launches 14 Jan, Gresini 17 Jan, Ducati 18 Jan; Sepang testing opens 31 Jan."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Maruti Suzuki factory inventory hits zero, dealer stocks at one-day supply",
        "source": "Business Standard (Reuters)",
        "url": "https://www.business-standard.com/companies/news/maruti-suzuki-factory-inventory-hits-zero-dealer-stocks-at-one-day-supply-127010100508_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2026-06/28/thumb/fitandfill/1200X628/1782663267-2144.jpg",
        "why": "A supplier fire cut December sales 19.1%; Maruti has over 200,000 pending bookings."
      },
      {
        "title": "M&M reports 29% growth in December sales at 1.11 lakh units",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/industry/auto/m-m-reports-29-pc-growth-in-december-sales-at-1-11-lakh-units-127010100250_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2026-11/05/full/1793902339-8302.jpg",
        "why": "Domestic SUVs up 23% to 62,612; three-wheelers up 63% and exports up 85%."
      },
      {
        "title": "India's passenger vehicle dispatches cross 5 million mark in 2026; December sales decline",
        "source": "Deccan Herald (PTI)",
        "url": "https://www.deccanherald.com/business/indias-passenger-vehicle-dispatches-cross-5-million-mark-in-2026-december-sales-decline-4274354",
        "img": "https://media.assettype.com/deccanherald%2F2027-01-01%2Fmvpdn42v%2FiStock-538161386.jpg",
        "why": "Around 53.5 lakh units in 2026, up roughly 18%, though December dipped to about 3.9 lakh."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Govt bars sensitive data on unapproved AI platforms, backs local models",
        "source": "BusinessWorld",
        "url": "https://www.businessworld.in/article/govt-bars-sensitive-data-on-unapproved-ai-platforms-backs-local-models-640671",
        "img": "https://static.businessworld.in/1615813585_VeZ44q_meity.jpg",
        "why": "Ministries can use locally hosted IndiaAI models such as Sarvam AI and BharatGen for drafting and translation."
      },
      {
        "title": "7 major tech trends defining CES 2027: humanoid robots, camera earbuds and the electric BMW M3",
        "source": "Tom's Guide",
        "url": "https://www.tomsguide.com/tech-events/ces-2027-7-biggest-tech-trends-to-watch-including-samsungs-humanoid-robot-agentic-ai-tvs-camera-earbuds-and-the-electric-bmw-m3",
        "why": "LG debuts its first bipedal humanoid and Samsung may show a factory robot; dexterity is the trend to watch."
      },
      {
        "title": "2026 in 10 charts: the year AI took over everything",
        "source": "Inc42",
        "url": "https://inc42.com/features/2026-in-10-charts-the-year-ai-took-over-everything/",
        "img": "https://asset.inc42.com/2026/12/Indias-Startup-Landscape-In-10-Charts_YIR-SOC0.jpg",
        "why": "Indian AI startups raised about $2.19 Bn across 153 deals in 2026, up from $559 Mn."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Zepto raises ₹444 Cr in Glade Brook-led pre-IPO placement",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/zepto-raises-%e2%82%b9444-cr-in-glade-brook-led-pre-ipo-placement/",
        "img": "https://asset.inc42.com/2027/01/SOC-41.jpg",
        "why": "Ten investors joined the first tranche, trimming the IPO's fresh issue to ₹7,565.6 Cr."
      },
      {
        "title": "SaaS funding slumps 60% YoY to $520 Mn in 2026",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/saas-funding-slumps-60-yoy-to-520-mn-in-2026/",
        "img": "https://asset.inc42.com/2026/12/yir26-saas-funding-fall-SOC-100.jpg",
        "why": "Enterprise tech deal count fell nearly 40%, to 49 from 82."
      },
      {
        "title": "Spinny posts 25% growth for second straight year, revenue nears Rs 6,000 Cr in FY26",
        "source": "Entrackr",
        "url": "https://entrackr.com/news/spinny-posts-25-growth-for-second-straight-year-revenue-nears-rs-6000-cr-in-fy26-12963312",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/30/spinny-2026-12-30-11-56-42.png",
        "why": "The used-car platform's revenue hit Rs 5,820 Cr, with losses narrowing to about 8.1% of revenue."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "GST collections surge 24% to Rs 2.16 lakh crore in December",
        "source": "IANS",
        "url": "https://ianslive.in/gst-collections-surge-24-pc-to-rs-216-lakh-crore-in-dec--20270101130150",
        "img": "https://d2lnbwhcsmj8tp.cloudfront.net/ianslive_watermark/202701014068604.jpg",
        "why": "Imports drove it, up 38.3%; net GST after refunds rose 19.9% to Rs 1.75 lakh crore."
      },
      {
        "title": "NPCI extends UPI market share cap deadline, December transactions hit record 2,585 Cr",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/npci-extends-upi-market-share-cap-deadline-december-transactions-hit-record-2585-cr/",
        "img": "https://asset.inc42.com/2027/01/soc-40.jpg",
        "why": "Apps get until 31 Dec 2027 to meet the 30% cap; December UPI value was ₹32.4 lakh Cr."
      },
      {
        "title": "The climb to $1 Tn: what 2027 holds for India's startups and digital economy",
        "source": "Inc42",
        "url": "https://inc42.com/features/2027-outlook-india-startups-and-digital-economy",
        "img": "https://asset.inc42.com/2026/12/The-2027-Forecast-2027_-socl0.jpg",
        "why": "Inc42 projects startup funding to grow about 9% to $12.1 Bn, with AI overtaking fintech."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Sat 2 Jan",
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
  },
  {
    "day": "Tue 5 Jan",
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
    "day": "Wed 6 Jan",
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
  "note": "Off-season. Team launches: Trackhouse 14 Jan, Gresini 17 Jan, Ducati 18 Jan, Aprilia 10 Feb. From 2027 the Sunday GP moves to 15:00 local and the Sprint to 16:00. Qatar GP at Lusail follows on 12–14 Mar 2027.",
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
    "title": "Maria También",
    "artist": "Khruangbin",
    "id": "5EvSpCCDpZOJvFwr4ZWSk0",
    "why": "The Houston trio's psychedelic funk with a Middle Eastern tint, in step with the Glass Beams and Habibi Funk in your recent plays."
  },
  "playlist": {
    "name": "Weekly Trance Discovery",
    "url": "https://open.spotify.com/playlist/1ao4dnvF8DaQUsEwgADo3e",
    "date": "2026-12-28"
  },
  "lately": [
    "Lapgan",
    "America",
    "Rod Stewart",
    "Fleetwood Mac",
    "Pink Floyd",
    "Gerry Rafferty"
  ]
};

const LEARN = {
  "term": "Parting lines: choosing where the mould splits",
  "body": "The parting line is where the two halves of a mould, cavity and core, meet, so every moulded part carries a witness line there and is prone to flash and slight mismatch along it. Its position follows from the draw direction: the line normally runs around the part's silhouette, its widest outline seen along the axis the tool opens, so both halves can pull away without undercuts. Designers therefore treat it as a design decision, placing it on a sharp edge, a step or a reveal rather than across a smooth curved face, where any mismatch breaks the highlight. A flat, planar parting line is the cheapest and most durable to tool; a stepped or 3D line adds machining cost and wears faster. The idea that a good toolmaker can make the line disappear is overstated: it can be kept very small, but it still catches light, so the better move is to hide it on an edge that already exists.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Pull dir",
        "note": "Fix the direction the tool opens"
      },
      {
        "label": "Silhouette",
        "note": "Find the widest outline along that axis"
      },
      {
        "label": "On edge",
        "note": "Put the split on a sharp edge or step",
        "hl": true
      },
      {
        "label": "Flatten",
        "note": "Flat lines are cheapest; steps cost more"
      }
    ],
    "caption": "Let the silhouette decide where the mould splits"
  },
  "past": [
    "Feature-line run-out: ending a crease gracefully",
    "Anisotropic finishes: brushed metal and directional highlights",
    "Weber's law: designing above the just-noticeable difference",
    "Reveals and shadow gaps: featuring the joint",
    "Figure–ground: designing the negative space"
  ]
};

const DESIGN = {
  "name": "Lamborghini Miura P400",
  "designer": "Marcello Gandini, Bertone",
  "year": "1966",
  "why": "Gandini wrapped a low, taut body barely over a metre tall around a V12 mounted transversely behind the cabin, a layout that set the template for the mid-engined supercar. Its details, the eyelash vents around the headlamps and the louvred engine cover, are decoration that also breathes, and the profile reads as one continuous gesture from nose to tail.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/1968_Lamborghini_Miura_P400.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:1968_Lamborghini_Miura_P400.jpg"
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
      "model": "Norton Manx R and Atlas (India debut)",
      "when": "28 Jan 2027",
      "price": "Not yet announced"
    },
    {
      "model": "Nissan Patrol (bookings open)",
      "when": "Jan 2027",
      "price": "~₹1.75–1.8 crore (est.)"
    }
  ],
  "source": {
    "name": "Autocar India: upcoming EV launches and Norton India launch",
    "url": "https://www.autocarindia.com/bike-news/norton-motorcycles-india-launch-on-january-28-441698"
  }
};
