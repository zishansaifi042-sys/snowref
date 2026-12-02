/**
 * Snow Ref — Sample Business Catalog (8 Services, 9 Used AC Slots, Testimonials, FAQs)
 */
export const SERVICES_CATALOG = [
  {
    id: "ac-service",
    title: "AC Service & Maintenance",
    shortTitle: "AC Service",
    category: "maintenance",
    badge: "Most Popular",
    price: 599,
    unitLabel: "per AC unit",
    duration: "45 – 60 mins",
    warranty: "30-Day Cooling Warranty",
    rating: "4.9",
    bookings: "1.4k+",
    image: "/assets/images/service-ac-service.jpg",
    shortDesc:
      "Deep Foam & High-Pressure Power Jet cleaning for Split & Window ACs using a mess-free waterproof jacket.",
    fullDesc:
      "Restore peak cooling efficiency and lower electricity bills with our complete preventive AC maintenance service. We protect your walls with a heavy-duty service jacket, deep-clean indoor coils, blower blades, drain line, and outdoor condenser fins.",
    included: [
      "Foam & High-Pressure Power Jet wash for evaporator & condenser coils",
      "Anti-bacterial filter, blower wheel & drain tray sanitization",
      "Drain pipe pressure flushing to stop indoor water dripping",
      "Airflow velocity, grill temperature & compressor amp check"
    ],
    process: [
      "Pre-service cooling & electrical inspection",
      "Protective jacket mounting + Foam & Power Jet deep clean",
      "Final airflow, pressure & leak-free testing"
    ]
  },
  {
    id: "ac-installation",
    title: "AC Installation & Uninstallation",
    shortTitle: "AC Installation",
    category: "installation",
    badge: "Laser-Leveled",
    price: 1499,
    unitLabel: "per split / window unit",
    duration: "90 – 120 mins",
    warranty: "60-Day Fitment Warranty",
    rating: "4.9",
    bookings: "860+",
    image: "/assets/images/service-ac-installation.jpg",
    shortDesc:
      "Precision Split & Window AC installation, shifting, wall core cutting, vacuuming, and leak-proof flaring.",
    fullDesc:
      "Proper installation determines 70% of your AC's lifespan and cooling output. Our technicians mount indoor and outdoor units with laser leveling, precision torque flaring, and vacuum pump purging before releasing refrigerant.",
    included: [
      "Laser-leveled indoor backplate & heavy-duty outdoor stand mounting",
      "Neat wall core drilling & insulated copper/drain pipe routing",
      "Digital torque flare-nut tightening & vacuum pump moisture purge",
      "Post-installation cooling delta & vibration check"
    ],
    process: [
      "Site survey for airflow & optimal outdoor condenser clearance",
      "Bracket mounting, precision flaring & electrical termination",
      "Vacuum test & full cooling performance commissioning"
    ]
  },
  {
    id: "ac-piping",
    title: "AC Copper & Drain Piping",
    shortTitle: "AC Piping",
    category: "piping",
    badge: "Heavy-Gauge Copper",
    price: 380,
    unitLabel: "per feet",
    duration: "1.5 – 3 hrs",
    warranty: "1-Year Joint Warranty",
    rating: "4.8",
    bookings: "410+",
    image: "/assets/images/service-ac-piping.jpg",
    shortDesc:
      "Concealed or surface heavy-gauge copper refrigerant piping, nitrile foam insulation & rigid PVC drain lines.",
    fullDesc:
      "Built for under-construction homes, renovations, offices, and long-run AC setups. We supply 100% pure 22/24-gauge seamless copper tubing with closed-cell insulation, brazed joints, and nitrogen pressure testing.",
    included: [
      "Pure 22/24-gauge thick copper liquid & suction lines",
      "UV-resistant closed-cell nitrile insulation + communication cable",
      "Slope-verified rigid PVC drainage line with zero backflow",
      "350 PSI dry-nitrogen pressure hold test for concealed safety"
    ],
    process: [
      "Route measurement & concealed wall chasing or casing layout",
      "Insulated copper bending, brazing & drain pipe gradient setup",
      "Nitrogen pressure sealing test & end capping"
    ]
  },
  {
    id: "ac-amc",
    title: "AC AMC (Annual Maintenance)",
    shortTitle: "AC AMC",
    category: "maintenance",
    badge: "Best Value",
    price: 2999,
    unitLabel: "per AC / 12 months",
    duration: "Year-Round Cover",
    warranty: "Priority Breakdown Cover",
    rating: "4.9",
    bookings: "620+",
    image: "/assets/images/service-ac-amc.jpg",
    shortDesc:
      "Annual Preventive Maintenance Contract for homes, offices & clinics with scheduled jet washes and zero visit fees.",
    fullDesc:
      "Stay worry-free across peak summer heatwaves. Our Annual Maintenance Contract keeps your units running quietly and efficiently with scheduled seasonal servicing, zero inspection charges on breakdowns, and priority dispatch.",
    included: [
      "2 scheduled Foam & Power Jet deep services (Pre-Summer & Post-Monsoon)",
      "1 comprehensive off-season coil & electrical health checkup",
      "Zero visiting / inspection fees on unlimited breakdown calls",
      "Priority same-day technician dispatch & 15% off genuine spares"
    ],
    process: [
      "Initial baseline diagnostic & asset tagging per AC unit",
      "Automated seasonal service reminders & scheduled visits",
      "Priority emergency & breakdown ticket support all year"
    ]
  },
  {
    id: "ac-repair",
    title: "AC Repair & Gas Refill",
    shortTitle: "AC Repair",
    category: "repair",
    badge: "90-Day Warranty",
    price: 499,
    unitLabel: "inspection (adjusted in bill)",
    duration: "45 – 90 mins",
    warranty: "90-Day Repair Warranty",
    rating: "4.8",
    bookings: "1.9k+",
    image: "/assets/images/service-ac-repair.jpg",
    shortDesc:
      "Fast root-cause diagnosis for low cooling, water leakage, ice buildup, noise & R32/R410A/R22 gas refills.",
    fullDesc:
      "No guesswork or unnecessary gas top-ups. We pinpoint the exact electrical or refrigeration fault using digital manifold gauges and clamp meters, repair leaks properly, and restore factory-grade cooling.",
    included: [
      "Complete root-cause diagnosis (inspection fee adjusted in final repair)",
      "Nitrogen leak testing, brazing & vacuuming before R32/R410A/R22 refill",
      "Capacitor, fan motor, sensor, contactor & compressor troubleshooting",
      "Indoor water leak & frozen evaporator coil resolution"
    ],
    process: [
      "Digital pressure, superheat & electrical load diagnostics",
      "Upfront transparent quote approval before any repair",
      "Genuine spare fitment & 20-minute cooling stability test"
    ]
  },
  {
    id: "pcb-repair",
    title: "AC PCB Board Repair",
    shortTitle: "PCB Repair",
    category: "repair",
    badge: "Inverter Lab",
    price: 1499,
    unitLabel: "starting repair",
    duration: "Same-Day / Lab Bench",
    warranty: "90-Day Board Warranty",
    rating: "4.9",
    bookings: "530+",
    image: "/assets/images/service-pcb-repair.jpg",
    shortDesc:
      "Component-level Inverter & Non-Inverter indoor/outdoor PCB repair — save up to 70% over full board replacement.",
    fullDesc:
      "Instead of paying hefty prices for a brand-new OEM board, our electronics bench repairs burnt IPM modules, SMPS ICs, relays, optocouplers, communication circuits, and error codes (E1, E5, F0, CH, U4) across all major brands.",
    included: [
      "Inverter & Non-Inverter indoor/outdoor PCB component-level repair",
      "IPM, IGBT, bridge rectifier, SMPS, relay & sensor circuit restoration",
      "Communication error & voltage-surge damage recovery",
      "Full load-bench stress testing before re-mounting on your AC"
    ],
    process: [
      "On-site error code check & safe PCB removal",
      "Precision component repair & conformal moisture coating",
      "Bench load testing + live AC re-commissioning"
    ]
  },
  {
    id: "emergency-service",
    title: "24×7 Emergency Night Service",
    shortTitle: "Night Emergency",
    category: "emergency",
    badge: "45-Min Rapid",
    price: 799,
    unitLabel: "urgent night / weekend visit",
    duration: "24×7 Priority Dispatch",
    warranty: "Instant Safe Fix",
    rating: "5.0",
    bookings: "390+",
    image: "/assets/images/service-emergency.jpg",
    shortDesc:
      "Late-night, holiday & weekend emergency AC dispatch for sudden cooling failure, tripping MCB, sparking or water flooding.",
    fullDesc:
      "AC broke down at 1 AM in peak heat, or water is pouring onto electrical sockets? Our dedicated night & weekend mobile van carries critical capacitors, sensors, contactors, and safety gear to restore cooling fast.",
    included: [
      "Rapid late-night & weekend dispatch (10:00 PM – 7:00 AM priority)",
      "Immediate isolation of tripping breakers, burnt wires & water flooding",
      "Emergency restart for critical bedrooms, infants, elders & server rooms",
      "Van-stocked universal relays, capacitors, thermistors & refrigerants"
    ],
    process: [
      "Instant phone / WhatsApp emergency triage & live ETA",
      "On-site safety isolation & urgent fault stabilization",
      "Immediate cooling restoration or priority next-day follow-up"
    ]
  },
  {
    id: "lpg-gas-piping",
    title: "LPG Gas Pipe Supply & Fitting",
    shortTitle: "LPG Gas Pipe",
    category: "piping",
    badge: "Safety Certified",
    price: 350,
    unitLabel: "per feet with accessories",
    duration: "60 – 90 mins",
    warranty: "1-Year Leak-Proof Cover",
    rating: "4.9",
    bookings: "340+",
    image: "/assets/images/service-lpg-piping.jpg",
    shortDesc:
      "Safe, pressure-tested copper & armored LPG gas pipeline installation with brass valves for homes, cafés & kitchens.",
    fullDesc:
      "Move bulky LPG cylinders out to a ventilated balcony or utility bank safely. We install thick seamless copper / Suraksha-grade LPG lines with heavy brass ball valves, regulators, and multi-point pressure leak certification.",
    included: [
      "High-grade seamless copper / armored flexible LPG piping",
      "Heavy brass shut-off isolation valves & dual-clamp flare fittings",
      "Multi-cylinder manifold & commercial kitchen burner connection",
      "Manometer pressure-drop & soap-solution leak certification"
    ],
    process: [
      "Kitchen & cylinder-bank safety route planning",
      "Clamped copper / GI pipe routing with brass valve fitment",
      "Pressure hold & leak-detection sign-off"
    ]
  }
];

