import { isNearDuplicateHeadline } from "./deduplication";
import { isRelevant } from "./index";

const articleTitle = "80 लाख की जमीन खरीदने वाली पटवारी को नोटिस: छिंदवाड़ा में शिकायत के बाद SDM ने मांगा जवाब, बेनामी संपत्ति औ...";
const videoTitle = "छिंदवाड़ा में शिकायत के बाद SDM ने मांगा जवाब, बेनामी संपत्ति और आय के स्रोत की जांच शुरू";

if (!isNearDuplicateHeadline(articleTitle, videoTitle)) {
  throw new Error("Hindi article/video duplicate was not detected");
}
if (isRelevant(articleTitle)) throw new Error("Benami-property investigation was incorrectly relevant");
if (isRelevant("Stocks to watch: TCS, Infosys, Wipro, Anand Rathi, KEC, NCC and BEML")) {
  throw new Error("Stock-market story was incorrectly relevant");
}
if (isRelevant("शिक्षकों को संपत्ति से लेकर सालभर के कामकाज तक का देना होगा हिसाब")) {
  throw new Error("Property declaration was incorrectly relevant");
}
if (isRelevant("सांसद के हैदराबाद स्थित आवास में तोड़फोड़")) {
  throw new Error("Political vandalism was incorrectly relevant");
}
if (isRelevant("मंत्री ने पूछा दिल्ली में किसकी संपत्ति")) {
  throw new Error("Generic political property story was incorrectly relevant");
}
if (!isRelevant("Noida property prices rise 12% as residential demand grows")) {
  throw new Error("Property-market story was incorrectly rejected");
}
if (!isRelevant("Bareilly में नई आवासीय टाउनशिप परियोजना को मंजूरी")) {
  throw new Error("Housing project was incorrectly rejected");
}
if (!isRelevant("Road widening project approved to improve Gurugram connectivity")) {
  throw new Error("Infrastructure project was incorrectly rejected");
}
if (!isRelevant("Traffic diverted on highway for bridge repairs")) {
  throw new Error("Bridge repair news was incorrectly rejected");
}
if (!isRelevant("FirstCry leases 6.76 lakh sq ft warehouse in Pune")) {
  throw new Error("Commercial lease news was incorrectly rejected");
}
if (!isRelevant("Property tax rebate scheme announced by Delhi civic body")) {
  throw new Error("Property-tax policy news was incorrectly rejected");
}
if (isRelevant("Airport launches weekly international flight service")) {
  throw new Error("Airport operations story was incorrectly relevant");
}

console.log("Deduplication and relevance regression checks passed");
