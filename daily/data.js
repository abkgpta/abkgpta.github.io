// Daily data for abkgpta.github.io/daily. Rewritten every morning.
const UPDATED = "2 Dec 2026, 6:52 AM IST";

const QUOTE = {
  "text": "Don't try to be original, just try to be good.",
  "author": "Paul Rand"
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
        "title": "Quartararo fastest on Honda debut as MotoGP makes 850cc history",
        "source": "motogp.com",
        "url": "https://www.motogp.com/en/news/2026/12/01/valencia-test-end-of-day-report/1269553",
        "img": "https://resources.motogp.pulselive.com/photo-resources/2026/12/01/c198062f-6a99-43b9-b63f-96c6f50482fd/Report-TEST-VAL-TOP.jpg?width=1200&height=630",
        "why": "First test of the 850cc 2027 bikes: Quartararo topped it on his Honda debut, 0.125s clear of Aldeguer, with Acosta third."
      },
      {
        "title": "TVS Motor sales rise 12% year-on-year to 581,000 units in November",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/amp/companies/news/tvs-motor-sales-rise-12-year-on-year-to-581-000-units-in-november-126120100578_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2023-04/04/thumb/featurecrop/1200X628/1680617914-6605.jpg",
        "why": "Electric two-wheeler sales jumped 54% to 58,950 units; exports rose 16% to 172,522."
      },
      {
        "title": "Suzuki Sells 1.16 Lakh Two-Wheelers in November 2026, Exports Lag",
        "source": "RushLane",
        "url": "https://www.rushlane.com/suzuki-november-2026-sales-down-domestic-exports-12562555.html",
        "img": "https://www.rushlane.com/wp-content/uploads/2026/11/Metallic-Mat-Bordeaux-Red-colour-Suzuki-Access.jpeg",
        "why": "Total sales fell 4.82% as exports dropped 20.83%; domestic was flat at 95,871 units."
      }
    ]
  },
  {
    "topic": "Automotive",
    "stories": [
      {
        "title": "November 2026 car sales: PV sales grow 10.5 percent YoY",
        "source": "Autocar India",
        "url": "https://www.autocarindia.com/industry/november-2026-car-sales-pv-sales-grow-105-percent-yoy-441469",
        "img": "https://asset.autocarindia.com/static/news/images/20261201_134847_66bc1058.jpg",
        "why": "Wholesales topped 4.6 lakh units; Maruti sold 1,92,021, ahead of Tata (60,358) and Mahindra (56,424)."
      },
      {
        "title": "Mahindra sales rise 14% to 105k units in Nov, SUV sales reach 56,424 units",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/companies/news/mahindra-sales-rise-14-to-105k-units-in-nov-suv-sales-reach-56-424-units-126120100398_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2026-11/05/thumb/featurecrop/1200X628/1793902339-8302.jpg",
        "why": "SUV sales were flat year on year; three-wheelers more than doubled and exports rose 55%."
      },
      {
        "title": "Hyundai's US sales down 11% in Nov.; Kia posts record sales",
        "source": "The Korea Times",
        "url": "https://www.koreatimes.co.kr/business/20261202/hyundais-us-sales-down-11-in-nov-kia-posts-record-sales",
        "img": "https://newsimg.koreatimes.co.kr/2026/12/02/ac335db7-d2bc-4ce2-b1fa-ba4b8de3d40a.jpg",
        "why": "Kia sold a November-record 72,727 US vehicles with electrified sales up 51%; Hyundai fell to 66,226."
      }
    ]
  },
  {
    "topic": "Deep tech",
    "stories": [
      {
        "title": "NVIDIA Reports Nearly 14-Fold Speedup in Quantum Error-Correction Decoding",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/01/nvidia-reports-nearly-14-fold-speedup-in-quantum-error-correction-decoding/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/quantum-computing-groq-3-lpx.jpg",
        "why": "NVIDIA says its inference-built Groq 3 LPX could cut physical qubits needed by over 20%; claims are unverified."
      },
      {
        "title": "New study improves error correction in quantum systems",
        "source": "MIT News",
        "url": "https://news.mit.edu/2026/new-study-improves-error-correction-in-quantum-systems-1201",
        "img": "https://news.mit.edu/sites/default/files/images/202611/MIT-QuantumCodes-01-press.jpg",
        "why": "A decoder borrowed from wireless comms cut unfixable errors by over two orders of magnitude in simulation."
      },
      {
        "title": "Classiq and Diraq Partner on Fault-Tolerant Silicon Quantum Computing",
        "source": "The Quantum Insider",
        "url": "https://thequantuminsider.com/2026/12/01/classiq-diraq-fault-tolerant-silicon-quantum-computing/",
        "img": "https://thequantuminsider.com/wp-content/uploads/2026/12/2026-12-01_18-02.png",
        "why": "Pairs fault-tolerant compilation software with silicon spin qubits, starting with surface-code error correction."
      }
    ]
  },
  {
    "topic": "Startups & Indian startups",
    "stories": [
      {
        "title": "India leads Soket's $27M round after VCs balked at its AI model ambitions",
        "source": "TechCrunch",
        "url": "https://techcrunch.com/2026/12/01/india-leads-sokets-27m-round-after-vcs-doubted-its-ai-model-ambitions/",
        "img": "https://techcrunch.com/wp-content/uploads/2026/11/soket-ai-co-founders.jpg",
        "why": "About $21M is IndiaAI Mission support, mostly compute; Soket's open 26.3B-parameter Eka-1 targets 22 Indian languages."
      },
      {
        "title": "Indian startup funding rebounds 26% to $857 Mn in November",
        "source": "Entrackr",
        "url": "https://entrackr.com/report/indian-startup-funding-rebounds-26-to-857-mn-in-november-12855566",
        "img": "https://img-cdn.publive.online/fit-in/1200x675/entrackr/media/media_files/2026/12/01/feature-image-2026-12-01-09-34-45.png",
        "why": "73 disclosed deals; AI led sectors with $227M, and Bengaluru took 55.7% of the total."
      },
      {
        "title": "NeuralGarage Raises $3 Mn To Take Its AI Video Models To Global Studios",
        "source": "Inc42",
        "url": "https://inc42.com/buzz/neuralgarage-raises-3-mn-to-take-its-ai-video-models-to-global-studios/",
        "img": "https://asset.inc42.com/2026/12/Social-NeuralGarage.png",
        "why": "Its VisualDub lip-sync model was used on War 2; Navam Capital led the Series A."
      }
    ]
  },
  {
    "topic": "Indian business",
    "stories": [
      {
        "title": "Net GST mopup rises 17% to ₹1.78 trillion in Nov despite record refunds",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/amp/finance/news/net-gst-mop-up-rises-16-8-in-november-despite-doubling-of-refunds-126120100285_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2026-09/22/thumb/featurecrop/1200X628/1790087016-6214.jpg",
        "why": "Gross GST hit ₹2.17 trillion, up 27.2%, on a weak base; refunds more than doubled to ₹38,865 crore."
      },
      {
        "title": "Manufacturing PMI rises to 9-month high of 55.7 in Nov on strong orders",
        "source": "Business Standard",
        "url": "https://www.business-standard.com/economy/news/india-manufacturing-pmi-november-2026-orders-output-hiring-126120100230_1.html",
        "img": "https://bsmedia.business-standard.com/_media/bs/img/article/2025-07/01/thumb/featurecrop/1200X628/1751393402-6509.jpg",
        "why": "New orders grew fastest since February while input cost inflation slowed to an 11-month low."
      },
      {
        "title": "A ₹30,250 crore IPO? Tata Sons begins talks with banks ahead of December 11 RBI deadline",
        "source": "Business Today",
        "url": "https://www.businesstoday.in/markets/ipo-corner/story/a-rs30250-crore-ipo-tata-sons-begins-talks-with-banks-ahead-of-december-11-rbi-deadline-570568-2026-12-01",
        "img": "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202612/6b0ebeb1dc7ae-on-monday--the-tata-sons-board-approved-the-listing-proposal-by-a-51-vote--with-chairman-n-chandras-013352594-16x9.jpeg",
        "why": "The board approved a listing 5:1; Tata Trusts, holding about 66%, has opposed going public."
      }
    ]
  }
];

