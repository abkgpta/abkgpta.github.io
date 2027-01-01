// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "1 Jan 2027, 6:53 AM IST";

const QUOTE = {
  "text": "The best way to predict the future is to invent it.",
  "author": "Alan Kay"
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
        "title": "Hero Vida sales cross 2.5 lakh units in 2026",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/hero-vida-sales-cross-25-lakh-units-in-cy2026-441715",
        "img": "https://asset.autocarindia.com/static/news/images/20261230_065550_fbd1c467.jpg",
        "why": "Up 121% on 2025, with a record Q4; Vida now holds 11% of India's e-two-wheeler market, fourth overall."
      },
      {
        "title": "Updated KTM 160 Duke launched at Rs 1.93 lakh",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/updated-ktm-160-duke-launched-at-rs-193-lakh-441704",
        "img": "https://asset.autocarindia.com/static/news/images/20261229_062812_5f6f59dc.jpg",
        "why": "Now 20hp, with an up-only quickshifter, switchable traction control and a 13.5-litre tank, for Rs 1,263 more."
      },
      {
        "title": "Triumph Bonneville T40 gets subtle but welcome update",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/bike-news/triumph-bonneville-t40-gets-subtle-but-welcome-update-441713",
        "img": "https://asset.autocarindia.com/static/news/images/20261229_102157_dda4b1ad.jpg",
        "why": "A flipped rear axle bolt means the wheel comes out without removing the exhaust; tubeless tyres may follow."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Indian startup funding remains flat at $12.9 Bn in 2026 as AI overtakes fintech, IPOs hit record 21",
        "source": "Entrackr",
        "url": "https://entrackr.com/report/annual-funding-report/indian-startup-funding-remains-flat-at-129-bn-in-2026-as-ai-overtakes-fintech-ipos-hit-record-21-12962701",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/30/feature-image-2026-12-30-11-07-41.png",
        "why": "1,161 deals; AI led with $3.12 Bn, ahead of fintech's $2.86 Bn, while 26 startups shut down."
      },
      {
        "title": "Startup IPOs In 2027: A Bigger Pipeline, But A Higher Bar",
        "source": "Inc42",
        "url": "https://inc42.com/features/startup-ipos-in-2027-a-bigger-pipeline-but-a-higher-bar/",
        "img": "https://asset.inc42.com/2026/12/IPO-Outlook-2027-socl0.jpg",
        "why": "22 tech listings raised ₹32,842 Cr in 2026; Inc42 expects 18 to 20 IPOs in 2027."
      },
      {
        "title": "Startup news and updates: Daily roundup (December 29, 2026)",
        "source": "YourStory",
        "url": "https://yourstory.com/2026/12/startup-news-and-updates-daily-roundup-december-29-2026",
        "img": "https://images.yourstory.com/cs/2/11718bd02d6d11e9aa979329348d4c3e/DailyRoundupImages1600x900-1774005165949.jpg",
        "why": "FarEye files for an offer-for-sale IPO; Zelio E-Mobility plans a fifth plant, in Maharashtra."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Next-gen Hyundai Creta Electric spied for the first time",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/next-gen-hyundai-creta-electric-spied-for-the-first-time-441730",
        "img": "https://asset.autocarindia.com/static/news/images/20261231_112429_64ba9506.jpg",
        "why": "Seen testing in South Korea; the next-gen petrol Creta is expected in India in the second half of 2027."
      },
      {
        "title": "Volkswagen ID. Up announced as brand's new entry-level EV",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/volkswagen-id-up-announced-as-brands-new-entry-level-ev-441717",
        "img": "https://asset.autocarindia.com/static/news/images/20261230_091818_f283a2b2.jpg",
        "why": "The production ID. Every1 targets around €20,000 and debuts VW Group's new software architecture in 2027."
      },
      {
        "title": "BYD Sealion 7 base price rises by Rs 1 lakh from January 1",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/byd-sealion-7-base-price-rises-by-rs-1-lakh-from-january-1-441731",
        "img": "https://asset.autocarindia.com/static/news/images/20261231_115046_bf7c91e2.jpg",
        "why": "The Dynamic trim goes to Rs 42.90 lakh, BYD's fourth India price hike in just over a year."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "India's artificial intelligence bet isn't on big models, say experts",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/technology/tech-news/india-s-artificial-intelligence-bet-isn-t-on-big-models-say-experts-126123001180_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2026-12/30/thumb/fitandfill/1200X628/1798653917-9841.jpg",
        "why": "Indian startups took 0.4% of $383.5 Bn raised by AI firms globally in nine months of 2026 (Tracxn)."
      },
      {
        "title": "Government Steps Up Support for Deep Tech Startups with AI, Semiconductor and Funding Schemes",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/government-steps-up-support-for-deep-tech-startups-with-ai-semiconductor-and-funding-schemes-136926",
        "img": "https://img.autocarpro.in/autocarpro/4c83f518-d51b-4fcb-9bc9-7f70593dfe55_ur6j0kW3gX54kIShQRNwUl0TeFIRYFE8xHO24ygE1ehtyE5FIZ4yEN3_DxnrmcjSFGkJZr2nG1tfTvHZx8lojdxT5xEja5M_H8w65Sc1EK4PblS6ueLUH6SybgEGDWOCDUkq7DoogDjm0u0_VitF_9Khe_KkIs70kst4Kjp2V7CZMsK6aI7pTB0cxUydGD.jpg",
        "why": "110 fabless chip startups and MSMEs backed under the ₹1,000 crore design-linked incentive scheme."
      },
      {
        "title": "India's EV Battery Bottleneck: 4 GWh Installed Against 236 GWh Demand by 2032",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/indias-ev-battery-bottleneck-4-gwh-installed-against-236-gwh-demand-by-2032-136924",
        "img": "https://img.autocarpro.in/autocarpro/f784dd21-b10c-4e8a-8f7a-6becc926294c_image.png",
        "why": "40 of 50 GWh awarded under the ₹18,100 crore cell PLI; materials are about 76% of cell cost."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Sensex jumps 703 points, Nifty gains 231 on final trading day of 2026",
        "source": "The Pioneer",
        "url": "https://dailypioneer.com/business/sensex-jumps-703-points-nifty-gains-231-on-final-trading-day-of-2026",
        "why": "A late rally, but both indices still posted their first annual decline in 11 years: Sensex down 3.48%."
      },
      {
        "title": "PLI-Auto Payouts Accelerate While EV Car Import Scheme Gets Zero Applications",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/pli-auto-payouts-accelerate-while-ev-car-import-scheme-gets-zero-applications-136923",
        "img": "https://img.autocarpro.in/autocarpro/7f9e4631-3c30-42b3-970e-9a51aab7bf33_ACI-Image-_3_.png",
        "why": "PLI-Auto investment hit ₹52,806 crore, 24.2% over target; the EV import scheme drew no applicants."
      },
      {
        "title": "Automobiles Drive 57% of India's Old Steel Scrap as Domestic Specialty Steel Capacity Ramps Up",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/automobiles-drive-57-percent-of-indias-old-steel-scrap-as-domestic-specialty-steel-capacity-ramps-up-136925",
        "img": "https://img.autocarpro.in/autocarpro/b1e40a9f-19e2-4050-87fc-e090ef23ae2e_ACI-Image-_4_.png",
        "why": "India used 35.6 MT of scrap in FY2025 but generated 26 MT, importing the 9.6 MT gap."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Fri 1 Jan",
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
    "title": "If U Ever",
    "artist": "Overmono",
    "id": "2Iw3SxqKRZdD1fCqoP0ynP",
    "why": "Brothers Tom and Ed Russell's UK breakbeat-house, a close neighbour to the Bicep in your recent plays."
  },
  "playlist": {
    "name": "Weekly Trance Discovery",
    "url": "https://open.spotify.com/playlist/1ao4dnvF8DaQUsEwgADo3e",
    "date": "2026-12-28"
  },
  "lately": [
    "Lapgan",
    "BICEP",
    "DOVE",
    "Kehina"
  ]
};

