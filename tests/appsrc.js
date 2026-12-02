// A-096: the app logic lives in src/app/NN-name.js; tools/build.py joins the parts in sorted order into one script.
// Tests that read the source text use this helper: files() = the parts in build order (paths from the repo root),
// text() = their joined text (what src/app.js held before the split).
'use strict';
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');
function files(){return fs.readdirSync(path.join(ROOT,'src','app')).filter(f=>/\.js$/.test(f)).sort().map(f=>'src/app/'+f);}
function text(){return files().map(f=>fs.readFileSync(path.join(ROOT,f),'utf8')).join('');}
module.exports={files,text};
