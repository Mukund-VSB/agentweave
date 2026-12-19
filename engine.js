(function(root){
const statuses=['success','failed','running','pending'];
function validate(raw){
 if(!raw||!Array.isArray(raw.agents)||!Array.isArray(raw.handoffs)||!raw.agents.length)throw Error('A workflow needs a nonempty agents array and a handoffs array.');
 if(raw.agents.length>100||raw.handoffs.length>500)throw Error('Maximum 100 agents and 500 handoffs.');
 const ids=new Set(), clean=(v)=>typeof v==='string'?v.trim():'';
 const agents=raw.agents.map((a,i)=>{if(!a||!clean(a.id)||!clean(a.name)||ids.has(a.id))throw Error('Invalid or duplicate agent at index '+i);ids.add(a.id);if(!statuses.includes(a.status))throw Error('Invalid agent status: '+a.id);return {id:a.id,name:clean(a.name),role:clean(a.role)||'agent',status:a.status,output:typeof a.output==='string'?a.output:'',requiredOutput:a.requiredOutput===true}});
 const handoffs=raw.handoffs.map((h,i)=>{if(!h||!ids.has(h.from)||!ids.has(h.to)||!statuses.includes(h.status))throw Error('Invalid handoff at index '+i);if(!Number.isFinite(h.start)||h.start<0||!Number.isFinite(h.duration)||h.duration<0)throw Error('Handoff start and duration must be nonnegative seconds.');const expected=h.expected??30;if(!Number.isFinite(expected)||expected<=0)throw Error('Expected duration must be positive.');return {id:'H'+(i+1),from:h.from,to:h.to,status:h.status,start:h.start,duration:h.duration,expected,error:clean(h.error),output:typeof h.output==='string'?h.output:''}});
 return {name:clean(raw.name)||'Imported workflow',agents,handoffs};
}
function analyze(w){
 const issues=[],add=(type,severity,message,agentIds,handoffId=null)=>issues.push({type,severity,message,agentIds,handoffId});
 const by=new Map(w.agents.map(a=>[a.id,a]));
 for(const a of w.agents){if(a.status==='failed')add('Failed agent','High',a.name+' reported failure.',[a.id]);if(a.requiredOutput&&a.status==='success'&&!a.output.trim())add('Missing output','High',a.name+' completed without its required output.',[a.id]);}
 for(const h of w.handoffs){const label=by.get(h.from).name+' → '+by.get(h.to).name;if(h.status==='failed')add('Interrupted handoff','High',label+': '+(h.error||'Handoff failed.'),[h.from,h.to],h.id);if(h.duration>h.expected)add('Slow handoff','Medium',label+' took '+h.duration+'s (expected '+h.expected+'s).',[h.from,h.to],h.id);}
 // Tarjan strongly connected components: cycles are possible feedback loops, not proof of failure.
 const adj=new Map(w.agents.map(a=>[a.id,[]]));for(const h of w.handoffs)adj.get(h.from).push(h.to);
 let next=0;const index=new Map(),low=new Map(),stack=[],on=new Set();
 function visit(v){index.set(v,next);low.set(v,next++);stack.push(v);on.add(v);for(const t of adj.get(v)){if(!index.has(t)){visit(t);low.set(v,Math.min(low.get(v),low.get(t)))}else if(on.has(t))low.set(v,Math.min(low.get(v),index.get(t)))}if(low.get(v)===index.get(v)){let group=[],t;do{t=stack.pop();on.delete(t);group.push(t)}while(t!==v);if(group.length>1||adj.get(v).includes(v))add('Possible coordination loop','Medium',group.map(x=>by.get(x).name).join(' / ')+' form a directed cycle; verify whether intentional.',group);}}
 for(const a of w.agents)if(!index.has(a.id))visit(a.id);
 const successful=w.handoffs.filter(h=>h.status==='success').length,failed=w.handoffs.filter(h=>h.status==='failed').length;
 const health=Math.max(0,Math.round(100-issues.reduce((s,x)=>s+(x.severity==='High'?12:6),0)));
 return {issues,successful,failed,health,elapsed:Math.max(0,...w.handoffs.map(h=>h.start+h.duration))};
}
const sample={name:'Research to report / Run 0143',agents:[{id:'A1',name:'Orchestrator',role:'coordinate',status:'success',output:'Plan dispatched'},{id:'A2',name:'Research',role:'research',status:'success',output:'Source list'},{id:'A3',name:'Analysis',role:'analysis',status:'success',requiredOutput:true,output:''},{id:'A4',name:'Review',role:'review',status:'running',output:'Revision requested'},{id:'A5',name:'Report',role:'report',status:'pending',output:''}],handoffs:[{from:'A1',to:'A2',status:'success',start:0,duration:8.6},{from:'A2',to:'A4',status:'success',start:8.6,duration:18.7},{from:'A1',to:'A3',status:'success',start:0,duration:10},{from:'A3',to:'A4',status:'success',start:10,duration:24.1},{from:'A4',to:'A5',status:'pending',start:34.1,duration:0},{from:'A4',to:'A3',status:'failed',start:34.1,duration:42,expected:30,error:'Analysis output schema mismatch'}]};
const api={validate,analyze,sample};if(typeof module!=='undefined')module.exports=api;else root.Engine=api;
})(globalThis);