const LEARN = {
  "term": "Feature-line run-out: ending a crease gracefully",
  "body": "A feature line or crease is a G0 edge: the two surfaces meet in position but not in tangent, so a highlight breaks sharply across it. Every crease has to end somewhere, and the run-out is where that tangent break relaxes back to G1 or G2, normally by growing the crease radius until the two sides blend into one smooth surface. Done badly, the fade leaves a lump, a flat spot or a wavy highlight, because the two surfaces are fighting over the same area of sheet; done well, the highlight tapers to nothing along a curve you chose. Designers therefore decide early whether a line fades out, dies into a shut line or lamp, or wraps around a corner, since each needs a different patch layout and control-point budget. The idea that any line can simply 'fade away' is overstated: in stamped sheet metal, springback and minimum die radii soften short fades, so many production lines end at a panel break instead.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "G0 crease",
        "note": "Sharp tangent break, crisp highlight"
      },
      {
        "label": "Radius up",
        "note": "Crease radius grows along the run-out"
      },
      {
        "label": "G2 blend",
        "note": "Sides merge into one smooth surface",
        "hl": true
      },
      {
        "label": "Or break",
        "note": "End the line at a shut line or lamp"
      }
    ],
    "caption": "Decide where every crease ends before you model it"
  },
  "past": [
    "Anisotropic finishes: brushed metal and directional highlights",
    "Weber's law: designing above the just-noticeable difference",
    "Reveals and shadow gaps: featuring the joint",
    "Figure–ground: designing the negative space",
    "Ellipse degree and the minor-axis rule"
  ]
};

const DESIGN = {
  "name": "Ducati Monster 900 (M900)",
  "designer": "Miguel Galluzzi, Ducati",
  "year": "1993",
  "why": "Galluzzi built the Monster from existing parts, a 900SS engine and a frame derived from the 888 superbike, and stripped everything else away so the tank, trellis frame and air-cooled V-twin became the whole design. It showed that a naked bike could be an identity rather than a cheap stripped-down version, and the muscular tank-over-frame silhouette it set still defines the family.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ducati_Monster_900_del_1993.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Ducati_Monster_900_del_1993.jpg"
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

