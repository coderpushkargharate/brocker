// Official Maharashtra government land & property portals, shown on /government-portals.
// To show a photo instead of the icon, put the file in /public/images/gov/ and set `image`.

export type GovPortal = {
  name: string;
  mr: string;
  desc: string;
  url: string;
  site: string;
  icon: string;
  category: "Land Records" | "Survey & Maps" | "Registration & Valuation" | "Farmer & Citizen Services";
  image?: string;
};

export const GOV_PORTALS: GovPortal[] = [
  { name: "Digital 7/12 (Digitally Signed)", mr: "डिजिटल सातबारा", desc: "Download digitally signed 7/12, 8A and Ferfar extracts valid for official use.", url: "https://digitalsatbara.mahabhumi.gov.in/DSLR", site: "digitalsatbara.mahabhumi.gov.in", icon: "file", category: "Land Records" },
  { name: "Mahabhulekh – View 7/12 & 8A", mr: "महाभूलेख", desc: "View 7/12 and 8A land records free of cost for information.", url: "https://bhulekh.mahabhumi.gov.in/", site: "bhulekh.mahabhumi.gov.in", icon: "book", category: "Land Records" },
  { name: "Aapli Chawdi", mr: "आपली चावडी", desc: "Check mutation (ferfar) notices and pending entries for your village.", url: "https://digitalsatbara.mahabhumi.gov.in/aaplichawdi/", site: "digitalsatbara.mahabhumi.gov.in", icon: "bell", category: "Land Records" },
  { name: "e-Ferfar", mr: "ई-फेरफार", desc: "Land mutation entries and their processing status.", url: "https://mahabhumi.gov.in/mahabhumilink", site: "mahabhumi.gov.in", icon: "edit", category: "Land Records" },
  { name: "e-Abhilekh", mr: "ई-अभिलेख", desc: "Old land records and archived documents, scanned and searchable.", url: "https://bhumiabhilekh.maharashtra.gov.in/Services", site: "bhumiabhilekh.maharashtra.gov.in", icon: "archive", category: "Land Records" },
  { name: "Property Card", mr: "मालमत्ता पत्रक", desc: "Urban property records (city survey property card).", url: "https://bhumiabhilekh.maharashtra.gov.in/", site: "bhumiabhilekh.maharashtra.gov.in", icon: "building", category: "Land Records" },
  { name: "e-Mojani", mr: "ई-मोजणी", desc: "Apply online for land measurement and track the survey application.", url: "https://emojni.mahabhumi.gov.in/emojni/mojani/pgPublic.aspx", site: "emojni.mahabhumi.gov.in", icon: "ruler", category: "Survey & Maps" },
  { name: "Mahabhunakasha", mr: "महाभूनकाशा", desc: "Village cadastral maps – see plot boundaries by survey / gat number.", url: "https://mahabhunakasha.mahabhumi.gov.in/27/index.html", site: "mahabhunakasha.mahabhumi.gov.in", icon: "map", category: "Survey & Maps" },
  { name: "Bhumi Abhilekh Department", mr: "भूमी अभिलेख विभाग", desc: "Services and information of the Land Records department.", url: "https://bhumiabhilekh.maharashtra.gov.in/", site: "bhumiabhilekh.maharashtra.gov.in", icon: "landmark", category: "Survey & Maps" },
  { name: "Mahapanand", mr: "महापाणंद", desc: "Information and services related to farm roads (panand rasta).", url: "https://mahabhumi.gov.in/mahabhumilink", site: "mahabhumi.gov.in", icon: "route", category: "Survey & Maps" },
  { name: "IGR Maharashtra", mr: "खरेदीखत व दस्त नोंदणी", desc: "Sale deed and document registration – Registration & Stamps department.", url: "https://igrmaharashtra.gov.in/", site: "igrmaharashtra.gov.in", icon: "stamp", category: "Registration & Valuation" },
  { name: "Public Data Entry (PDE)", mr: "दस्त नोंदणी – PDE", desc: "Enter deed details online and book an appointment before registration.", url: "https://pdeigr.maharashtra.gov.in/frmLogin", site: "pdeigr.maharashtra.gov.in", icon: "keyboard", category: "Registration & Valuation" },
  { name: "e-ASR / Ready Reckoner", mr: "रेडी रेकनर दर", desc: "Government land and property valuation rates used for stamp duty.", url: "https://igrmaharashtra.gov.in/", site: "igrmaharashtra.gov.in", icon: "rupee", category: "Registration & Valuation" },
  { name: "IGR e-Search", mr: "दस्त शोध", desc: "Search registered documents (index-II) by property or party details.", url: "https://esearchigr.maharashtra.gov.in/", site: "esearchigr.maharashtra.gov.in", icon: "search", category: "Registration & Valuation" },
  { name: "eCourts", mr: "न्यायालयीन प्रकरणे", desc: "Check the status of court cases – useful before buying disputed land.", url: "https://services.ecourts.gov.in/", site: "services.ecourts.gov.in", icon: "gavel", category: "Registration & Valuation" },
  { name: "Pratyay", mr: "प्रत्यय", desc: "Revenue appeals and related case information.", url: "https://pratyay.mahabhumi.gov.in/", site: "pratyay.mahabhumi.gov.in", icon: "scale", category: "Registration & Valuation" },
  { name: "e-Chawadi", mr: "ई-चावडी", desc: "Land revenue payments and citizen services from the talathi office.", url: "https://echawadicitizen.mahabhumi.gov.in/", site: "echawadicitizen.mahabhumi.gov.in", icon: "receipt", category: "Farmer & Citizen Services" },
  { name: "AgriStack – Farmer Registry", mr: "शेतकरी नोंदणी (Farmer ID)", desc: "Register as a farmer and get your Farmer ID.", url: "https://mhfr.agristack.gov.in/farmer-registry-mh", site: "mhfr.agristack.gov.in", icon: "sprout", category: "Farmer & Citizen Services" },
  { name: "e-Peek Pahani", mr: "ई-पीक पाहणी", desc: "Record your crop survey on the 7/12 through the official mobile app.", url: "https://play.google.com/store/apps/details?id=io.sc.eppCordova", site: "play.google.com", icon: "phone", category: "Farmer & Citizen Services" },
  { name: "Aaple Sarkar", mr: "आपले सरकार", desc: "Online applications for government certificates and services.", url: "https://aaplesarkar.mahaonline.gov.in/", site: "aaplesarkar.mahaonline.gov.in", icon: "users", category: "Farmer & Citizen Services" },
];

export const GOV_CATEGORIES = ["Land Records", "Survey & Maps", "Registration & Valuation", "Farmer & Citizen Services"] as const;
