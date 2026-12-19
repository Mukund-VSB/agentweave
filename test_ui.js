const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),Engine=require('./engine');
const elements={},document={getElementById:id=>elements[id]??={addEventListener(){},setAttribute(){}},querySelectorAll:()=>[]};
const ctx=vm.createContext({Engine,document});
vm.runInContext(fs.readFileSync(__dirname+'/app.js','utf8'),ctx);
assert(elements.content.innerHTML.includes('Connect your first workflow'));
assert(elements.clear.hidden);
vm.runInContext('workflow=E.validate(E.sample);result=E.analyze(workflow);render()',ctx);
assert(elements.content.innerHTML.includes('EXECUTION TIMELINE'));
assert(elements.content.innerHTML.includes('data-agent="0"'));
assert(elements.content.innerHTML.includes('Possible coordination loop'));
for(let page of ['runbook','issues','export']){vm.runInContext('page='+JSON.stringify(page)+';render()',ctx);assert(elements.content.innerHTML.length>100)}
vm.runInContext('workflow=null;render()',ctx);assert(elements.content.innerHTML.includes('Connect your first workflow'));
console.log('Startup, imported map, navigation and reset rendering passed.');
