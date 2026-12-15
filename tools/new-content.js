const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const types = {
  post: ["blog", "blog"],
  news: ["news", "news"],
  media: ["media", "media"],
  publication: ["publications", "publication"],
  spotlight: ["spotlight", "spotlight"],
  project: ["projects", "project"],
  "research-area": ["research-areas", "research-area"],
  person: ["team", "person"],
  recruitment: ["recruitment", "recruitment"]
};
const [type, slug] = process.argv.slice(2);
const config = types[type];
if (!config || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || "")) {
  console.error(`Usage: node tools/new-content.js <${Object.keys(types).join("|")}> <lowercase-slug>`);
  process.exit(1);
}
const [folder, templateName] = config;
const source = path.join(root, "content", "templates", `${templateName}.example.json`);
const target = path.join(root, "content", folder, `${slug}.json`);
if (fs.existsSync(target)) {
  console.error(`Already exists: ${path.relative(root, target)}`);
  process.exit(1);
}
const record = JSON.parse(fs.readFileSync(source, "utf8"));
record.slug = slug;
if (record.date) record.date = new Date().toISOString().slice(0, 10);
if (record.year) record.year = String(new Date().getUTCFullYear());
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, `${JSON.stringify(record, null, 2)}\n`, { flag: "wx" });
console.log(`Created ${path.relative(root, target)}. Edit the example text, then run node tools/generate-pages.js.`);
