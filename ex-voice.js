// ===== voice fix: natural announcer voice, never the novelty or robotic ones =====
(function(){
const BAD=/Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Zarvox|Trinoids|Whisper|Bad News|Bells|Boing|Bubbles|Cellos|Wobble|Albert|Jester|Organ|Superstar|Good News|Junior|Fred|Ralph|Kathy|Hysterical|Deranged|Pipe|eSpeak/i;
pickVoice=function(){try{const vs=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang)&&!BAD.test(x.name));
const sc=v=>{const n=v.name;let s=0;if(/premium/i.test(n))s+=80;if(/enhanced|natural|neural/i.test(n))s+=60;if(/Siri/i.test(n))s+=40;
if(/Samantha|Ava|Daniel|Evan|Nathan|Zoe|Allison|Susan|Tom|Alex|Karen|Serena|Arthur|Aaron|Nicky|Joelle|Noelle/i.test(n))s+=25;if(/Google US English|Google UK English/i.test(n))s+=20;if(/Microsoft (Aria|Guy|Jenny|Davis|Andrew|Emma|Brian)/i.test(n))s+=30;
if(/en[-_]US/i.test(v.lang))s+=6;if(v.localService)s+=2;return s;};return vs.sort((a,b)=>sc(b)-sc(a))[0]||null;}catch(e){return null;}};
voice=pickVoice();try{speechSynthesis.addEventListener('voiceschanged',()=>{voice=pickVoice();});}catch(e){}
})();