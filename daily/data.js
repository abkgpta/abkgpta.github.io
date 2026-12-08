// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "8 Dec 2026, 6:58 AM IST";

const QUOTE = {
  "text": "A house is a machine for living in.",
  "author": "Le Corbusier"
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
        "title": "Italjet Scooters India Launch Price Rs 5.99 Lakh Onwards",
        "source": "RushLane",
        "url": "https://www.rushlane.com/italjet-scooters-india-launch-price-rs-5-99-lakh-onwards-12562828.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/italjet-dragster-scooters-launched-in-india.jpg",
        "why": "Dragster 300, 459 and 700 to be assembled locally by Motohaus from CKD kits; deliveries expected Q2 2027."
      },
      {
        "title": "2027 Bajaj Pulsar NS125 UG TFT Reach Dealers – Launch Soon",
        "source": "RushLane",
        "url": "https://www.rushlane.com/2027-bajaj-pulsar-ns125-ug-tft-reach-dealers-launch-soon-12562990.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/12/new-2027-bajaj-pulsar-ns125-ug-tft-reach-dealers.jpg",
        "why": "A TFT dash with Google Maps mirroring and a lap timer reaches the 125cc class; prices not yet announced."
      },
      {
        "title": "MotoGP hopeful in \"advanced discussions\" with Trackhouse amid Ducati dilemma",
        "source": "Crash.net",
        "url": "https://crash.net/motogp/news/1112102/1/motogp-hopeful-advanced-discussions-trackhouse-amid-ducati-dilemma",
        "img": "https://www.crash.net/sites/default/files/2026-12/gng_1368685_hires.jpg",
        "why": "Marc Marquez's retirement leaves a Ducati seat open for 2027, setting off a rider reshuffle."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "Honda India developing new 1.5-litre flex fuel hybrid for upcoming midsize SUV",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/honda-india-developing-new-15-litre-flex-fuel-hybrid-for-upcoming-midsize-suv-441515",
        "img": "https://asset.autocarindia.com/static/news/images/20261204_134111_db0d433a.jpeg",
        "why": "In-house AP2i engine on a platform built for hybrid and possibly CNG; part of Project Reignite, from 2028."
      },
      {
        "title": "BMW iX3 LWB previewed ahead of Auto Expo debut",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/bmw-ix3-lwb-previewed-ahead-of-auto-expo-debut-441509",
        "img": "https://asset.autocarindia.com/static/news/images/20261204_123623_298806b6.jpg",
        "why": "First Neue Klasse model for India, built in Chennai with a 108mm longer wheelbase and dual motors."
      },
      {
        "title": "JSW Combat PHEV SUV launched at Rs 40.99 lakh",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/car-news/jsw-combat-launched-at-rs-4099-lakh-441491",
        "img": "https://asset.autocarindia.com/static/news/images/20261203_155136_d3ca389b.jpg",
        "why": "Jetour T2-based plug-in hybrid makes 359hp with 89km electric range; deliveries from mid-January."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "Quantum Motion Wins £14 Million UK Contract for Silicon Quantum Computer",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/07/quantum-motion-14-million-uk-contract-silicon-quantum-computer",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-07_13-44.png",
        "why": "Its second silicon spin system for the UK's NQCC, betting on standard CMOS chipmaking to scale qubits."
      },
      {
        "title": "Quandela Announces $140 Million Funding Round",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/01/quandela-announced-140-million-funding-round/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/11/Screenshot-2026-11-30-at-12.12.27-PM.png",
        "why": "Photonic quantum maker targets error-corrected prototypes by 2028 and runs a 1,000 m² factory near Paris."
      },
      {
        "title": "Cenotian raises $48M to make industrial robotics a new asset class and power the West's industrial automation ambitions",
        "source": "Tech.eu",
        "url": "https://tech.eu/2026/12/01/cenotian-raises-48m-to-make-industrial-robotics-a-new-asset-class-and-power-the-west-s-industrial-automation-ambitions/",
        "img": "https://cdn.tech.eu/uploads/2026/11/untitled-design-51-485.png",
        "why": "Equity-and-debt pre-seed led by Plural; China installed 290,000 industrial robots in 2024 vs the EU's 86,000."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "Fibe Sets ₹170–₹179 IPO Price Band, Eyes ₹6,800 Cr Valuation",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/fibe-sets-%e2%82%b9170-%e2%82%b9179-ipo-price-band-eyes-%e2%82%b96800-cr-valuation/",
        "img": "https://asset.inc42.com/2026/06/Fibe-IPO-social.jpg",
        "why": "₹1,418.4 Cr IPO; ₹562.6 Cr of fresh proceeds goes into its NBFC arm, EarlySalary Services."
      },
      {
        "title": "Trackk Bags $8 Mn From Z47, Samay Raina, Others To Tap Gen Z Investors",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/invest-tech-trackk-raises-8-mn-to-fuel-expansion/",
        "img": "https://asset.inc42.com/2026/12/Trackk-soc.png",
        "why": "Series A led by Z47 with Lightspeed; first-time investors make up 75–80% of its new users."
      },
      {
        "title": "Vibe-coding startup Anything shuts down its AI app builder a year after reaching $100M valuation",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation",
        "img": "https://techcrunch.com/wp-content/uploads/2026/12/anything-ai.jpg",
        "why": "Editor closes December 11 despite a $2 million run rate within two weeks of launch."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "OYO Parent PRISM Sets ₹12-13 IPO Price Band, Eyes ₹23,000 Cr Valuation",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/oyo-parent-prism-sets-%e2%82%b912-13-ipo-price-band-eyes-%e2%82%b923000-cr-valuation/",
        "img": "https://asset.inc42.com/2025/09/OYO-FY25-social.jpg",
        "why": "₹3,350 Cr issue, nearly half the June plan; ₹2,512.5 Cr goes to repaying Singapore-arm borrowings."
      },
      {
        "title": "Atomberg's IPO To Open On December 11, Fresh Issue Cut To ₹425 Cr",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/atombergs-ipo-to-open-on-december-11-fresh-issue-cut-to-%e2%82%b9425-cr/",
        "img": "https://asset.inc42.com/2026/10/Atomberg-Financials-social-1.png",
        "why": "The BLDC fan maker trimmed both fresh issue and OFS; bidding closes December 15."
      },
      {
        "title": "FirstCry Subsidiary Swara Baby Cuts IPO Size To ₹632 Cr After Undersubscription",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/firstcry-subsidiary-swara-baby-cuts-ipo-size-to-%e2%82%b9632-cr-after-undersubscription/",
        "img": "https://asset.inc42.com/2026/10/soc-firstcry.jpg",
        "why": "Issue closed at 0.66X, cut 21% from ₹800 Cr: a sign of uneven appetite in the year-end IPO rush."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Tue 8 Dec",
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
    "title": "A Moment Apart",
    "artist": "ODESZA",
    "id": "59wlTaYOL5tDUgXnbBQ3my",
    "why": "Title track of the Seattle duo's 2017 album: slow-building, cinematic electronica that bridges film scores and melodic house."
  },
  "playlist": {
    "name": "Weekly Discovery Fred again.. KETTAMA Overmono Bicep",
    "url": "https://open.spotify.com/playlist/3WE0sxCqmsfKL3UIVrB7Pd",
    "date": "2026-12-07"
  },
  "lately": [
    "Fred again..",
    "KETTAMA",
    "Overmono",
    "Ian Asher",
    "Nathan Micay",
    "Armand Van Helden"
  ]
};

