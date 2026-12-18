const buckets = new Map<string,{count:number; reset:number}>();
export function rateLimit(key:string, limit=6, windowMs=60_000) {
  const now=Date.now(); let item=buckets.get(key);
  if(!item || item.reset < now){ item={count:0,reset:now+windowMs}; buckets.set(key,item); }
  item.count++; return {allowed:item.count<=limit, retryAfter:Math.max(1,Math.ceil((item.reset-now)/1000))};
}
