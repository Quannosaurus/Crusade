// A-080: builds synthetic FIT and ZIP files for the tests (t86, t87). No real activity file lives in the repo.
// The checksums are computed here with the table form (FIT) and node's zlib, independent of the app's own code.
const zlib=require('zlib');
const T=[0x0000,0xCC01,0xD801,0x1400,0xF001,0x3C00,0x2800,0xE401,0xA001,0x6C00,0x7800,0xB401,0x5000,0x9C01,0x8801,0x4400];
function crc(buf,a,z){let c=0;for(let i=a||0;i<(z==null?buf.length:z);i++){const b=buf[i];let t=T[c&15];c=(c>>4)&0x0FFF;c=c^t^T[b&15];t=T[c&15];c=(c>>4)&0x0FFF;c=c^t^T[(b>>4)&15];}return c;}
const FIT0=631065600;
// seconds since the FIT epoch for a local wall-clock time (the app shows the local day)
const fitTime=(y,m,d,hh,mm)=>Math.round(new Date(y,m-1,d,hh||0,mm||0,0).getTime()/1000)-FIT0;
function num(v,size,be){const o=[];for(let i=0;i<size;i++)o.push(Math.floor(v/Math.pow(256,i))%256);return be?o.reverse():o;}
// session fields: [number, size, base type]
const SF={ts:[253,4,0x86],st:[2,4,0x86],el:[7,4,0x86],tm:[8,4,0x86],dist:[9,4,0x86],sport:[5,1,0x00],sub:[6,1,0x00],hr:[16,1,0x02],hm:[17,1,0x02],kc:[11,2,0x84],asc:[22,2,0x84]};
const INV={1:0xFF,2:0xFFFF,4:0xFFFFFFFF};
/* o: {be, hdr:12|14, comp (records with compressed timestamp headers before the session), dev (developer field on the
   session), sessions:[{st,min,km,sport,sub,hr,hm,kc,asc}], noSession, badCrc, hcrc0} */
function fit(o){o=o||{};const be=!!o.be,body=[];
  const def=(lt,g,fields,devs)=>{body.push(0x40|lt|(devs?0x20:0),0,be?1:0,...num(g,2,be),fields.length);fields.forEach(f=>body.push(f[0],f[1],f[2]));if(devs){body.push(devs.length);devs.forEach(d=>body.push(d[0],d[1],d[2]));}};
  def(0,0,[[0,1,0x00],[4,4,0x86]]);body.push(0,4,...num(1000000000,4,be));/* file_id: type activity, time_created */
  if(o.comp){def(1,20,[[3,1,0x02],[5,4,0x86]]);for(let i=0;i<5;i++)body.push(0x80|(1<<5)|((i*3)&31),140+i,...num(1000*i,4,be));}
  const keys=['ts','st','el','tm','dist','sport','sub','hr','hm','kc','asc'];
  (o.noSession?[]:(o.sessions||[{}])).forEach(s=>{
    const v={st:s.st,ts:s.st==null?null:s.st+Math.round((s.min||0)*60),el:s.min==null?null:Math.round(s.min*60000)+90000,tm:s.min==null?null:Math.round(s.min*60000),dist:s.km==null?null:Math.round(s.km*100000),sport:s.sport,sub:s.sub,hr:s.hr,hm:s.hm,kc:s.kc,asc:s.asc};
    if(s.noTimer)v.tm=null;
    def(2,18,keys.map(k=>SF[k]),o.dev?[[0,4,0],[1,2,0]]:null);body.push(2);
    keys.forEach(k=>body.push(...num(v[k]==null?INV[SF[k][1]]:v[k],SF[k][1],be)));
    if(o.dev)body.push(1,2,3,4,5,6);});
  const hs=o.hdr===12?12:14,head=[hs,0x20,...num(2140,2,false),...num(body.length,4,false),0x2E,0x46,0x49,0x54];
  if(hs===14)head.push(...num(o.hcrc0?0:crc(head,0,12),2,false));
  const all=head.concat(body);let c=crc(all);if(o.badCrc)c^=0x0101;
  return Uint8Array.from(all.concat(num(c,2,false)));}
// ZIP with stored (method 0) or deflate (method 8) entries: [{name, data, method}]
function zip(entries){const parts=[],cd=[];let off=0;
  entries.forEach(e=>{const name=Buffer.from(e.name,'latin1'),raw=Buffer.from(e.data),m=e.method===8?8:0,comp=m===8?zlib.deflateRawSync(raw):raw,c32=zlib.crc32?zlib.crc32(raw):0;
    const lh=Buffer.alloc(30);lh.writeUInt32LE(0x04034b50,0);lh.writeUInt16LE(20,4);lh.writeUInt16LE(m,8);lh.writeUInt32LE(c32>>>0,14);lh.writeUInt32LE(comp.length,18);lh.writeUInt32LE(raw.length,22);lh.writeUInt16LE(name.length,26);
    const ch=Buffer.alloc(46);ch.writeUInt32LE(0x02014b50,0);ch.writeUInt16LE(20,4);ch.writeUInt16LE(20,6);ch.writeUInt16LE(m,10);ch.writeUInt32LE(c32>>>0,16);ch.writeUInt32LE(comp.length,20);ch.writeUInt32LE(raw.length,24);ch.writeUInt16LE(name.length,28);ch.writeUInt32LE(off,42);
    parts.push(lh,name,comp);cd.push(ch,name);off+=30+name.length+comp.length;});
  const cdb=Buffer.concat(cd),end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(entries.length,8);end.writeUInt16LE(entries.length,10);end.writeUInt32LE(cdb.length,12);end.writeUInt32LE(off,16);
  return Uint8Array.from(Buffer.concat(parts.concat([cdb,end])));}
module.exports={fit,zip,crc,fitTime,FIT0};
