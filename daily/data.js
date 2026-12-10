// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "10 Dec 2026, 6:57 AM IST";

const QUOTE = {
  "text": "Simple things should be simple, complex things should be possible.",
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
        "title": "Honda QC3 Gets 151 km Range, 3 kWh Fixed Battery, 4 kW Motor",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/honda-qc3-gets-151-km-range-3-kwh-fixed-battery-4-kw-motor-136481",
        "img": "https://img.autocarpro.in/autocarpro/4a112919-3aa9-4369-8801-ecafbe483a09_Untitled-Design-_3_.png",
        "why": "About Rs 1.35 lakh, with a fixed 3 kWh pack instead of the Activa e's swappable batteries; 68 km/h top speed."
      },
      {
        "title": "Aprilia tests different aero solutions on 2027 MotoGP bike",
        "source": "Autosport",
        "url": "https://www.autosport.com/motogp/news/aprilia-tests-different-aero-solutions-on-2027-motogp-bike/10881604/",
        "img": "https://cdn-1.motorsport.com/images/amp/0JXR5QOY/s6/marco-bezzecchi-aprilia-racing-2.jpg",
        "why": "Four RS-GP setups at Valencia; the F-duct is gone as the 850cc engine runs cooler, and diffusers are being trialled."
      },
      {
        "title": "Steiner reveals Tech3 still needs a new title sponsor to replace Red Bull",
        "source": "Autosport",
        "url": "https://www.autosport.com/motogp/news/steiner-reveals-tech3-still-needs-a-new-title-sponsor-to-replace-red-bull/10881705/",
        "img": "https://cdn-1.motorsport.com/images/amp/YBVj7oMY/s6/pol-espargaro-red-bull-ktm-tec.jpg",
        "why": "Red Bull leaves for 2027 and the KTM satellite team may start the season without a title sponsor."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Hyundai Motor Breaks Ground on Telangana R&D Center",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/hyundai-motor-breaks-ground-on-telangana-rd-center-136472",
        "img": "https://img.autocarpro.in/autocarpro/523127c0-6fa6-4a13-a338-447071b0c372_WhatsApp-Image-20261209-at-17.45.16.jpeg",
        "why": "A 678-acre proving ground with 14 tracks mimicking potholes and monsoon rain; operations due by late 2028."
      },
      {
        "title": "Exclusive: Tata Motors Plans New Sanand Line, Adds Punch at Ranjangaon, Eyes 2027 Avinya Start at Panapakkam",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/exclusive-tata-motors-weighs-new-line-at-sanand-potentially-taking-annual-capacity-to-nearly-9-lakh-vehicles-136459",
        "img": "https://img.autocarpro.in/autocarpro/8b3ce4a7-e9a3-45d3-911c-d9fc528933fe_image.png",
        "why": "A new Sanand line could take capacity to nearly 9 lakh a year; Avinya production likely starts in 2027."
      },
      {
        "title": "Kia Sorento Earns Five-Star Bharat NCAP Rating",
        "source": "Autocar Professional",
        "url": "https://www.autocarpro.in/news/kia-sorento-earns-five-star-bharat-ncap-rating-136477",
        "img": "https://img.autocarpro.in/autocarpro/b13f685f-25e9-4a82-8b08-942537a7ab87_Kia-Sorento.png",
        "why": "Scored 30.29/32 adult and 45/49 child protection; Kia India's third five-star car after the Syros and Seltos."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Indian Central Bank Panel Proposes 2029 Target for Quantum-Safe Finance",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/09/indian-central-bank-panel-proposes-2029-target-for-quantum-safe-finance/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/Indias-Quantum-Safe-Security-Shift-1.png",
        "why": "RBI panel wants banks on post-quantum cryptography by 2029; only a third of 80 surveyed had a crypto inventory."
      },
      {
        "title": "Two Atomic Layers Reveal a Hidden State With Potential for Quantum Computing",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/09/two-atomic-layers-reveal-a-hidden-state-with-potential-for-quantum-computing/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/Low-Res_Interlayer-2p-exciton.jpg",
        "why": "UC Riverside team made a hidden 2p exciton state visible in bilayer MoS2, a possible new way to encode quantum information."
      },
      {
        "title": "EarthEn Raises $4.2 Mn Seed Funding To Scale Thermal Energy Storage Solutions",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/earthen-raises-4-2-mn-seed-funding-to-scale-thermal-energy-storage-solutions/",
        "img": "https://asset.inc42.com/2026/11/neogeo-funding-social-.jpg",
        "why": "Bengaluru heat-battery maker stores surplus industrial heat; Transition VC led and it already holds US DOE and NSF grants."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Ex-Zetwerk Executive's Startup CBCatalyst Acquired By Xometry",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/ex-zetwerk-executives-startup-cbcatalyst-acquired-by-xometry/",
        "img": "https://asset.inc42.com/2026/12/cbcatalyst_xometry_soc.png",
        "why": "US manufacturing marketplace buys a Bengaluru AI startup that matches buyers with custom-parts makers."
      },
      {
        "title": "D2C Lunchbox Brand Basil Raises ₹60 Cr To Expand Into New Categories",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/d2c-lunchbox-brand-basil-raises-%e2%82%b960-cr-to-expand-into-new-categories/",
        "img": "https://asset.inc42.com/2026/12/Basil-Founders-SM.png",
        "why": "Vertex-led Series A for a kids' product brand claiming 5X growth to an ₹80 Cr run-rate; US expansion next."
      },
      {
        "title": "Ladakh Launches ₹100 Cr Startup Fund To Support Local Entrepreneurship Ecosystem",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/ladakh-launches-%E2%82%B9100-cr-startup-fund-to-support-local-entrepreneurship-ecosystem/",
        "img": "https://asset.inc42.com/2026/12/download-1-1.jpg",
        "why": "Up to ₹10 lakh for prototypes and ₹5 lakh seed support; aims for 200+ startups a year, 30% women-led."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "PhonePe Turns Profitable, Posts Profit Of ₹201 Cr In H1 FY27",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/phonepe-turns-profitable-posts-profit-of-%e2%82%b9201-cr-in-h1-fy27/",
        "img": "https://asset.inc42.com/2026/09/phonepe-outage-social-.png",
        "why": "First consolidated profit, versus a ₹1,249.7 Cr loss a year ago; lending revenue grew 142.7%."
      },
      {
        "title": "Swiggy Jumps Nearly 10% Amid Instamart's Plans To Exit 10 Cities",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/swiggy-jumps-nearly-10-amid-instamarts-plans-to-exit-10-cities/",
        "img": "https://asset.inc42.com/2026/12/swiggy-Bolt-social-1.jpg",
        "why": "Shares bounced off a 52-week low but remain about 51% below the ₹390 IPO price as Instamart losses grow."
      },
      {
        "title": "InCred Raises ₹445 Cr From Anchor Investors Ahead Of IPO",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/incred-raises-%E2%82%B9445-cr-from-anchor-investors-ahead-of-ipo/",
        "img": "https://asset.inc42.com/2024/12/InCred-IPO-social-.png",
        "why": "₹1,494 Cr IPO opened 9 December at a roughly $1 Bn valuation; BlackRock took about 12.8% of the anchor book."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Thu 10 Dec",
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
  },
  {
    "day": "Mon 14 Dec",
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
    "title": "Sister",
    "artist": "TSHA",
    "id": "0OQehQY5sa24kxGOOB1Uuu",
    "why": "Warm, vocal-led UK house from the London producer's Ninja Tune album Capricorn Sun, in the same emotional lane as Fred again.."
  },
  "playlist": {
    "name": "Weekly Discovery Fred again.. KETTAMA Overmono Bicep",
    "url": "https://open.spotify.com/playlist/3WE0sxCqmsfKL3UIVrB7Pd",
    "date": "2026-12-07"
  },
  "lately": [
    "Fred again..",
    "Overmono",
    "Daft Punk",
    "Lil Yachty",
    "Joy Orbison",
    "Caribou"
  ]
};

