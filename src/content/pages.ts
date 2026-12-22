import type { ContentPage } from "@/types";
import { aboutOverview } from "./about";

/** Inner pages for About, Capabilities and Resources, built from content blocks. */
export const contentPages: ContentPage[] = [
  /* ------------------------------ About ------------------------------ */
  {
    slug: "company-profile",
    section: "about",
    kicker: "Company Profile",
    title: "Polyene General Industries",
    intro:
      "Established in 1958, Polyene General Industries Private Limited makes and supplies blow-moulded plastic products from its plant in Guindy, Chennai.",
    blocks: [
      {
        type: "text",
        heading: "Profile",
        body: [
          "Established in 1958, Polyene General Industries Private Limited makes and supplies a range of blow-moulded products, valued for their quality and robustness. We offer blow-moulded plastic products, jerry cans, plastic barrels and customised products such as stackable jerry cans, chemical storage cans and food containers.",
          "Our products are used across many end-user industries. We offer them in different capacities and make sure they comply with industry standards. Our workforce runs the manufacturing process and checks that every product is quality approved, with no defects or faults.",
          "The quality of our products and our ethical business practices have made us a preferred name with clients such as Indian Railways. Under the guidance of our mentor, Mr\u00a0M.\u00a0Parthasarathy, a pioneer of the Indian blow moulding industry, the company built a strong place in the industry. We hold several patents and design registrations.",
        ],
      },
      ...aboutOverview.filter((b) => b.type === "facts"),
      {
        type: "facts",
        heading: "Factsheet",
        items: [
          { label: "Nature of business", value: "Manufacturer" },
          { label: "Additional business", value: "Factory and manufacturing, wholesale, retail" },
          { label: "Company CEO", value: "M.\u00a0Narayan" },
          { label: "Industry", value: "Plastic carboys and containers" },
          { label: "Key customers", value: "Sun Brast, Maagrita Exports Ltd., Karuturi Global, Sun Frost" },
          { label: "Registered address", value: "No. A-11 & A-12, T.V.K. Industrial Estate, Guindy, Chennai 600 032, Tamil Nadu" },
          { label: "Total employees", value: "11 to 25 people" },
          { label: "Annual turnover", value: "INR 1.5 to 5 crore" },
          { label: "Legal status", value: "Limited company" },
          { label: "Proprietor", value: "Mr\u00a0M.\u00a0Parthasarathy" },
          { label: "Partners (GST)", value: "Mudumbai Narayan, Geetha Narayan, Padmanabhan Rangachar Cattan Coletore" },
          { label: "Awards", value: "Plasticon Award in 2005, 2009 and 2012" },
          { label: "Premises", value: "16,298 sq ft, permanent building, urban location" },
          { label: "Payment modes", value: "Cash, cheque" },
          { label: "Shipment modes", value: "Air, cargo, road, sea" },
        ],
      },
      {
        type: "list",
        heading: "What sets us apart",
        columns: 2,
        items: [
          "Experienced R&D department",
          "Good financial position and TQM",
          "Large product line",
          "Large production capacity",
          "In-house quality measures and testing facilities",
          "After-sales support and user manuals",
        ],
      },
      {
        type: "list",
        heading: "Why our products last",
        columns: 2,
        items: [
          "Optimum performance",
          "Sturdy construction",
          "Dimensional accuracy",
          "Environment friendly",
          "Corrosion proof",
          "Leak proof",
          "Inert to chemicals",
          "Long service life",
        ],
      },
      {
        type: "list",
        heading: "Our ethics",
        columns: 2,
        items: [
          "Superior quality products",
          "Wide industry experience",
          "Customisation facility",
          "Timely delivery",
          "Latest manufacturing technology",
          "Safe packaging and transportation",
        ],
      },
      {
        type: "list",
        heading: "Our team",
        columns: 2,
        items: ["Engineers", "Technicians", "Plastic experts", "Designers", "Quality analysts", "Project coordinators"],
      },
      {
        type: "text",
        heading: "Our vision",
        body: [
          "Polyene will lead in innovation of plastic applications using extrusion blow moulding for industries such as construction, infrastructure, water and energy. We call this POLYVATION, and it leads to POLYVT25, our goal of INR 20 crore in sales turnover.",
        ],
      },
      {
        type: "text",
        heading: "Our mission",
        body: [
          "To lead the South India market for the Polychute system, and to be among the top three suppliers of the Polychute system in Asia.",
        ],
      },
      { type: "placeholder", heading: "Vision and mission targets", note: "[CLIENT TO CONFIRM: the current site's dated targets (INR 20 crore turnover by 31 March 2025; first in South India for Polychute by 31 December 2024; top three in Asia by 31 March 2025) have passed. Please share updated targets.]" },
    ],
  },
  {
    slug: "registration-directors",
    section: "about",
    kicker: "Registration & Directors",
    title: "Registration and directors",
    intro: "Statutory details of Polyene General Industries Private Limited, an unlisted private company limited by shares.",
    blocks: [
      {
        type: "facts",
        heading: "Company highlights",
        items: [
          { label: "Company CIN", value: "U25200TN1973PTC006331" },
          { label: "Registered office", value: "11-A, Industrial Estate, Guindy, Chennai 600 032, Tamil Nadu" },
          { label: "Category", value: "Company limited by shares" },
          { label: "Company type", value: "Unlisted private" },
          { label: "Incorporation date", value: "29 March 1973" },
          { label: "Company status", value: "Active" },
          { label: "Directors", value: "4 current" },
          { label: "Paid-up capital", value: "INR 22,50,000" },
          { label: "Open charges", value: "Nil" },
          { label: "Last AGM date (as listed)", value: "30 September 2018" },
          { label: "Balance sheet date (as listed)", value: "31 March 2018" },
        ],
      },
      {
        type: "facts",
        heading: "Statutory profile",
        items: [
          { label: "GST number", value: "33AABCP6267C1ZO" },
          { label: "GST registration date", value: "1 July 2017" },
          { label: "Import Export Code (IEC)", value: "0488011485" },
          { label: "SSI registration number", value: "0900123" },
          { label: "Banker", value: "Standard Chartered Bank" },
        ],
      },
      {
        type: "facts",
        heading: "Directors",
        items: [
          { label: "Managing Director", value: "Mr\u00a0M.\u00a0Narayan" },
          { label: "Address", value: "A-11, A-12, Industrial Estate, Guindy, Chennai 600 032, Tamil Nadu" },
        ],
      },
      { type: "placeholder", note: "[CLIENT TO CONFIRM: names of the other three directors, and the latest AGM and balance sheet dates]" },
    ],
  },
  {
    slug: "corporate-video",
    section: "about",
    kicker: "Corporate Video",
    title: "Polyene on film",
    intro: "Our corporate video, from the Polyene Group channel.",
    blocks: [
      { type: "video", youtubeId: "SrAly1F9m00", title: "Polyene corporate video", caption: "Corporate video, Polyene Group" },
      { type: "video", heading: "Product video", youtubeId: "LU4qIRWLFlg", title: "Jerry Cans by Polyene General Industries Private Limited, Chennai", caption: "Jerry cans by Polyene General Industries" },
    ],
  },

  {
    slug: "our-legacy",
    section: "about",
    kicker: "Our Legacy",
    title: "Moulding plastics in Chennai since 1958",
    intro:
      "More than 60 years of firsts: from blown film and water pots to railway chutes, floating pumps and debris chutes for India's tallest building sites.",
    blocks: [
      { type: "timeline" },
      {
        type: "text",
        heading: "The full story",
        body: [
          "1950s: Polyene was set up in 1958 and began with extrusion blown film: LDPE bags and liners for packing fertilisers, chemicals and tobacco.",
          "1960s: The company set up an extrusion plant for LDPE and HDPE pipes from 12 mm to 75 mm in diameter, and introduced blow-moulded plastic pots to replace the heavier metal pots used to carry water.",
          "1970s: Polyene became a private limited company. Containers from 1 L to 20 L, and later up to 100 L, were used to pack acids, corrosive chemicals, pharmaceuticals and foods such as edible oil. The 12 mm to 75 mm pipes became the basis for low-cost drip irrigation systems in South India.",
          "1980s: Large blow-moulded containers of 200 L to 240 L came to market. Polyene introduced food-grade HMHDPE barrels (225 L and 240 L) in Sri Lanka and became the first maker of food-grade open barrels in South India. It also replaced costly, corrosion-prone metal chutes in Indian Railways coaches with all-plastic HMHDPE lavatory chutes, which are still the standard.",
          "1990s: Under a World Bank scheme, Polyene introduced solar-powered floating pump systems mounted on specially designed HMHDPE floats. More than 20 of these systems are still working in farmers' wells in Andhra Pradesh, Karnataka and Tamil Nadu, and the work won the Plasticon Award in 2005.",
          "2000s onward: Floating platform arrangements that make surface-mounted farm pump sets and solar installations more efficient were a finalist at the World Bank Development Marketplace in Washington DC (2006) and the India Development Marketplace in New Delhi (2007), won the L-RAMP Award in 2007 and the Plasticon Award 2009 for innovation in agriculture. The Polychute debris evacuation system for high-rise buildings followed, recognised by the Plasticon Awards for innovation in infrastructure.",
          "Polyene's projects have been appreciated by the World Bank and Winrock International. Contractors including L&T Construction, Shapoorji Pallonji, Ahluwalia Contracts (India), Mani Group, Arabian Construction Company and Sobha Developers have used the Polychute system on residential towers, commercial buildings, malls, airports, hotels and IT parks.",
        ],
      },
      { type: "placeholder", note: "[CLIENT TO PROVIDE: archive photos for each decade]" },
    ],
  },
  {
    slug: "founders-people",
    section: "about",
    kicker: "Founders & People",
    title: "The people behind Polyene",
    intro: "A family-run engineering company, led today by Managing Director M.\u00a0Narayan.",
    blocks: [
      {
        type: "facts",
        heading: "Founder",
        items: [
          { label: "Name", value: "Late Mr\u00a0M.\u00a0Parthasarathy (1924 to 2014)" },
          { label: "Education", value: "B.E. (Mechanical), 1949" },
          { label: "Fellowships", value: "Fellow, Institution of Engineers (India), 1972. Fellow, Institute of Materials, London, 1977" },
          { label: "Recognition", value: "Lifetime Achievement Award, 2010" },
        ],
      },
      {
        type: "facts",
        heading: "Leadership",
        items: [{ label: "Managing Director", value: "Mr\u00a0M.\u00a0Narayan, Chairman, IPI Chennai Chapter" }],
      },
      {
        type: "text",
        heading: "About our founder",
        body: [
          "The late M.\u00a0Parthasarathy (1924 to 2014) was a pioneer of blow moulding in India and Polyene's mentor for more than five decades.",
          "As an expert in water management and irrigation for UNIDO, he took on short assignments in developing countries nearly ten times, with work that benefited Egypt, Ethiopia, Zimbabwe, Nigeria, Rwanda, Mauritius and Mexico. As an expert on plastics in agriculture, he presented papers in Guadalajara (Mexico), at the Deutsches Kunststoff-Institut in Darmstadt (West Germany), and at International Plasticulture Congresses in San Diego, Lisbon, Alexandria and Budapest. The French Ministry of Industry invited him to present at the Europlastique Congress in Paris in 1985.",
          "He was a joint founder, promoter and director of Yuken India, a joint venture with Japan making oil hydraulic equipment in Bangalore (1976), and a founder, promoter and director of Wavin India, a joint venture with Holland making PVC pipes and fittings in Chennai, Ghaziabad and Nagpur.",
          "He served on the Indian National Committee for Plastics in Agriculture set up by the Government of India, Ministry of Petroleum and Energy, under Shri\u00a0G.\u00a0V.\u00a0K.\u00a0Rao, chaired for two terms the Plastics and Linoleums Export Promotion Council set up by the Ministry of Commerce, was President and Vice President of the founding board of the Indian Plastics Institute with J.\u00a0R.\u00a0Shah, and was the first Chairman of the IPI Chennai Chapter in the 1980s. He was a member of the Governing Council of CIPET, Chennai, a joint project of the Government of India and UNIDO, and an external examiner for the M.Tech. in High Polymers at IIT Madras.",
          "He pioneered simple, adapted drip irrigation systems with locally made components, which benefited India, Sri Lanka, Egypt and Pakistan, and remained Emeritus Chairman and technical consultant to Polyene and a few other small industries.",
        ],
      },
      {
        type: "facts",
        heading: "Founder's qualifications and awards",
        items: [
          { label: "B.E. (Mechanical)", value: "1949, University College of Engineering, Bangalore" },
          { label: "F.I.E. (India)", value: "1972, Fellow, Institution of Engineers (India)" },
          { label: "F.I.M. (U.K.)", value: "1977, Fellow, Institute of Materials, London" },
          { label: "Sr. M.S.P.E. (U.S.)", value: "1970, Senior Member, Society of Plastics Engineers Inc." },
          { label: "Lifetime Achievement Award", value: "2010, for contribution to the Indian plastics industry" },
          { label: "L-RAMP Award", value: "2007, for innovation, given jointly by the Lemelson Foundation (US) and IIT Madras" },
        ],
      },
      { type: "placeholder", heading: "Photos", note: "[CLIENT TO PROVIDE: founder and leadership portraits]" },
    ],
  },
  {
    slug: "endowment-lecture",
    section: "about",
    kicker: "Endowment Lecture",
    title: "The Polyene Endowment Lecture",
    intro:
      "Held every year since 2015 in memory of founder M.\u00a0Parthasarathy, with the Indian Plastics Institute. Speakers share work on polymers, processing and applications.",
    blocks: [
      {
        type: "list",
        heading: "Recent lectures",
        items: [
          "2025: Blow moulding innovations (Suresh Ananda Rao, ARS Consulting), graphene packaging (Dr\u00a0Sandip Ghosh, Tata Steel) and servo drives for blow moulding machines (Jainul A., Bharat Bijlee)",
          "2024: Plastic floats (Dr\u00a0Srinivasan Chandrasekaran, IIT Madras), weight reduction with PWDS in extrusion blow moulding (Sabarisekaran, Jagmohan Pla-Mach) and \"Blowing Beyond Bottles\" (K.\u00a0C.\u00a0Gurusamy, Sega Plascan Exports)",
          "2023: Trends in blow moulding (CIPET), injection stretch blow moulding (Ganesh PET), sustainable packing (ASB International) and the launch of the Poly Dispenser by M.\u00a0Narayan",
          "2021: Webinar on blow moulding technologies on Founder's Day, 4 July",
          "2020: Webinar on blow moulding technologies on Founder's Day, 4 July",
        ],
      },
      {
        type: "links",
        items: [{ label: "All news and events", href: "/resources/news-events/" }],
      },
      { type: "placeholder", note: "[CLIENT TO PROVIDE: lecture history, past speakers, photos]" },
    ],
  },
  {
    slug: "infrastructure",
    section: "about",
    kicker: "Infrastructure",
    title: "Factory and process",
    intro:
      "Polyene's plant in the T.V.K. Industrial Estate, Guindy, runs extrusion blow moulding machines for products from 1 L up to 1,000 L.",
    blocks: [
      {
        type: "list",
        heading: "Blow moulding capacity",
        columns: 2,
        items: [
          "Machines for 1 L to 5 L products",
          "Machines for 10 L to 30 L products",
          "Machines for 100 L to 200 L products",
          "A machine for products up to 1,000 L",
        ],
      },
      {
        type: "text",
        heading: "Manufacturing facilities",
        body: [
          "Our manufacturing facility lets us make quality products and take on large-scale turnkey projects. The site covers 30,000 sq ft, with 15,000 sq ft built up. Heavy machinery and modern equipment run on a 500 kVA high-tension transformer, with 250 kVA generators for backup.",
        ],
      },
      {
        type: "list",
        heading: "Measuring instruments",
        columns: 2,
        items: ["Vernier callipers in several ranges", "Meter gauge", "Laser thickness gauge", "Weighing balance"],
      },
      {
        type: "text",
        heading: "Warehouse and logistics",
        body: [
          "Finished goods are packed clean and dust-free after moulding. The plant has clear, unobstructed access so that transporters can load and unload materials coming in and going out with ease.",
          "A 15 kWp solar PV installation powers office equipment as a renewable backup, so that customer work is not held up by power cuts.",
        ],
      },
      {
        type: "list",
        heading: "Power and facilities",
        columns: 2,
        items: [
          "500 kVA high-tension transformer",
          "250 kVA backup generator",
          "15 kWp solar PV installation",
          "Clean, dust-free packing and warehouse area",
          "Clear access for loading and unloading",
        ],
      },
      { type: "placeholder", heading: "Plant area", note: "[CLIENT TO CONFIRM: plant area. Current site shows a 30,000 sq ft site with 15,000 sq ft built up, and elsewhere premises of 16,298 sq ft]" },
    ],
  },
  {
    slug: "quality-certifications",
    section: "about",
    kicker: "Quality & Certifications",
    title: "Tested in-house, every batch",
    intro:
      "Quality checks run at every production stage, from resin to finished pack, with an in-house lab and test line.",
    blocks: [
      {
        type: "list",
        heading: "In-house tests",
        columns: 3,
        items: [
          "Leak detection",
          "Hydrostatic pressure",
          "Drop test",
          "Stacking load",
          "Wall thickness profile",
          "Impact test",
          "Leakage and trimming line machine",
        ],
      },
      {
        type: "text",
        heading: "How we check quality",
        body: [
          "Experienced quality analysts make sure every product meets the industry's quality parameters and that each point of our quality assurance policy is followed during manufacture and installation. Random checks and tests run at every production stage, and products go through strict tests in our in-house lab.",
        ],
      },
      {
        type: "list",
        heading: "Lab equipment",
        columns: 2,
        items: [
          "Melt flow index tester",
          "Crystalline melting point analyser",
          "Carbon black content test",
          "Tensile testing machine",
          "Air oven and scientific balance",
          "Mitutoyo digital vernier calliper, digital micrometer and laser thickness gauge",
        ],
      },
      {
        type: "list",
        heading: "Registrations",
        items: [
          "Certificate of Registration, Indian Institute of Packaging",
          "EPR certificate (Extended Producer Responsibility)",
          "LEI (Legal Entity Identifier) certification",
          "3R (Reduce, Reuse, Recycle) certificate from Larsen & Toubro Construction",
          "Satisfaction certificate from Medical Research Foundation (Sankara Nethralaya), Chennai",
          "Indian Plastics Institute certifications, medals and shields",
        ],
      },
      {
        type: "list",
        heading: "Patents and design registrations",
        items: [
          "Patent: plastic floating platform with a self-priming chamber that improves the wire-to-water efficiency of grid-powered surface pump sets in open wells up to 7.5 HP",
          "Design registration: HMHDPE extrusion blow-moulded roof water tank for railway coaches",
          "Design registration: nestable plastic barrel",
          "Design registration: palletisable plastic barrel with flattened sides",
        ],
      },
    ],
  },
  {
    slug: "clients-testimonials",
    section: "about",
    kicker: "Clients & Testimonials",
    title: "Trusted by builders and hospitals",
    intro:
      "Polyene supplies contractors, hospitals and manufacturers across India. These clients have agreed to be named.",
    blocks: [
      { type: "clients" },
      {
        type: "documents",
        heading: "Letters and certificates",
        intro: "Letters from the people we supply, and recognition we have received. Select one to see it full size.",
        items: [
          { src: "/images/about/letters/shapoorji-pallonji-vendor-evaluation-2022.jpg", width: 707, height: 1000, from: "Shapoorji Pallonji & Co.", title: "Vendor performance evaluation, Grade A", year: "2022", alt: "Vendor performance evaluation letter from Shapoorji Pallonji and Co. to Polyene, grade A for October 2021 to March 2022" },
          { src: "/images/about/letters/madras-medical-mission-letter-2017.jpg", width: 644, height: 1000, from: "The Madras Medical Mission", title: "Letter of recommendation, sharps collectors", year: "2017", alt: "Letter of recommendation from The Madras Medical Mission for the monthly supply of sharps collectors" },
          { src: "/images/about/letters/medical-research-foundation-letter-2007.jpg", width: 711, height: 1000, from: "Medical Research Foundation, Sankara Nethralaya", title: "Letter of recommendation, sharps collectors", year: "", alt: "Letter of recommendation from Medical Research Foundation, Sankara Nethralaya, for the monthly supply of sharps collectors" },
          { src: "/images/about/letters/idm-2007-certificate.jpg", width: 1000, height: 798, from: "The World Bank", title: "Finalist, India Development Marketplace", year: "2007", alt: "World Bank certificate naming Polyene a finalist of the India Development Marketplace 2007" },
          { src: "/images/about/letters/development-marketplace-2006-certificate.jpg", width: 1000, height: 801, from: "The World Bank", title: "Certificate of recognition, Development Marketplace", year: "2006", alt: "World Bank Development Marketplace 2006 certificate of recognition for the proposal Enhancing Energy Efficiency in Farmers' Pumpsets" },
        ],
      },
      {
        type: "list",
        heading: "Project sites",
        columns: 2,
        items: [
          "Wipro IT",
          "Hiranandani Fortune City",
          "Mantri Serenity",
          "Prestige Jindal City",
          "PBEL City",
          "HIAL Expansion",
          "Prestige Park Square",
          "Prestige High Fields",
          "Megasoft Salarpuria Satva",
          "Aparna Amaravati One",
        ],
      },
      {
        type: "list",
        heading: "Letters and evaluations",
        items: [
          "Letter of recommendation from L&T Construction for the Polychute debris evacuation system, in use since 2008 with more than 2,000 installations across India",
          "Organisation performance evaluation by Tata Projects for their Mantri Serenity site, Bengaluru",
          "Vendor evaluation report from Shapoorji Pallonji on the Polychute debris evacuation system",
          "Letter of recommendation from Ahluwalia Contracts (India) Limited for the Polychute debris evacuation system",
          "Letter of recommendation from Madras Medical Mission (MMM) Hospital, Chennai, for our sharps collector",
          "Letter of recommendation from Medical Research Foundation (Sankara Nethralaya), Chennai, for our sharps collector",
          "Satisfaction certificate from Medical Research Foundation, Chennai",
        ],
      },
      {
        type: "list",
        heading: "Finalist certificates",
        items: [
          "Selected finalist at the Development Marketplace of the World Bank, Washington DC, 2006, for our floating platform arrangement that improves the efficiency of surface-mounted pump sets for open wells",
          "Selected finalist at the India Development Marketplace of the World Bank, New Delhi, 2007, for the same floating platform arrangement",
        ],
      },
      {
        type: "facts",
        heading: "Ratings and reviews",
        items: [
          { label: "Average rating", value: "4.1 out of 5, from 35 reviews on IndiaMART" },
          { label: "Rating split", value: "5 star 46%, 4 star 26%, 3 star 9%, 2 star 11%, 1 star 8%" },
          { label: "User satisfaction", value: "Response 71%, quality 66%, delivery 66%" },
          { label: "Products reviewed", value: "Plastic jerry cans, water barrels, plastic barrels, HDPE drums, debris chutes, sharps containers" },
        ],
      },
      {
        type: "list",
        heading: "Other customers",
        items: ["Indian Railways", "Sun Brast", "Maagrita Exports", "Karuturi Global", "Sun Frost"],
      },
      { type: "placeholder", heading: "Letter scans", note: "[CLIENT TO PROVIDE: scans of the letters above and client logo files]" },
    ],
  },
  {
    slug: "awards-memberships",
    section: "about",
    kicker: "Awards & Memberships",
    title: "Recognised for innovation",
    intro: "Awards for work in agriculture, water and infrastructure, and active membership of India's plastics bodies.",
    blocks: [
      { type: "awards" },
      {
        type: "list",
        heading: "Memberships and registrations",
        columns: 2,
        items: [
          "All India Plastics Manufacturers Association (AIPMA)",
          "Ambattur Industrial Estate Manufacturers Association (AIEMA)",
          "Plastics Export Promotion Council (PLEXCONCIL)",
          "Tamil Nadu Plastics Manufacturers Association (TAPMA)",
          "Southern India Chamber of Commerce and Industry (SICCI)",
          "Indian Institute of Packaging (IIP), certificate of registration",
          "LEI certification",
          "EPR certification",
          "3R certificate from Larsen & Toubro Construction",
          "Indian Plastics Institute certifications, medals and shields",
        ],
      },
    ],
  },
  {
    slug: "sustainability-epr",
    section: "about",
    kicker: "Sustainability & EPR",
    title: "Built to be reused",
    intro:
      "Polyene holds an EPR certificate and designs products for long service: Polychute systems move from site to site, and HDPE containers can be reused and recycled.",
    blocks: [
      {
        type: "list",
        heading: "What we do today",
        items: [
          "EPR certified under India's plastic waste management rules",
          "Reusable Polychute systems that move from one site to the next",
          "15 kWp solar PV installation at the plant",
        ],
      },
      { type: "placeholder", note: "[CLIENT TO PROVIDE: EPR details, recycling partners, reuse figures]" },
    ],
  },

  /* --------------------------- Capabilities --------------------------- */
  {
    slug: "product-design-development",
    section: "capabilities",
    kicker: "Capabilities",
    title: "Product design & development",
    intro: "From a buyer's brief to a blow-moulded product.",
    blocks: [{ type: "placeholder", note: "[CLIENT TO PROVIDE: design team, tools and process]" }],
  },
  {
    slug: "testing-quality-lab",
    section: "capabilities",
    kicker: "Capabilities",
    title: "Testing & quality lab",
    intro: "In-house testing for every product line.",
    blocks: [{ type: "placeholder", note: "[CLIENT TO PROVIDE: lab set-up, equipment and test standards]" }],
  },
  {
    slug: "pioneered-applications",
    section: "capabilities",
    kicker: "Capabilities",
    title: "Pioneered applications",
    intro: "Applications Polyene developed first. These are part of our history and are not current products.",
    blocks: [
      {
        type: "list",
        items: [
          "1980s: All-plastic HDPE lavatory chutes for Indian Railways, replacing metal chutes",
          "2005: Plastic floating PV pump, Plasticon Award",
          "1970s: Low-cost drip irrigation systems in South India, built on Polyene's 12 mm to 75 mm LDPE and HDPE pipes",
          "1980s: First food-grade open barrels from South India, and food-grade HMHDPE barrels introduced in Sri Lanka",
          "1990s: Solar-powered floating pump systems under a World Bank scheme, more than 20 still working in farmers' wells",
          "2006-07: Floating arrangement for irrigation pump-sets, World Bank Development Marketplace finalist (Washington DC 2006, New Delhi 2007)",
          "2014: \"Jal Vayu\" method of blowing products, Plasticon Awards finalist",
        ],
      },
    ],
  },

  /* ----------------------------- Resources ----------------------------- */
  {
    slug: "product-datasheets",
    section: "resources",
    kicker: "Resources",
    title: "Product datasheets",
    intro: "Technical datasheets for each product line, as PDF.",
    blocks: [{ type: "downloads", filter: "datasheet" }],
  },
  {
    slug: "brochure-catalogue",
    section: "resources",
    kicker: "Resources",
    title: "Brochure & catalogue",
    intro: "The Polyene corporate brochure and full product catalogue.",
    blocks: [{ type: "downloads", filter: "brochure" }],
  },
  {
    slug: "installation-guides",
    section: "resources",
    kicker: "Resources",
    title: "Installation guides",
    intro:
      "General guidance for Polychute and Polyfloat. Our team supports every installation on site.",
    blocks: [
      { type: "downloads", filter: "guide" },
      {
        type: "text",
        heading: "Site support",
        body: [
          "Polychute and Polyfloat systems are installed with guidance from the Polyene team. Contact us before installation to plan the work for your site.",
        ],
      },
    ],
  },
  {
    slug: "faqs",
    section: "resources",
    kicker: "Resources",
    title: "Frequently asked questions",
    intro: "Ordering, delivery, custom sizes and the Poly Dispenser.",
    blocks: [{ type: "faqs" }],
  },
];
