const{fetchWithRetry}=require('../src');fetchWithRetry('https://example.com',{retries:2}).then(r=>console.log(r.status));
