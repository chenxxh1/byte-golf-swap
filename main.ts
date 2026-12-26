import fs from "fs";
const [name] = fs.readdirSync("/input");
const text = fs.readFileSync("/input/" + name) + "";
fs.writeFileSync("/output/" + name.slice(0, -2) + "out", text.replace(/([^\n])([^\n])/gu, "$2$1"));
