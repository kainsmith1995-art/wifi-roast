import { writeFileSync } from "node:fs";

const roast = "My Wi-Fi shows full bars like a liar with excellent posture, then drops me mid-sentence—it's not a network, it's a gaslighting antenna.";
const outputFile = "/output/entry.txt";
writeFileSync(outputFile, roast, "utf8");
