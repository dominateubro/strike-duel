// Name filter shared by the game and the voice service: letters, spaces, apostrophes and hyphens only, no explicit words
// (also caught when spelled with numbers or symbols, like sh1t or f@ck).
const BAD = ['fuck','fuk','fck','shit','sht','bitch','btch','cunt','dick','cock','pussy','puss','asshole','arse','bastard','slut','whore',
 'hoe','fag','faggot','nigg','nigga','nigger','retard','rape','rapist','penis','vagina','boob','tits','titty','cum','jizz','porn','sex','sexy',
 'anal','anus','dildo','horny','nazi','hitler','kkk','spic','chink','kike','wetback','tranny','twat','wank','damn','hell','crap','piss',
 'bollock','bugger','douche','motherf','milf','nude','naked','orgasm','scrotum','testicle','balls','butt','booty','pedo','molest','kill','die'];
const ALLOW = ['hello','shelly','michelle','dickson','dickens','richard','hancock','babcock','peacock','hitchcock','cassidy','cassie','sussex',
 'essex','hellen','helen','scunthorpe','buttler','butterfield','analise','analia','dieter','diego','killian','kilian','dieguez','assunta','cumberland'];
function norm(s){return String(s).toLowerCase().replace(/[0@]/g,'o').replace(/[1!|]/g,'i').replace(/3/g,'e').replace(/[4]/g,'a').replace(/[5$]/g,'s').replace(/7/g,'t').replace(/[^a-z]/g,'');}
function isCleanName(name){
  const raw=String(name||'').trim();
  if(raw.length<2||raw.length>16||!/^[A-Za-z][A-Za-z '\-]*$/.test(raw))return false;
  const words=raw.toLowerCase().split(/[\s\-]+/);
  for(const w of words){const n=norm(w);if(ALLOW.includes(n))continue;
    for(const b of BAD){if(b.length<=4?n===b||n.startsWith(b)&&n.length<=b.length+2:n.includes(b))return false;}}
  const all=norm(raw);for(const b of BAD)if(b.length>=5&&all.includes(b)&&!ALLOW.some(a=>all.includes(a)))return false;
  return true;}
module.exports=isCleanName;module.exports.norm=norm;
