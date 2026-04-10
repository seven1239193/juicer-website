const fs = require("fs");
const content = fs.readFileSync("page_content.txt", "utf8");
fs.writeFileSync("src/app/page.tsx", content, "utf8");
console.log("Written", content.length, "chars");
