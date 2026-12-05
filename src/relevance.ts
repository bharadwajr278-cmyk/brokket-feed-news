import {
  REGIONAL_DEVELOPMENT_ACTION_TERMS,
  REGIONAL_EXCLUDED_TERMS,
  REGIONAL_INFRASTRUCTURE_TERMS,
  REGIONAL_PROPERTY_TERMS,
} from "./regional";

const STRONG_PROPERTY_TERMS = [
  "real estate", "realty", "housing", "homebuyers", "flats", "apartments", "rera",
  "hrera", "maharera", "up-rera", "construction",
  "redevelopment", "township", "project launch", "land acquisition", "land parcel",
  "commercial lease", "office lease", "possession", "handover", "project completion",
  "construction progress", "building approval", "development agreement", "joint development",
  "developer", "builder", "floor space index", "fsi", "reit", "residential project",
  "commercial project", "commercial site", "housing project", "property market",
  "villa project", "villa community", "plotted project", "plotted development", "luxury living",
  "warehouse lease", "warehousing", "leased", "sq ft", "square feet", "building norms", "apartment norms",
  "property tax", "property card", "property survey", "land pooling", "land-pooling",
  "land use", "land-use", "residential scheme", "residential plot", "residential site",
  "residential unit", "residential market", "affordable residential", "building violation",
  "town planning", "development authority", "development body",
  "संपत्ति कर", "संपत्तिकर", "प्रॉपर्टी टैक्स", "प्रॉपर्टी कार्ड", "संपत्ति सर्वे",
  "சொத்து வரி", "ఆస్తి పన్ను", "મિલકત વેરો", "সম্পত্তি কর", "ಆಸ್ತಿ ತೆರಿಗೆ",
  "വസ്തു നികുതി", "ସମ୍ପତ୍ତି କର", "ਜਾਇਦਾਦ ਟੈਕਸ",
] as const;

const AMBIGUOUS_PROPERTY_TERMS = new Set([
  "property", "properties", "home", "homes",
  "संपत्ति", "मालमत्ता", "சொத்து", "ఆస్తి", "મિલકત", "সম্পত্তি", "ಆಸ್ತಿ",
  "വസ്തു", "ସମ୍ପତ୍ତି", "ਜਾਇਦਾਦ", "সম্পত্তি",
]);

const PROPERTY_CONTEXT_TERMS = [
  "price", "prices", "rate", "rates", "sale", "sales", "demand", "supply", "market",
  "rent", "rental", "lease", "registration", "registry", "transaction", "transactions",
  "project", "construction", "development", "launch", "approval", "approved", "investment",
  "invest", "buy", "purchase", "land", "plot", "residential", "commercial", "office",
  "warehouse", "mall", "homebuyer", "builder", "developer", "rera", "redevelopment",
  "tax", "mutation", "ownership", "certificate", "dues", "arrears", "amnesty", "rebate",
  "assessment", "civic body", "municipal", "seal", "sealing", "scheme", "policy",
  "कीमत", "कीमतें", "दर", "बिक्री", "मांग", "बाजार", "किराया", "पंजीकरण", "रजिस्ट्री",
  "परियोजना", "प्रोजेक्ट", "निर्माण", "विकास", "निवेश", "खरीद", "जमीन", "भूमि", "भूखंड",
  "आवासीय", "वाणिज्यिक", "बिल्डर", "डेवलपर", "रेरा",
  "कर", "टैक्स", "स्वामित्व", "प्रमाणपत्र", "बकाया", "छूट", "सील", "योजना", "नीति",
  "விலை", "விற்பனை", "சந்தை", "வாடகை", "பதிவு", "திட்டம்", "கட்டுமானம்", "வளர்ச்சி", "முதலீடு",
  "ధర", "అమ్మకాలు", "మార్కెట్", "అద్దె", "రిజిస్ట్రేషన్", "ప్రాజెక్టు", "నిర్మాణం", "అభివృద్ధి",
  "ભાવ", "વેચાણ", "બજાર", "ભાડું", "નોંધણી", "પ્રોજેક્ટ", "બાંધકામ", "વિકાસ", "રોકાણ",
  "দাম", "বিক্রি", "বাজার", "ভাড়া", "নিবন্ধন", "প্রকল্প", "নির্মাণ", "উন্নয়ন", "বিনিয়োগ",
  "ಬೆಲೆ", "ಮಾರಾಟ", "ಮಾರುಕಟ್ಟೆ", "ಬಾಡಿಗೆ", "ನೋಂದಣಿ", "ಯೋಜನೆ", "ನಿರ್ಮಾಣ", "ಅಭಿವೃದ್ಧಿ", "ಹೂಡಿಕೆ",
  "വില", "വിൽപ്പന", "വിപണി", "വാടക", "രജിസ്ട്രേഷൻ", "പദ്ധതി", "നിർമ്മാണം", "വികസനം", "നിക്ഷേപം",
] as const;

