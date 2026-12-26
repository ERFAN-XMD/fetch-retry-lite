const test=require('node:test');const assert=require('node:assert/strict');const{fetchWithRetry}=require('../src');
test('retries server errors',async()=>{let n=0;const res=await fetchWithRetry('https://example.com',{retries:2,delayMs:1,fetchImpl:async()=>({status:++n<3?500:200})});assert.equal(res.status,200);assert.equal(n,3);});
