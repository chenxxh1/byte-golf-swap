import { readFileSync, writeFileSync, readdirSync } from 'fs';
const [value] = readdirSync('/input');
writeFileSync('/output/' + value.slice(0, -2) + 'out', readFileSync('/input/' + value, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'))