const STRONG_INFRASTRUCTURE_TERMS = [
  "metro", "ring road", "expressway", "infrastructure", "road project", "road widening",
  "flyover", "urban development", "industrial corridor", "sewer", "master plan", "bridge",
  "tunnel", "elevated corridor", "coastal road", "bullet train", "station redevelopment",
  "master plans", "pipeline", "pipelines", "runway extension",
] as const;

const AMBIGUOUS_INFRASTRUCTURE_TERMS = [
  "highway", "airport", "railway", "connectivity", "water supply", "road", "roads", "station",
] as const;

// These phrases are unambiguously sector news even when an article also mentions
// opposition, demolition, flight operations, or another word from the broad denylist.
const DEFINITIVE_SECTOR_TERMS = [
  "property tax", "property taxes", "property card", "property cards", "property survey",
  "property digitisation", "property digitization", "e-khata", "e-khatas", "tdr benefit",
  "tdr benefits", "road widening", "runway extension", "office retrofitting",
  "residential site", "residential sites", "residential unit", "residential units",
  "building violation", "building violations", "development plan", "development plans",
  "sra project", "reclamation plot", "reclamation plots", "dtcp seals",
  "illegal commercial use", "commercial establishments", "perimeter wall project",
  "property portal", "property map", "chennairealestate", "chennaiproperty",
  "સંપત્તિ વેરો", "મિલકત વેરો", "મિલકત વેરા", "சொத்து வழிகாட்டி மதிப்பு", "சொத்து வரி",
  "प्रॉपर्टी सर्वे", "संपत्ति सर्वे", "प्रॉपर्टी कार्ड", "संपत्ति कर", "प्रॉपर्टी टैक्स",
  "संपत्ति का नक्शा",
] as const;

const DEVELOPMENT_ACTION_TERMS = [
  "construct", "construction", "reconstruct", "redevelop", "development", "project", "expand",
  "expansion", "widen", "widening", "upgrade", "modernisation", "modernization", "build",
  "building", "built", "launch", "approve", "approval", "clearance", "tender", "contract",
  "land acquisition", "foundation", "work begins", "work starts", "commence", "commission",
  "inaugurat", "opening", "completion", "phase ii", "phase 2", "new line", "new road",
  "new terminal", "new corridor", "new expressway", "new highway", "tunnel",
  "station redevelopment", "repair", "revamp", "master plan",
  "repairs", "planned", "plans", "proposal", "proposed", "link", "links", "corridor", "works",
  "bids", "transfers", "transfer", "installs", "installation", "sanctions", "sanctioned",
] as const;