const LEARN = {
  "term": "Itten's seven colour contrasts",
  "body": "Johannes Itten, who ran the Bauhaus preliminary course, set out seven kinds of colour contrast in The Art of Color (1961): hue, light–dark, cold–warm, complementary, simultaneous, saturation and extension. Each is a separate lever, so a CMF palette can share one hue family yet read as lively through light–dark and saturation contrast alone. Contrast of extension deals with area: Itten borrowed Goethe's light values (yellow 9, orange 8, red and green 6, blue 4, violet 3) and proposed balancing areas inversely, so a small yellow accent can hold its own against a large violet field. For product work this explains why an accent colour on a button or trim strip should cover a small area, and why the same orange looks louder on a large housing than on a swatch. Treat the system with care: it is built on the painter's red–yellow–blue wheel and Itten's own judgements, not on measured perception, so modern CMF specifies and checks colour in CIELAB and under real lighting.",
  "diagram": {
    "type": "layers",
    "panels": [
      {
        "title": "Colour itself",
        "layers": [
          {
            "label": "Hue"
          },
          {
            "label": "Light–dark"
          },
          {
            "label": "Cold–warm"
          },
          {
            "label": "Complementary"
          }
        ]
      },
      {
        "title": "Colour in context",
        "layers": [
          {
            "label": "Simultaneous"
          },
          {
            "label": "Saturation"
          },
          {
            "label": "Extension (area)",
            "hl": true
          }
        ]
      }
    ],
    "caption": "Seven separate levers; area balances strength."
  },
  "source": {
    "name": "Wikipedia: Johannes Itten",
    "url": "https://en.wikipedia.org/wiki/Johannes_Itten"
  },
  "past": [
    "Feedforward and feedback: the Interaction Frogger",
    "Surface degree and control-point economy",
    "Living hinges: designing plastic to fold",
    "Rolling-ball fillets vs curvature-continuous blends",
    "MAYA: Most Advanced Yet Acceptable"
  ]
};

const DESIGN = {
  "name": "Apple iMac G3 (Bondi Blue)",
  "designer": "Jonathan Ive and Apple's industrial design team",
  "year": "1998",
  "why": "Its translucent, tinted polycarbonate shell turned the computer's insides into part of the form, and the integrated handle and single-cable setup made it feel approachable rather than technical. It proved that colour and material, not just specs, could reposition a whole product category.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/IMac_G3_Bondi_Blue,_three-quarters_view.png?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:IMac_G3_Bondi_Blue,_three-quarters_view.png"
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
      "model": "Mahindra XEV 9e Stiluxe",
      "when": "8 Dec 2026",
      "price": "Above ₹29.35 lakh (est.)"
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