const CALENDAR = [
  {
    "day": "Wed 2 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
      }
    ]
  },
  {
    "day": "Thu 3 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
      }
    ]
  },
  {
    "day": "Fri 4 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
      }
    ]
  },
  {
    "day": "Sat 5 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
      }
    ]
  },
  {
    "day": "Sun 6 Dec",
    "items": [
      {
        "time": "9:00 PM",
        "title": "Leave office"
      },
      {
        "time": "10:00 PM",
        "title": "Bedtime: be in bed"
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
    }
  ],
  "note": "Valencia GP (29 Nov): Raul Fernandez (Trackhouse Aprilia) won the finale. At the first 850cc test on 1 Dec, Fabio Quartararo was fastest on his Honda debut, ahead of Fermin Aldeguer and Pedro Acosta.",
  "source": {
    "name": "motogp.com: 2027 pre-season dates",
    "url": "https://www.motogp.com/en/news/2026/09/02/confirmadas-las-fechas-de-la-pretemporada-de-motogp-2027/1088122"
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
    "title": "Phat Planet",
    "artist": "Leftfield",
    "id": "3cR4v4R9tl8vZkOAgqiMQh",
    "why": "From Leftfield's 1999 album Rhythm and Stealth: heavy, rolling UK electronica from the same big-beat era as the Prodigy tracks filling your recent plays."
  },
  "playlist": {
    "name": "Weekly Discovery Mix",
    "url": "https://open.spotify.com/playlist/22x2MMJpxobbJRbLDY42ar",
    "date": "2026-11-30"
  },
  "lately": [
    "The Prodigy",
    "Pink Floyd",
    "Phil Collins",
    "Armin van Buuren",
    "ATB",
    "Pendulum"
  ]
};