const EXCLUDED_TERMS = [
  "murder", "killed", "death", "dead body", "suicide", "crime", "arrested", "rape", "assault",
  "astrology", "celebrity", "movie", "cricket", "actor", "singer", "weather forecast", "rain alert",
  "horoscope", "emergency landing", "flight delay", "crash", "accident", "smuggling", "liquor",
  "monkey", "stunt", "book fair", "passenger robot", "vehicle dispatch", "vehicle dispatches",
  "carmaker", "automobile sales", "child safety", "pocso", "district jail", "prison inspection",
  "salesforce", "artificial intelligence", "ai deployment", "insurance", "insurer", "restaurant",
  "cafe", "food outlet", "dosa", "recipe", "donor heart", "ambulance", "flight schedule",
  "weekly flight", "no-fly day", "duty-free", "duty free", "digiyatra", "face recognition",
  "flight service", "flight operations", "naming airport", "name warangal airport", "reflect heritage",
  "ganeshotsav", "festival", "rains pound", "rainfall", "flood alert", "protesting", "protest",
  "injured", "booked over", "collapse at", "electoral roll", "hearing dates", "water samples",
  "theatre tax", "entertainment tax", "oil and gas", "gas discovery", "bribery", "bribe",
  "cgst officer", "vending site", "vendor at", "ligo", "credit rating", "ratings reaffirms",
  "appoints", "appointment", "chief business", "chief executive", "battery-swapping",
  "battery swapping", "instamart", "ed raid", "enforcement directorate", "pet dog", "dog bites",
  "police file fir", "gangster", "henchman", "ethanol", "farm incomes", "armed men", "loot",
  "robbery", "robbed", "stolen", "theft", "break into", "broke into", "tie him", "tied him",
  "court acquits", "cops", "narcotics", "drug smuggler", "drug trafficking", "seized property",
  "property seized", "property seizure", "family property dispute", "eviction of children",
  "evict children", "bars ews residents", "abduction", "snatching", "stocks to watch",
  "stock market", "share price", "market outlook", "trading call", "property insurance",
  "insurance rates", "asset declaration", "assets declaration", "property declaration",
  "declare assets", "asset disclosure", "income disclosure", "election affidavit", "vandalism",
  "vandalised", "vandalized", "ransacked", "stone pelting", "political violence",
  "bus service", "bus services", "train service", "railway service", "special train",
  "flight training", "aviation safety awareness", "international routes", "tariff incentives",
] as const;

function containsTerm(value: string, term: string): boolean {
  if (/[^\x00-\x7F]/.test(term)) {
    const compactValue = value.replace(/[^\p{L}\p{N}\p{M}]+/gu, "");
    const compactTerm = term.toLocaleLowerCase("en-IN").replace(/[^\p{L}\p{N}\p{M}]+/gu, "");
    return compactValue.includes(compactTerm);
  }
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pluralSuffix = /^[a-z]+$/.test(term) ? "(?:s|es)?" : "";
  return new RegExp(`(?:^|[^\\p{L}\\p{N}])${escaped}${pluralSuffix}(?:$|[^\\p{L}\\p{N}])`, "iu").test(value);
}

function containsAny(value: string, terms: readonly string[]): boolean {
  return terms.some((term) => containsTerm(value, term));
}

export function hasExcludedContent(text: string): boolean {
  const value = text.toLocaleLowerCase("en-IN");
  return containsAny(value, [...EXCLUDED_TERMS, ...REGIONAL_EXCLUDED_TERMS]);
}

export function isRelevant(text: string): boolean {
  const value = text.toLocaleLowerCase("en-IN");
  if (containsAny(value, DEFINITIVE_SECTOR_TERMS)) return true;
  if (hasExcludedContent(value)) return false;

  const regionalStrongTerms = REGIONAL_PROPERTY_TERMS.filter((term) => !AMBIGUOUS_PROPERTY_TERMS.has(term));
  if (containsAny(value, [...STRONG_PROPERTY_TERMS, ...regionalStrongTerms])) return true;

  const propertyContext = [
    ...PROPERTY_CONTEXT_TERMS,
    ...DEVELOPMENT_ACTION_TERMS,
    ...REGIONAL_DEVELOPMENT_ACTION_TERMS,
  ];
  if (containsAny(value, [...AMBIGUOUS_PROPERTY_TERMS]) && containsAny(value, propertyContext)) return true;

  if (containsAny(value, [...STRONG_INFRASTRUCTURE_TERMS, ...REGIONAL_INFRASTRUCTURE_TERMS])) return true;

  return containsAny(value, AMBIGUOUS_INFRASTRUCTURE_TERMS)
    && containsAny(value, [...DEVELOPMENT_ACTION_TERMS, ...REGIONAL_DEVELOPMENT_ACTION_TERMS]);
}
