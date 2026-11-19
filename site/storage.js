// Merge published updates with browser edits without losing personal additions.
(function(root){
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 function reconcile(current,local,previous=[],key='id'){
  const localMap=new Map(local.map(x=>[x[key],x]));
  const previousMap=new Map(previous.map(x=>[x[key],x]));
  const result=current.map(item=>{
   const saved=localMap.get(item[key]),old=previousMap.get(item[key]);
   if(!saved)return item;
   if(!old)return {...item,...saved};
   const merged={...item};
   for(const prop of Object.keys(saved)){
    if(prop==='words')merged.words=reconcile(item.words||[],saved.words||[],old.words||[],'es');
    else if(!same(saved[prop],old[prop]))merged[prop]=saved[prop];
   }
   return merged;
  });
  const ids=new Set(current.map(x=>x[key]));
  return result.concat(local.filter(x=>!ids.has(x[key])));
 }
 root.EspanolData={reconcile};
})(typeof window==='undefined'?globalThis:window);
