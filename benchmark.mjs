import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export const fixtures = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url)));
export const columns = ['plain','numeric','reference','long','english','arabic','englishRef','arabicRef'];
const targets = ['ar','ar','ar','ar','en','ar','en','ar'];

export function inputs({correction:c, ref:r, en, ar}) {
  return [c,c+' 2026-77',c+' '+r,c+' RESERVATION-77',en,ar,en+' '+r,ar+' '+r];
}

// Diagnostic baseline, not a production language detector.
export function countScripts(text) {
  let score = 0;
  for (const letter of text) {
    if (!/\p{L}/u.test(letter)) continue;
    if (/\p{Script=Arabic}/u.test(letter)) score++;
    if (/\p{Script=Latin}/u.test(letter)) score--;
  }
  return score === 0 ? 'none' : score > 0 ? 'ar' : 'en';
}

export function evaluate(matrix) {
  if (!Array.isArray(matrix) || matrix.length !== fixtures.length) throw Error('Expected 48 rows');
  const totals = targets.map(()=>0);
  const pairs = {plain:0, reference:0, lost:0, gained:0};
  const misses = [];
  matrix.forEach((row,i)=>{
    if (!Array.isArray(row) || row.length !== 8) throw Error('Expected 8 labels at row '+(i+1));
    const ok = targets.map((target,j)=>{
      if (typeof row[j] !== 'string' || !/^[A-Za-z]{2,12}(-[A-Za-z0-9]{1,8}){0,3}$/.test(row[j]))
        throw Error('Invalid language label at row '+(i+1));
      if (row[j].toLowerCase().split('-')[0] === target) {
        totals[j]++;
        return true;
      }
      misses.push({row:i+1,column:columns[j],target,observed:row[j]});
      return false;
    });
    const before=ok[4] && ok[5], after=ok[6] && ok[7];
    if (before) pairs.plain++;
    if (after) pairs.reference++;
    if (before && !after) pairs.lost++;
    if (!before && after) pairs.gained++;
  });
  return {rows:fixtures.length,matches:Object.fromEntries(columns.map((k,i)=>[k,totals[i]])),pairs,misses};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  try {
    let result;
    if (!args.length) result=evaluate(fixtures.map(row=>inputs(row).map(countScripts)));
    else if (args.length===1 && args[0]==='--inputs') result=fixtures.map(inputs);
    else if (args.length===1 && args[0]==='--score') {
      let raw='';
      process.stdin.setEncoding('utf8');
      for await (const chunk of process.stdin) {
        raw+=chunk;
        if(raw.length>65536) throw Error();
      }
      result=evaluate(JSON.parse(raw));
    } else throw Error();
    console.log(JSON.stringify(result,null,2));
  } catch {
    console.error('Use node benchmark.mjs [--inputs | --score]. Score requires a 48 by 8 JSON label matrix on stdin (64 KiB ASCII max).');
    process.exitCode=1;
  }
}