/**
 * Certified Second-Hand Used ACs Inventory
 * Drop photos inside `public/assets/used-ac/` and list paths in `images: []`,
 * or upload directly in the browser via Owner Mode.
 */
export const USED_ACS_CATALOG = [
  {
    id: "used-ac-01",
    slotNumber: 1,
    slotCode: "Grade A+",
    title: "1.5 Ton 5-Star Inverter Split AC",
    brand: "Daikin / LG",
    price: 24500,
    originalPrice: 48990,
    category: "split-inverter",
    images: ["/assets/used-ac/used-ac-01.jpg"],
    photoSlots: ["Front Indoor View", "Cooling Coil & Fins", "Outdoor Condenser", "Remote & Rating Label"],
    shortDesc:
      "Refurbished 1.5 Ton inverter split unit — 100% copper condenser, tested for deep chill & whisper-quiet airflow.",
    specs: {
      capacity: "1.5 Ton (18,000 BTU)",
      type: "Inverter Split AC",
      starRating: "5 Star ISEER",
      coilMaterial: "100% Pure Copper",
      refrigerant: "R32 Eco-Friendly",
      age: "~2 Years",
      condition: "Grade A+ Certified",
      warranty: "3 Months Snow Ref Warranty",
      coolingTest: "7.8°C Grill Temp Verified"
    },
    highlights: [
      "Nitrogen leak tested & fresh vacuum gas charge",
      "Foam & power-jet deep sanitized inside out",
      "Original remote & wall mounting plate included",
      "Optional same-day installation by Snow Ref team"
    ]
  },
  {
    id: "used-ac-02",
    slotNumber: 2,
    slotCode: "Grade A",
    title: "1.5 Ton 3-Star Split AC (Copper)",
    brand: "Voltas / Blue Star",
    price: 19800,
    originalPrice: 38500,
    category: "split-standard",
    images: ["/assets/used-ac/used-ac-02.jpg"],
    photoSlots: ["Front Indoor View", "Cooling Coil & Fins", "Outdoor Condenser", "Remote & Rating Label"],
    shortDesc:
      "Heavy-duty tropical compressor split AC ideal for master bedrooms and living rooms in peak Rajasthan summers.",
    specs: {
      capacity: "1.5 Ton",
      type: "Fixed-Speed Split AC",
      starRating: "3 Star",
      coilMaterial: "100% Pure Copper",
      refrigerant: "R32 / R410A",
      age: "~2.5 Years",
      condition: "Grade A Inspected",
      warranty: "3 Months Snow Ref Warranty",
      coolingTest: "8.2°C Grill Temp Verified"
    },
    highlights: [
      "High-ambient tropical compressor tested at peak load",
      "Zero coil corrosion with fresh anti-rust coating",
      "Includes indoor unit, outdoor condenser & remote",
      "3-month Snow Ref service & compressor backup"
    ]
  },
  {
    id: "used-ac-03",
    slotNumber: 3,
    slotCode: "Grade A+",
    title: "1.0 Ton Inverter Split AC (Compact)",
    brand: "Hitachi / Panasonic",
    price: 18500,
    originalPrice: 35990,
    category: "split-inverter",
    images: ["/assets/used-ac/used-ac-03.jpg"],
    photoSlots: ["Front Indoor View", "Cooling Coil & Fins", "Outdoor Condenser", "Remote & Rating Label"],
    shortDesc:
      "Energy-saving 1.0 Ton inverter split AC perfect for guest rooms, study rooms, and compact studios up to 120 sq. ft.",
    specs: {
      capacity: "1.0 Ton",
      type: "Inverter Split AC",
      starRating: "4 Star",
      coilMaterial: "100% Pure Copper",
      refrigerant: "R32",
      age: "~2 Years",
      condition: "Grade A+ Certified",
      warranty: "3 Months Snow Ref Warranty",
      coolingTest: "8.0°C Grill Temp Verified"
    },
    highlights: [
      "Ultra-low power consumption inverter PCB tested",
      "Silent blower bearing & balanced fan assembly",
      "Complete chemical & jet-pump cleaning completed",
      "Ideal for rented flats and bedrooms"
    ]
  },
  {
    id: "used-ac-04",
    slotNumber: 4,
    slotCode: "Grade A",
    title: "1.5 Ton Heavy-Duty Window AC",
    brand: "O General / Carrier",
    price: 15900,
    originalPrice: 31000,
    category: "window",
    images: ["/assets/used-ac/used-ac-04.jpg"],
    photoSlots: ["Front Louver Grill", "Side & Chassis Body", "Rear Condenser Fins", "Control Panel & Remote"],
    shortDesc:
      "Plug-and-cool 1.5 Ton window AC with powerful rotary compressor and rapid throw — zero copper piping cost needed.",
    specs: {
      capacity: "1.5 Ton",
      type: "Window AC",
      starRating: "3 Star",
      coilMaterial: "100% Pure Copper",
      refrigerant: "R32",
      age: "~2.5 Years",
      condition: "Grade A Tested",
      warranty: "3 Months Snow Ref Warranty",
      coolingTest: "7.9°C Grill Temp Verified"
    },
    highlights: [
      "Quick window slot fitment without long copper piping",
      "Deep-cleaned chassis, fan shroud & drain pan",
      "Smooth digital display & remote control verified",
      "Tested continuously for 4 hours on workshop rig"
    ]
  },
  {
    id: "used-ac-05",
    slotNumber: 5,
    slotCode: "Commercial",
    title: "2.0 Ton Commercial / Hall Split AC",
    brand: "Mitsubishi / O General",
    price: 29500,
    originalPrice: 56000,
    category: "split-heavy",
    images: ["/assets/used-ac/used-ac-05.jpg"],
    photoSlots: ["Front Indoor View", "Blower & Coil View", "Heavy Outdoor Unit", "Spec Sticker & Remote"],
    shortDesc:
      "High-airflow 2.0 Ton split AC engineered for large halls, showrooms, clinics, and office conference rooms.",
    specs: {
      capacity: "2.0 Ton (24,000 BTU)",
      type: "Heavy-Duty Split AC",
      starRating: "3 / 4 Star",
      coilMaterial: "Heavy Copper Coil",
      refrigerant: "R410A / R32",
      age: "~2.5 Years",
      condition: "Commercial Grade A",
      warranty: "3 Months Snow Ref Warranty",
      coolingTest: "7.5°C Long-Throw Verified"
    },
    highlights: [
      "Long-distance air throw up to 45 feet",
      "Heavy-duty outdoor condenser with dual fan support",
      "Amp draw & high-pressure cutoff safety verified",
      "Delivery & commercial installation support available"
    ]
  },
  {
    id: "used-ac-06",
    slotNumber: 6,
    slotCode: "Grade A+",
    title: "1.5 Ton Hot & Cold Inverter Split AC",
    brand: "LG / Voltas",
    price: 26000,
    originalPrice: 51500,
    category: "split-inverter",
    images: ["/assets/used-ac/used-ac-06.jpg"],
    photoSlots: ["Front Display Panel", "Indoor Coil View", "Outdoor Condenser", "Heating Mode & Remote"],
    shortDesc:
      "All-season 1.5 Ton Hot & Cold reverse-cycle split AC providing crisp summer cooling and cozy winter heating.",
    specs: {
      capacity: "1.5 Ton",
      type: "Hot & Cold Inverter Split",
      starRating: "4 Star",
      coilMaterial: "100% Pure Copper",
      refrigerant: "R32",
      age: "~2 Years",
      condition: "Grade A+ Certified",
      warranty: "3 Months Snow Ref Warranty",
      coolingTest: "Cooling 8°C / Heating 44°C"
    },
    highlights: [
      "4-way reversing valve tested in both Cool & Heat modes",
      "Safe winter room heating without oxygen depletion",
      "Fresh foam-jet clean & anti-fungal filter coat",
      "Ideal for families with kids & senior citizens"
    ]
  },
  {
    id: "used-ac-07",
    slotNumber: 7,
    slotCode: "Budget Pick",
    title: "1.0 Ton Window AC (Budget Pick)",
    brand: "Blue Star / Godrej",
    price: 13500,
    originalPrice: 26500,
    category: "window",
    images: ["/assets/used-ac/used-ac-07.jpg"],
    photoSlots: ["Front Panel View", "Chassis & Filter", "Rear Condenser Coil", "Remote & Wiring"],
    shortDesc:
      "Budget-friendly 1.0 Ton refurbished window AC — thoroughly serviced, leak-checked, and ideal for small rooms or shops.",
    specs: {
      capacity: "1.0 Ton",
      type: "Window AC",
      starRating: "3 Star",
      coilMaterial: "Copper Condenser",
      refrigerant: "R32",
      age: "~3 Years",
      condition: "Grade A Inspected",
      warranty: "3 Months Snow Ref Warranty",
      coolingTest: "8.4°C Grill Temp Verified"
    },
    highlights: [
      "Most affordable certified cooling option in inventory",
      "New capacitor & freshly greased fan motor bearings",
      "No hidden piping expense for window installation",
      "Tested for zero water drip & smooth thermostat cutoff"
    ]
  },
  {
    id: "used-ac-08",
    slotNumber: 8,
    slotCode: "Mint A+",
    title: "1.5 Ton Dual-Inverter Split AC",
    brand: "LG / Samsung",
    price: 23900,
    originalPrice: 46000,
    category: "split-inverter",
    images: ["/assets/used-ac/used-ac-08.jpg"],
    photoSlots: ["Indoor Unit Front", "Evaporator Coil", "Outdoor Inverter Unit", "Convertible Remote"],
    shortDesc:
      "Convertible Dual-Inverter 1.5 Ton Split AC with quiet night sleep mode and stabilizer-free voltage range.",
    specs: {
      capacity: "1.5 Ton (Convertible)",
      type: "Dual-Inverter Split AC",
      starRating: "5 Star",
      coilMaterial: "100% Copper (Ocean Black Fin)",
      refrigerant: "R32",
      age: "~1.5 Years",
      condition: "Mint Grade A+",
      warranty: "3 Months Snow Ref Warranty",
      coolingTest: "7.6°C Grill Temp Verified"
    },
    highlights: [
      "Dual-rotary inverter lowers noise & electricity bills",
      "Convertible tonnage modes (40% / 60% / 80% / 100%)",
      "PCB bench-checked with fresh moisture protection",
      "Includes mounting bracket kit & remote"
    ]
  },
  {
    id: "used-ac-09",
    slotNumber: 9,
    slotCode: "Grade A",
    title: "2.0 Ton Non-Inverter Heavy Split AC",
    brand: "Carrier / Lloyd",
    price: 25500,
    originalPrice: 49000,
    category: "split-heavy",
    images: ["/assets/used-ac/used-ac-09.jpg"],
    photoSlots: ["Front Indoor View", "Coil & Blower", "Outdoor Condenser", "Model Plate & Remote"],
    shortDesc:
      "Robust 2.0 Ton fixed-speed split AC built for extreme 50°C ambient heat with fast pull-down cooling and easy servicing.",
    specs: {
      capacity: "2.0 Ton",
      type: "Fixed-Speed Split AC",
      starRating: "3 Star",
      coilMaterial: "100% Thick Copper",
      refrigerant: "R32 / R410A",
      age: "~2.5 Years",
      condition: "Grade A Certified",
      warranty: "3 Months Snow Ref Warranty",
      coolingTest: "7.7°C High-Ambient Verified"
    },
    highlights: [
      "Rugged non-inverter electrical architecture — low upkeep",
      "Ideal for shops, salons, cafés & top-floor rooms",
      "Fresh refrigerant pressure check & jet clean done",
      "3-month workshop warranty & doorstep fitting available"
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: "Rajesh Sharma",
    area: "Malviya Nagar",
    service: "AC Service + PCB Repair",
    quote:
      "My inverter split AC stopped cooling at 11 PM with an E5 error. Snow Ref arrived the same night, fixed the PCB instead of forcing an expensive replacement, and cooled the room in an hour."
  },
  {
    name: "Priya Agarwal",
    area: "Vaishali Nagar",
    service: "Concealed AC Piping & Installation",
    quote:
      "Booked them for 3 new split AC installations and concealed copper piping during our flat renovation. Neat laser alignment, nitrogen pressure tested, zero mess left behind."
  },
  {
    name: "Vikram Rathore",
    area: "Mansarovar",
    service: "Refurbished 1.5T AC + AMC",
    quote:
      "Bought a certified second-hand 1.5 Ton AC for our guest room and took their AMC plan. Looks fresh, chills fast, and their weekend callback follow-up was genuinely helpful."
  }
];

export const SERVICE_AREAS = [
  "Malviya Nagar",
  "Vaishali Nagar",
  "Mansarovar",
  "Tonk Road",
  "C-Scheme",
  "Raja Park",
  "Jagatpura",
  "Bani Park",
  "Sodala",
  "Jhotwara",
  "Vidhyadhar Nagar",
  "Pratap Nagar"
];

export const FAQS = [
  {
    q: "How does your form & cart booking save queries for weekend follow-up?",
    a: "Every service cart order, home callback request, and contact query is instantly assigned a Ticket ID and saved securely in the Snow Ref Inquiry Log so our team can call you back immediately or over the weekend, plus send a direct WhatsApp summary."
  },
  {
    q: "Are there any hidden charges after booking AC Service or Repair?",
    a: "No. Routine Foam & Power Jet AC Service has a transparent rate. For repairs, our inspection fee covers root-cause diagnosis and is adjusted into your final bill once you approve the upfront repair estimate."
  },
  {
    q: "Do your second-hand (used) ACs come with testing and warranty?",
    a: "Yes. Every pre-owned AC passes a 4-hour cooling test, nitrogen leak test, pure copper coil verification, and deep jet sanitization, backed by our 3-month Snow Ref workshop & service warranty."
  },
  {
    q: "Do you attend emergency calls at night and on weekends?",
    a: "Yes! Our 24×7 Emergency Night Service team operates late nights, Sundays, and holidays for urgent no-cooling breakdowns, water leakage over electricals, or tripping breakers."
  }
];