const LEARN = {
  "term": "The Kano model: must-bes, performance and delight",
  "body": "Noriaki Kano's 1984 model sorts product attributes by how satisfaction responds to them, not by how important users say they are. Must-be attributes (a phone that holds a call, a lid that seals) cause anger when missing but earn no credit when present; performance attributes (battery life, range) raise satisfaction roughly in proportion to how much you give; attractive attributes, or delighters, are unexpected, so their absence costs nothing while their presence creates outsized satisfaction. Categories are found with a paired questionnaire that asks how users feel if a feature is present and if it is absent, which also exposes indifferent and reverse attributes that some users actively dislike. The model is dynamic: delighters decay into performance and then must-be attributes as competitors copy them, which is why yesterday's surprise becomes today's baseline. It is often overstated as a ranking tool; without the questionnaire it is just guesswork with labels, and the same feature can sit in different categories for different user segments.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Must-be",
        "note": "Absence angers; presence goes unnoticed"
      },
      {
        "label": "Linear",
        "note": "More performance, more satisfaction"
      },
      {
        "label": "Delighter",
        "note": "Unexpected; big lift, no penalty if absent",
        "hl": true
      },
      {
        "label": "Decay",
        "note": "Delighters sink to must-bes over time"
      }
    ],
    "caption": "Satisfaction is asymmetric, and it drifts."
  },
  "source": {
    "name": "Wikipedia: Kano model",
    "url": "https://en.wikipedia.org/wiki/Kano_model"
  },
  "past": [
    "Design for disassembly",
    "Itten's seven colour contrasts",
    "Feedforward and feedback: the Interaction Frogger",
    "Surface degree and control-point economy",
    "Living hinges: designing plastic to fold"
  ]
};

const DESIGN = {
  "name": "Flos Arco floor lamp",
  "designer": "Achille and Pier Giacomo Castiglioni",
  "year": "1962",
  "why": "A single stainless-steel arc throws the light about two metres out from a heavy marble counterweight, giving a dining table an overhead pendant without any ceiling fixing. The base is drilled through so a broom handle can be slotted in and two people can carry it, a typical Castiglioni move of solving a real-life problem with one plain detail.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/%27_11_-_ITALY_-_Arco_Lamp_-_Lampada_Arco_di_Achille_Castiglioni_e_Pier_Giacomo_-_1962_-_Flos_-_Triennale_Design_Museum_-_Milan_2.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:%27_11_-_ITALY_-_Arco_Lamp_-_Lampada_Arco_di_Achille_Castiglioni_e_Pier_Giacomo_-_1962_-_Flos_-_Triennale_Design_Museum_-_Milan_2.jpg"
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