const LEARN = {
  "term": "Power vs precision grip (Napier)",
  "body": "In 1956 the anatomist John Napier split prehensile hand movements into two patterns: the power grip, where the object is clamped by the flexed fingers against the palm with the thumb as a buttress, and the precision grip, where it is pinched between the pads of the thumb and fingers. His key point, often missed, is that the intended task rather than the object's shape decides the grip: the same pen is held in power to stab and in precision to write. Later taxonomies (Cutkosky's 1989 grasp hierarchy for robotics is the best known) add hook, lateral (key) and tripod grips, but most still sit on Napier's force-versus-control axis. For a designer this means a handle should be shaped for the dominant task and the transitions between grips, with power zones sized to the closed hand and precision zones placed where the thumb and finger pads can find them without looking. Handle diameter tables help, but they are averages from specific tasks and populations, so test with real users across hand sizes rather than designing for a single 'ideal' number.",
  "diagram": {
    "type": "flow",
    "steps": [
      {
        "label": "Power",
        "note": "Fingers clamp object against palm"
      },
      {
        "label": "Hook",
        "note": "Fingers only, thumb idle: bags, handles"
      },
      {
        "label": "Lateral",
        "note": "Thumb on side of index: key grip"
      },
      {
        "label": "Precision",
        "note": "Thumb and finger pads: fine control",
        "hl": true
      }
    ],
    "caption": "Task, not object shape, decides the grip."
  },
  "source": {
    "name": "Napier (1956), J Bone Joint Surg",
    "url": "https://boneandjoint.org.uk/Article/10.1302/0301-620X.38B4.902/pdf"
  },
  "past": [
    "Developable surfaces and single curvature",
    "Dash-to-axle ratio and stance",
    "Optical correction: designing for the eye",
    "Tolerance stack-up: worst case vs RSS",
    "Fitts's law for physical controls"
  ]
};

const DESIGN = {
  "name": "Western Electric Model 500 telephone",
  "designer": "Henry Dreyfuss (with Bell Labs)",
  "year": "1949",
  "why": "Dreyfuss shaped it around anthropometric study of how people hold a handset and dial, giving the handset a square-section grip and a balanced, low-slung body that would not tip when the cord was pulled. Built for decades of rental use, it became the standard US desk phone and shows ergonomics and durability driving form.",
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/WE500dialphone.jpg?width=1200",
  "imgCredit": {
    "name": "Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:WE500dialphone.jpg"
  },
  "source": {
    "name": "Wikipedia: Model 500 telephone",
    "url": "https://en.wikipedia.org/wiki/Model_500_telephone"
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
      "model": "Honda Alpha EV (global debut)",
      "when": "2 Dec 2026",
      "price": "TBA"
    },
    {
      "model": "JSW Combat PHEV (unveil)",
      "when": "3 Dec 2026 (expected)",
      "price": "TBA"
    },
    {
      "model": "Italjet Dragster 300 (India Bike Week)",
      "when": "4 Dec 2026",
      "price": "TBA"
    },
    {
      "model": "Volkswagen Virtus facelift",
      "when": "11 Dec 2026 (expected)",
      "price": "TBA"
    },
    {
      "model": "Hyundai Ioniq P",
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
    "name": "Autocar India: upcoming cars",
    "url": "https://www.autocarindia.com/upcoming-cars"
  }
};

