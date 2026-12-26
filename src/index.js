const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function fetchWithRetry(url,options={}){const{retries=2,delayMs=300,timeoutMs=10000,fetchImpl=globalThis.fetch,sleepImpl=sleep,retryStatuses=[408,425,429,500,502,503,504],...init}=options;if(!fetchImpl)throw new Error('fetch is not available; use Node 18+');let lastError;
for(let attempt=0;attempt<=retries;attempt++){try{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),timeoutMs);try{const response=await fetchImpl(url,{...init,signal:init.signal||controller.signal});if(!retryStatuses.includes(response.status)||attempt===retries)return response;lastError=new Error(`HTTP ${response.status}`);}finally{clearTimeout(timer);}}catch(error){lastError=error;if(attempt===retries)throw error;}await sleepImpl(delayMs*(attempt+1));}
throw lastError;}
module.exports={fetchWithRetry};
