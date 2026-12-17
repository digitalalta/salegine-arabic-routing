import assert from 'node:assert/strict';
import {fixtures,inputs,countScripts,evaluate} from './benchmark.mjs';
assert.equal(fixtures.length,48);
assert.equal(new Set(fixtures.map(r=>r.sector)).size,8);
assert.equal(countScripts('السبت HOTEL-77'),'none');
assert.equal(countScripts('السبت ٢٠٢٦'),'ar');
const gold=fixtures.map(()=>['ar','ar','ar','ar','en-US','ar','en','ar']);
assert.equal(evaluate(gold).misses.length,0);
gold[0][6]='id';gold[1][5]='none';
assert.deepEqual(evaluate(gold).pairs,{plain:47,reference:47,lost:1,gained:1});
for (const invalid of [[],{},null,gold.slice(1),gold.map(()=>[]),gold.map(()=>Array(8).fill('<bad>'))])
  assert.throws(()=>evaluate(invalid));
console.log(evaluate(fixtures.map(r=>inputs(r).map(countScripts))).matches);
