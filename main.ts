import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const file = readdirSync("/input")[0];
const lines = readFileSync(`/input/${file}`, "utf-8").split("\n");
const out = lines.map((line) => line.replace(/(.)(.)/gsu, "$2$1")).join("\n");
writeFileSync(`/output/${file.slice(0, -2)}out`, out);
