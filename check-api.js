const fs = require('fs');
const path = require('path');
function walk(dir) { return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]); }
const files=walk(path.join(__dirname,'..','api')).filter(f=>f.endsWith('.js'));
let failed=false;
for(const file of files){
  try { new Function(fs.readFileSync(file,'utf8')); console.log('OK',path.relative(process.cwd(),file)); }
  catch(e){ failed=true; console.error('FAIL',file,e.message); }
}
if(failed) process.exit(1);
console.log(`Checked ${files.length} API files (syntax parse only).`);
