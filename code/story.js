/* ===== ACE DUEL STORY MODE: "THE FIX" =====
   A dark story told in comic-book scenes between matches (same layout plan as Ballpark Duel's story mode: chapters that
   span several games, character scenes, rivals that get harder, a cliffhanger where the paywall goes), but its own story:
   a kid from the Eastside public courts is pulled into the Velvet Circuit, an underground tour where every match is fixed
   by the Moretti family for the betting money, and refuses to lose on command.
   Your choices matter: what you say to Moretti, whether you pocket his money, and who gets the tape change later scenes
   and lead to one of two endings. Every rival talks trash before the match and after it, the cast texts you in the middle
   of matches, and each chapter adds a piece of evidence to your CASE FILE.
   Matches are real Ace Duel matches against story rivals (each with their own skill), using shorter story formats; in
   later chapters a crooked chair umpire can steal a point now and then (story matches only, never online).
   The PS5 controller works here (story mode is the only place it does). Progress is saved on the device.
   Chapters 1-3 are free; 4-6 sit behind the FULL STORY unlock (add ?unlock to the link to test them). Voices and painted
   comic art drop in later: every line is ready for its voice clip, every character has a slot for a painted portrait. */
(function(){
const LV=window.LIVE;if(!LV)return;

/* ---------- the cast (art: 'me' / 'op' use the painted player portraits; the rest are noir silhouettes for now) ---------- */
const CAST={
  YOU:{p:'you',n:'YOU',art:'me',col:'#ffd23a'},
  HOSS:{p:'hoss',n:'COACH',sil:'cap',col:'#9fd0ff'},
  SUIT:{p:'suit',n:'THE GRAY SUIT',sil:'fedora',col:'#b9c2d6'},
  MORETTI:{p:'moretti',n:'VIC MORETTI',sil:'boss',col:'#ff5a5a'},
  ROSA:{p:'rosa',n:'ROSA VEGA',art:'op',col:'#ff8ad8'},
  SILK:{p:'silk',n:'UMPIRE SILK',sil:'headset',col:'#c9a8ff'},
  MILA:{p:'mila',n:'MILA VOLKOV',sil:'woman',col:'#7fe3ff'},
  NAR:{n:'',nar:true}};

/* ---------- the story ----------
   panel: [who, text, bg?]   'RIVAL' = the rival of the match about to be played
   choice: {choice:[[label, reply-who, reply-text, flag], ...]}   picking one sets its flag (and clears the others')
   branch: {if:'flag', then:[panels], else:[panels]}
   match: opp, kit, cfg (bot skill), fmt (match length), rig (chance Silk steals your point), taunt (before),
          win / lose (the rival's line after you win / lose), txt (texts during the match: from + start/up/down/mp/opmp/bad) */
const CH=[
 {t:'CRACKED CONCRETE',tag:'Eastside public courts',free:true,
  ev:{i:'🃏',n:'THE VELVET CARD',d:'Black velvet, gold thread, one word: MORETTI. An invitation you only get to refuse once.'},
  intro:[['NAR','Eastside. The nets are chains, the lines are spray paint, and the only thing anybody owns out here is their serve.','rain'],
    ['HOSS','Kid. You hit like you’re mad at the ball. Good. Stay mad. Just aim it.'],
    ['YOU','Mad doesn’t pay rent, Coach. Rent’s due Friday.'],
    ['HOSS','Then win Friday. Tia Ramos runs these courts. Beat her and the cash comes to you.'],
    {q:'Coach holds out his old racket. Tape on the grip, forty years of sweat.',choice:[['TAKE COACH’S RACKET','YOU','I’ll take care of it, Coach. Promise.','oldrk'],['“I’LL USE MY OWN.”','YOU','Keep it, Coach. I gotta win with my own swing.','ownrk']]},
    {if:'oldrk',then:[['HOSS','Ha. Don’t you dare break it.']],else:[['HOSS','Good. A player trusts their own hands.']]}],
  matches:[{opp:'TIA "TWO-STEP" RAMOS',kit:'#ff8a3d',cfg:{miss:.16,sig:.085,wide:.75,speed:.85},fmt:{sets:1,games:2,short:1},
     taunt:'Fresh meat. I’ll go easy. Kidding. I never go easy.',win:'Okay. Okay! You’re real. Rent money’s yours.',lose:'Come back when you can afford a coach that isn’t a hundred years old.',
     txt:{from:'HOSS',start:'Feet first, then racket. Breathe.',up:'THAT’S the swing. Keep it.',down:'Stop admiring your shots. Move.',mp:'One point. Don’t think. Swing.'}},
    {opp:'DEE "HAMMER" KOWALSKI',kit:'#e04848',cfg:{miss:.13,sig:.08,wide:.85,speed:.9},fmt:{sets:1,games:2,short:1},
     before:[['NAR','A black sedan idles by the fence. Engine running. Windows down an inch.','street'],
       ['SUIT','Nice wrist, kid. Mr. Moretti likes nice wrists.'],
       ['HOSS','Don’t look at the car. Whatever they offer you, it costs more than it pays.'],
       {q:'The sedan window is still down an inch. Somebody in there is watching you.',choice:[['WAVE AT THE CAR','YOU','Enjoy the show!','wave'],['TURN YOUR BACK','YOU','Let them watch.','back']]}],
     taunt:'The suits in that car are here to watch ME. Try not to embarrass yourself.',win:'...They’re leaving with your name, not mine. Watch your back, kid.',lose:'See? Nobody remembers the one who almost won.',
     txt:{from:'UNKNOWN NUMBER',start:'We’re watching. Make it pretty.',up:'Very pretty.',down:'Disappointing.',mp:'Finish it. Mr. M is taking notes.'}}],
  outro:[{if:'wave',then:[['SUIT','Cute wave, kid. Mr. Moretti laughed. He doesn’t laugh much.','street']],else:[['SUIT','You turned your back on us. Mr. Moretti noticed.','street']]},
    ['SUIT','The Velvet Circuit. Real crowds. Real purses. Saturday night. Come alone.','street'],
    ['YOU','And if I don’t?'],
    ['SUIT','Then you play for rent money. Forever.'],
    ['NAR','He leaves a card on the bench. Black velvet. One word stitched in gold: MORETTI.','rain']]},
 {t:'THE VELVET CIRCUIT',tag:'Under the old Lyric Theater',free:true,
  ev:{i:'🔥',n:'COACH’S BURNT RACKET',d:'Pulled from the garage ashes. The strings melted. The grip didn’t.'},
  intro:[['NAR','Under the old Lyric Theater, every seat is full of money, and none of it is clean.','velvet'],
    ['MORETTI','Every match on my circuit ends exactly the way I write it. The crowd bets. I collect. You smile for the cameras.'],
    ['YOU','And if I play to win?'],
    ['MORETTI','Then you find out how fast a career can end.']],
  matches:[{opp:'VALENTINA "VIPER" CRUZ',kit:'#2fbf71',cfg:{miss:.1,sig:.07,wide:.95,speed:.95},fmt:{sets:1,games:3,short:1},
     taunt:'First night under the theater? Cute. Don’t cry on my court.',win:'Hm. Moretti’s going to want to meet you. That’s not a compliment.',lose:'Welcome to the Velvet, rookie. Bottom of the card.',
     txt:{from:'HOSS',start:'Velvet courts play fast. Shorter backswing.',up:'They’re whispering about you up in the boxes.',down:'She’s baiting you wide. Stay home.',mp:'Close the door.'}},
    {opp:'NADIA "ICE" PETROVA',kit:'#9ad8ff',cfg:{miss:.09,sig:.068,wide:1,speed:1},fmt:{sets:1,games:3,short:1},
     before:[['SUIT','Next match you lose. Straight games. The line’s already set, kid.','velvet'],
       ['NAR','He sets a thick envelope on your bag. It doesn’t close all the way.'],
       ['HOSS','I took that deal in ’98. Threw a final for Moretti. Haven’t held my head up since.'],
       ['HOSS','Don’t be me.'],
       {q:'The envelope is still sitting on your bag. What do you do?',choice:[['POCKET THE ENVELOPE','YOU','Sure. I’ll lose. ...I tell myself that the whole walk to the court. My arm doesn’t believe a word of it.','took'],
                ['PUSH IT BACK','YOU','Keep your money. Tell Moretti to write a different ending.','clean']]}],
     taunt:'They told me you’d go down easy. Don’t make me work for it.',win:'You were supposed to LOSE. Do you know what you just did to both of us?',lose:'Smart. Very smart. You might live to thirty.',
     txt:{from:'UNKNOWN NUMBER',start:'Remember the deal.',up:'You’re ahead. Fix that.',down:'Good. Keep it that way.',mp:'DON’T.',opmp:'Good kid.'}}],
  outro:[['NAR','You win. The room goes dead quiet. Somewhere upstairs, a lot of money just disappeared.','velvet'],
    {if:'took',then:[['MORETTI','You took my money AND my match. Nobody has ever been that stupid twice.']],
               else:[['MORETTI','Brave. Stupid, but brave. Stupid things break easy, kid.']]},
    ['NAR','That night, Coach’s garage burns to the ground.','fire'],
    {if:'oldrk',then:[['HOSS','At least my old racket is with you. Only thing in there worth saving.']],else:[['HOSS','Forty years of rackets. Gone in ten minutes.']]},
    ['HOSS','(in the smoke) They missed the old man. Next time they won’t. ...Kid, I’m proud of you. Don’t tell anybody.']]},
 {t:'THE QUEEN OF VELVET',tag:'The champion has a secret',free:true,
  ev:{i:'📱',n:'THE PHOTO',d:'Coach, tied to a chair. A harbor crane in the window: Warehouse 9 on the old docks.'},
  intro:[['ROSA','So you’re the kid who wouldn’t take the dive. Half this town wants to buy you a drink. The other half wants you in the river.','velvet'],
    {if:'took',then:[['ROSA','And you took his envelope first? You’re either the bravest player on this circuit or the dumbest.'],['YOU','Still working that out.']]},
    ['YOU','Which half are you?'],
    ['ROSA','The half that’s been losing on purpose for three years. My brother owes Moretti. I play how they tell me, or he pays.'],
    ['ROSA','Tomorrow they told me to beat you. Badly. Don’t make it easy.']],
  matches:[{opp:'LENA "SWITCHBLADE" ORTIZ',kit:'#ffb81c',cfg:{miss:.08,sig:.065,wide:1.05,speed:1},fmt:{sets:1,games:3,short:1},rig:.07,
     before:[['NAR','A new man in the umpire’s chair. Headset. Gold watch. He never looks at the lines.','velvet'],
       ['SILK','Players ready. Let’s keep this... predictable.']],
     taunt:'Silk’s in the chair tonight. Do the math, Eastside.',win:'You beat me AND the chair? Okay. Now I’m scared for you.',lose:'Told you. The chair always wins.',
     txt:{from:'ROSA',start:'Watch Silk’s hand. He touches his watch before a bad call.',up:'Keep it wide of the line. He can’t steal what isn’t close.',down:'Don’t argue with him. Win bigger.',mp:'Hit it so far in he can’t call it out.',bad:'There it is. The watch.'}},
    {opp:'ROSA VEGA',kit:'#7b5cff',cfg:{miss:.06,sig:.058,wide:1.15,speed:1.05},fmt:{sets:1,games:3,short:1},rig:.07,
     before:[['SILK','Out.'],['YOU','That was a foot in!'],['SILK','I call what I’m paid to see. Play on.'],
       ['ROSA','Welcome to the Circuit. Now beat me anyway.']],
     taunt:'I’m not letting you win. If you want it, take it.',win:'You actually beat me. You don’t know what you just did.',lose:'Sorry. I can’t afford to lose either.',
     txt:{from:'UNKNOWN NUMBER',start:'Rosa wins tonight. You know why.',up:'Think about the old man.',down:'Good boy.',mp:'Last warning.',bad:'Silk sends his regards.'}}],
  outro:[['ROSA','You actually beat me. You don’t know what you just did.','velvet'],
    {q:'Rosa is standing at the net. Moretti’s men are watching from the box.',choice:[['SHAKE HER HAND','YOU','Good match, Rosa. For real.','shake'],['WALK AWAY','YOU','Not here. Not in front of them.','walk']]},
    ['NAR','Your phone buzzes. A photo. Coach, tied to a chair in a dark warehouse.','dark'],
    ['MORETTI','One more match, kid. The big one. This time you lose. Or the old man does.'],
    {q:'Moretti is waiting on the line. What do you tell him?',choice:[['"I’LL LOSE."','YOU','...Fine. I’ll lose. Just don’t touch him. (Buy time. Find the warehouse.)','lie'],
             ['"COME AND GET ME."','YOU','You want me? Come get me yourself. Leave the old man out of it.','defy']]},
    {if:'defy',then:[['MORETTI','(laughing) Oh, I like you. That’s going to make this so much worse.']],
                else:[['MORETTI','Good. See how easy that was?']]},
    ['NAR','TO BE CONTINUED...','dark']],
  cliff:true},
 {t:'BAD CALLS',tag:'Every call is bought',
  ev:{i:'📼',n:'SILK’S TAPE',d:'Twenty-three bought calls in two matches, frame by frame, with his watch hand in every shot.'},
  intro:[{if:'shake',then:[['ROSA','You shook my hand in front of Moretti’s people. Brave. Stupid, but brave.','dark']],else:[['ROSA','You walked off without a word. Smart. Trust nobody in that room.','dark']]},
    ['ROSA','Coach is alive. Warehouse 9, on the docks. They’re keeping him as insurance. And Silk is calling every match you play from now on.','dark'],
    {if:'defy',then:[['ROSA','You told Moretti to come get you? He doubled the men on the warehouse. Thanks for that.']],
                else:[['ROSA','Moretti thinks you’re going to fold. Good. Let him think that.']]},
    ['ROSA','So we stop playing their game. You win anyway, and I get proof. A camera in your headband. Every bad call, on tape.'],
    ['YOU','And if they find it?'],
    ['ROSA','Then we both find out what the river feels like.']],
  matches:[{opp:'BRANKA "THE WALL" HOLT',kit:'#3aa0ff',cfg:{miss:.07,sig:.06,wide:1.1,speed:1.05},fmt:{sets:1,games:3,short:1},rig:.12,
     taunt:'Nothing gets past me. Not balls. Not rookies.',win:'...Huh. Something got past me.',lose:'Brick wall, kid. Brick. Wall.',
     txt:{from:'ROSA',start:'Camera’s rolling. Look natural.',up:'Silk is sweating. I can see it from here.',down:'Breathe. The tape’s what matters.',mp:'Finish her. I’ve got everything I need.',bad:'Got that one. Clear as day.'}},
    {opp:'CARMEN "LOWBALL" REYES',kit:'#ff6fb5',cfg:{miss:.06,sig:.057,wide:1.15,speed:1.08},fmt:{sets:1,games:3,short:1},rig:.14,
     before:[['SILK','Fault. And out. And... out again. My, my, you’re having a terrible night.','velvet'],['YOU','Smile for the camera, Silk.']],
     taunt:'Moretti says you’re done after tonight. I just get to do it in public.',win:'You’re living on borrowed time and you just took my match. Respect.',lose:'Bye, Eastside.',
     txt:{from:'HOSS',start:'(smuggled phone) Kid. Whatever they say, DON’T LOSE FOR ME.',up:'That’s my player.',down:'You’re thinking about me. Stop it. Think about the ball.',mp:'Do it.',bad:'Silk always did have soft hands.'}}],
  outro:[['NAR','The tape is ugly. Twenty-three bought calls in two matches. Enough to bury Silk, and Moretti with him.','dark'],
    ['ROSA','Who gets it? Hand it to me and I trade it for my brother’s freedom and Coach’s. Or we go big and let the whole city see it.'],
    {q:'Rosa holds out her hand for the tape. Who gets it?',choice:[['GIVE IT TO ROSA','YOU','It’s your brother. You decide what it’s worth.','rosa'],
             ['SEND IT TO A REPORTER','YOU','No more deals. Everybody sees it. Tonight.','press']]},
    {if:'press',then:[['NAR','By morning the headline is everywhere: IS THE VELVET CIRCUIT RIGGED?','street'],['MORETTI','(screaming down the phone) Who gave them the TAPE?!']],
                 else:[['ROSA','I’ll keep it close. One copy. One chance.'],['MORETTI','I hear you’ve been making home movies. Cute.']]},
    ['MORETTI','You’re going to play the Machine. In front of everybody.']]},
 {t:'THE DEBT',tag:'Rosa’s brother',
  ev:{i:'📒',n:'THE LEDGER',d:'Every fixed match for five years and every debt Moretti owns, in his own handwriting. Rosa lifted it from his office.'},
  intro:[['ROSA','They moved my brother’s debt onto me. If you lose your next match, I owe everything.','rain'],
    {if:'press',then:[['ROSA','Since that tape hit the papers, Moretti isn’t making money. He’s making examples.']],
                 else:[['ROSA','I offered Moretti the tape. He laughed and doubled the debt. So now we do it your way.']]},
    ['HOSS','(phone, crackling) Kid... don’t you dare lose for me. Either of you.'],
    ['YOU','Nobody’s losing on purpose ever again.']],
  matches:[{opp:'"SAINT" SOFIA MARCHETTI',kit:'#ffd23a',cfg:{miss:.05,sig:.053,wide:1.2,speed:1.1},fmt:{sets:1,games:3,short:1},rig:.12,
     taunt:'They call me Saint because I’ve never lost. Not once. Pray, Eastside.',win:'...I don’t understand. I don’t LOSE.',lose:'Amen.',
     txt:{from:'ROSA',start:'While she’s on court, I’m in Moretti’s office.',up:'Found a safe. Keep her busy.',down:'Slow it down. I need more time.',mp:'GOT IT. Finish her.',bad:'Silk again. Ignore him. Win.'}},
    {opp:'THE MORETTI TWIN',kit:'#101830',cfg:{miss:.045,sig:.05,wide:1.2,speed:1.12},fmt:{sets:1,games:3,short:1},rig:.15,
     before:[['MORETTI','My niece. She has never lost a match. She has never been allowed to.','velvet'],
       {q:'The Twin is taping her grip alone in the tunnel. Nobody talks to her.',choice:[['TALK TO HER','YOU','Hey. Good luck out there. I mean it.','twin'],['LEAVE HER BE','YOU','Not my problem. Not tonight.','notwin']]}],
     taunt:'My uncle owns this building. And the umpire. And you, after tonight.',win:'(very quietly) ...Uncle is going to be so angry.',lose:'Family business.',
     txt:{from:'UNKNOWN NUMBER',start:'You don’t beat family.',up:'Mr. M is standing up in his box. That’s never good.',down:'Smart.',mp:'Think VERY carefully.',bad:'The chair belongs to the family.'}}],
  outro:[{if:'twin',then:[['NAR','The Twin stops at the tunnel. She mouths two words: thank you.','velvet']],else:[['NAR','The Twin walks off without shaking your hand. Moretti doesn’t clap.','velvet']]},
    ['ROSA','(out of breath) I got the ledger. Every fixed match. Every debt. His handwriting.'],
    ['ROSA','Final’s in three days. We go live. Every camera in the city, pointed at that umpire chair.']]},
 {t:'THE MACHINE',tag:'Game, set, and the truth',
  ev:{i:'🏆',n:'THE CLEAN TROPHY',d:'The first trophy the Velvet Circuit ever gave away honestly. It’s heavier than it looks.'},
  intro:[['MILA','They say you play angry. Good. Angry players break.','velvet'],
    ['MORETTI','Lose the final, kid, and the old man walks out of that warehouse. Win it, and nobody walks anywhere.'],
    {if:'press',then:[['ROSA','Every news van in the city is parked outside. The ledger goes live with the stream.']],
                 else:[['ROSA','The stream is live. Forty thousand people watching. The tape and the ledger go up the second you win.']]},
    ['YOU','Hey, Silk. Wave to the internet.'],
    {q:'One last breath before the final. Who are you playing for?',choice:[['FOR COACH','YOU','This one’s for you, Coach. Every point.','forcoach'],['FOR THE EASTSIDE','YOU','This is for every kid on those chain-link courts.','foreast']]}],
  matches:[{opp:'MILA "THE MACHINE" VOLKOV',kit:'#e8ff3a',cfg:{miss:.035,sig:.046,wide:1.25,speed:1.15},fmt:{sets:1,games:4,short:1},rig:.1,
     taunt:'I have played four hundred matches. I lost none. I do not intend to start with you.',win:'...Interesting. I would like a rematch. A real one.',lose:'As expected.',
     txt:{from:'ROSA',start:'Stream’s at 40,000. Coach is watching from somewhere. Make it count.',up:'60,000 watching. Chat is going insane.',down:'She’s a machine. Machines don’t adapt. You do.',mp:'Everybody’s watching. Close it out.',opmp:'Not like this. FIGHT.',bad:'Silk just stole one on a live stream. 80,000 people saw it.'}}],
  outro:[['NAR','Match point. The ball clips the line. Silk opens his mouth to call it out, and looks up at the camera.','velvet'],
    ['SILK','...In. The ball is in. Game, set, and match.'],
    ['NAR','Sirens upstairs. The Velvet Circuit empties in four minutes flat. Moretti doesn’t make it to the car.','fire'],
    {if:'took',then:[['NAR','You drop Moretti’s envelope on the evidence table. Every dollar, still inside.']]},
    {if:'press',then:[['NAR','The front page the next morning has two pictures: Moretti in handcuffs, and you holding a trophy nobody paid for.','dawn']],
                 else:[['NAR','Rosa’s brother walks out of the precinct a free man. Rosa doesn’t say anything. She just hugs him for a long time.','dawn']]},
    ['HOSS','You played to win, kid. Every single point.'],
    {if:'forcoach',then:[['HOSS','You played for an old man who threw his own final. Kid... that means everything.']],else:[['NAR','Back on the Eastside, kids paint new lines on the cracked concrete. Somebody writes your name on the wall.','dawn']]},
    ['ROSA','So. Same time next week? Real courts this time. No strings.'],
    ['NAR','THE END. ...for now.','dawn']]}];
// the two endings (decided by who got the tape), with a word on the other choices you made
const ENDINGS={press:{t:'FRONT PAGE',d:'You gave the tape to the city. The whole Velvet Circuit fell in one morning.'},
  rosa:{t:'FAMILY FIRST',d:'You trusted Rosa with the tape. Her brother walked free, and the Circuit fell anyway.'}};
/* mid-match story checkpoints, keyed by opponent: 'mid' fires once the match is about halfway, 'down' the first time the
   rival leads by two games, 'close' at the first match point (either side). At most two fire in one match. */
const BEATS={
 'TIA "TWO-STEP" RAMOS':{
  mid:[['NAR','Changeover. The black sedan has moved closer to the fence.','street'],['HOSS','Don’t look at the car. Look at the ball. The car can’t hit a backhand.']],
  down:[['RIVAL','Rent’s due Friday, right? Hope your landlord takes IOUs.'],['YOU','Not losing to her. Not today.']],
  close:[['HOSS','One point. Breathe. Then hit it like it owes you money.']]},
 'DEE "HAMMER" KOWALSKI':{
  mid:[['NAR','The sedan window rolls down an inch. A cigar glows inside.','street'],['SUIT','Keep going, kid. The man in the car is enjoying the show.']],
  down:[['RIVAL','They’re here for ME. Sit down and let the grown-ups play.']],
  close:[['HOSS','This is the one, kid. Whatever happens next, you earned it.']]},
 'VALENTINA "VIPER" CRUZ':{
  mid:[['NAR','Upstairs, the bookies are changing the odds. In your favor. That’s never good.','velvet'],['SUIT','The boss says you’re playing too well. Keep the score close. Make it pretty.']],
  down:[['RIVAL','Look at your hands shaking. The Velvet does that to people.']],
  close:[['MORETTI','Win this one, kid. I want to see what you’re worth.']]},
 'NADIA "ICE" PETROVA':{
  mid:[['SUIT','Reminder. Straight games. You lose. The line is set.','velvet'],['YOU','Then the line’s about to be wrong.']],
  down:[['RIVAL','Good. Now you are playing like they paid you to.']],
  close:[['NAR','The room goes silent. Every bet in the building rides on this point.','velvet'],['MORETTI','Don’t you dare.']]},
 'LENA "SWITCHBLADE" ORTIZ':{
  mid:[['SILK','Out. ...What? I said out. Play on.','velvet'],['ROSA','He’s calling it for her. Every close ball. Don’t argue. Just hit it further inside the lines.']],
  down:[['RIVAL','You can’t beat me AND the chair, Eastside.'],['YOU','Watch me.']],
  close:[['HOSS','(text) Garage is gone but I’m fine. Win it, kid. For both of us.']]},
 'ROSA VEGA':{
  mid:[['RIVAL','They’re watching me. If I let up, my brother pays. So I won’t.','velvet'],['YOU','Then don’t. Beat me for real, or lose for real.']],
  down:[['SILK','Game, Miss Vega. Lovely. Exactly as planned.']],
  close:[['ROSA','Whatever happens on this point... it isn’t personal.']]},
 'BRANKA "THE WALL" HOLT':{
  mid:[['NAR','A buzz in your pocket. Unknown number. Another photo of Coach.','dark'],['MORETTI','(phone) Still winning, kid? The old man is getting thirsty.']],
  down:[['RIVAL','Wall, kid. You keep running into the wall.']],
  close:[['ROSA','Camera’s rolling. Every call Silk makes right now goes on the tape.']]},
 'CARMEN "LOWBALL" REYES':{
  mid:[['SILK','Fault. Fault. Out. You’re having a terrible night, aren’t you?','dark'],['YOU','Keep talking, Silk. The camera loves you.']],
  down:[['RIVAL','In public, I said. Look how many people are watching you lose.']],
  close:[['NAR','Silk’s hand drifts to his headset. Someone upstairs is giving orders.','dark'],['YOU','Not this time.']]},
 '"SAINT" SOFIA MARCHETTI':{
  mid:[['ROSA','They moved the debt again. If you lose, they come for me tonight.','dark'],['YOU','Then I don’t lose.']],
  down:[['RIVAL','Saints don’t lose, Eastside. We just wait for sinners to break.']],
  close:[['MORETTI','(phone) Lose this one and I’ll forget the tape. Win it and I’ll remember you forever.']]},
 'THE MORETTI TWIN':{
  mid:[['NAR','Moretti leans forward in his box. For the first time, he looks worried.','fire'],['RIVAL','Uncle says end it. So I’m ending it.']],
  down:[['SILK','Game to the family. As it should be.']],
  close:[['HOSS','(smuggled phone) I can hear the crowd from in here, kid. Make them louder.']]},
 'MILA "THE MACHINE" VOLKOV':{
  mid:[['ROSA','Forty thousand watching the stream. Silk just looked at the camera and went white.','dawn'],['MORETTI','Lose. The. Final.']],
  down:[['RIVAL','Machines do not get tired. You do.']],
  close:[['HOSS','(phone) You played to win, kid. Now finish it.'],['YOU','For Coach. For Rosa. For every match they ever bought.']]}
};
/* ===== ASK BEFORE YOU PLAY =====
   At the start of every chapter you can ask about the people and the story before the first match. Each question opens
   a short voiced scene; ask as many as you like, or tap LET'S PLAY. Questions you've asked drop off the list. */
const ASK=[
 [['Coach, why do you even care?',[['HOSS','Forty years I’ve watched kids with real swings quit because rent came first. You’re not quitting on my watch.'],['HOSS','Besides. Somebody’s gotta carry my bag.']]],
  ['Who runs these courts?',[['NAR','Tia Ramos runs the Eastside courts. Winner takes the pot. Loser buys the tape for the nets.','rain'],['HOSS','She dances around the baseline like it’s a ballroom. Make her run instead.']]],
  ['What’s that car by the fence?',[['NAR','A black sedan, tinted windows. Parked by the fence three Fridays straight.','street'],['HOSS','Moretti money. Whatever they’re shopping for, it ain’t tennis lessons.']]]],
 [['Who is Vic Moretti?',[['HOSS','Vic Moretti owns half the docks and every bookie on the East Side. The tennis is just how he washes the money.'],['HOSS','He never raises his voice. He doesn’t need to.']]],
  ['Coach, what happened in ’98?',[['HOSS','The ’98 city final. I was up a set and a break. Then a man in a gray suit sat down next to my mother.'],['HOSS','I lost in straight sets. She never knew why.']]],
  ['How does the fix work?',[['SUIT','Simple, kid. The crowd bets on the favorite. The favorite trips. We collect on the long shot.','velvet'],['SUIT','Everybody wins. Except the people who bet.']]]],
 [['Why does Rosa lose on purpose?',[['ROSA','My brother Danny borrowed forty grand from Moretti for a restaurant. The restaurant burned. The debt didn’t.'],['ROSA','Every match I throw takes a little off. At this rate he’s free when I’m sixty.']]],
  ['Who is the Gray Suit?',[['ROSA','Nobody knows his real name. He collects the money and delivers the messages.'],['ROSA','If he’s smiling at you, start running.']]],
  ['Can I trust Rosa?',[['HOSS','Trust is expensive around here, kid. But she warned you before the match. Moretti’s people don’t do that.'],['HOSS','Keep her close. Keep your eyes open.']]]],
 [['Who is Silk?',[['ROSA','Benny Silk. Used to call matches on the pro tour, until they caught him taking money in Miami.'],['ROSA','Moretti gave him a chair and a headset. He’s been calling it crooked ever since.']]],
  ['What’s in Silk’s headset?',[['ROSA','Moretti’s bookie, live. Every time the odds swing, Silk hears it in his ear and makes the call.'],['ROSA','We record that, and we’ve got them both.']]],
  ['Where are they keeping Coach?',[['ROSA','Warehouse 9, down on the docks. Two guards at night, four in the day.','dark'],['ROSA','He’s alive. Moretti needs him alive, as long as you’re still playing.']]]],
 [['What’s in the ledger?',[['ROSA','Every match Moretti ever fixed. Who bet, who lost, who got paid.'],['ROSA','It’s all in his handwriting. Juries love handwriting.']]],
  ['Who is the Moretti Twin?',[['NAR','Moretti’s niece. Raised on his private court since she was six. She has never played a match she was allowed to lose.','velvet'],['NAR','Nobody ever asked her if she wanted to play at all.']]],
  ['Is Coach okay?',[['HOSS','I’m fine, kid. The food’s terrible and the guard snores. Go win your match.']]]],
 [['Who is Mila Volkov?',[['NAR','Four hundred matches. Zero losses. Moretti bought her contract when she was sixteen.','velvet'],['NAR','Some say she’s never lost. Others say she’s never been allowed to try.']]],
  ['What’s the plan for the final?',[['ROSA','You win. The stream goes live. The ledger and the tape hit every phone in the city at once.'],['ROSA','After that, Moretti can’t buy his way out.']]],
  ['What if I lose?',[['HOSS','Then you lose honest, get up, and play the next one. That’s all tennis ever was, kid.']]]]];

/* ---------- saved progress (chapters done, the choices you made, evidence found) ---------- */
const KEY='aceStory1';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const norm=s=>{s.done=s.done||{};s.at=s.at||{};s.flags=s.flags||{};return s};
let SV=norm(load());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
const unlockedAll=()=>/[?&#]unlock\b/.test(location.href)||SV.full||!!(window.ACE_TESTER&&window.ACE_TESTER.on());
const open=i=>i===0||!!SV.done[i-1]||!!(window.ACE_TESTER&&window.ACE_TESTER.on());
const locked=i=>!CH[i].free&&!unlockedAll();
const flag=f=>!!SV.flags[f];

/* ---------- screens ---------- */
const css=document.createElement('style');css.textContent=`
#stHub,#stScene,#stRes{position:fixed;inset:0;z-index:43;display:flex;align-items:center;justify-content:center;font-family:Nunito,system-ui,sans-serif;color:#eee;
  padding:max(10px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom));background:radial-gradient(120% 90% at 50% 15%,#2a0d12,#07060c 70%)}
#stHub.hide,#stScene.hide,#stRes.hide{display:none}
#stHub{background:radial-gradient(120% 90% at 50% 15%,#2a0d12,#07060c 70%),linear-gradient(180deg,#07060c,#07060c)}
#stHub::before{content:'';position:absolute;left:0;right:0;bottom:0;height:34%;pointer-events:none;opacity:.55;
  background:linear-gradient(0deg,#000 0,transparent 100%),
  linear-gradient(90deg,#000 0 6%,transparent 6% 8%,#000 8% 15%,transparent 15% 17%,#000 17% 21%,transparent 21% 24%,#000 24% 33%,transparent 33% 35%,#000 35% 41%,transparent 41% 44%,#000 44% 56%,transparent 56% 58%,#000 58% 63%,transparent 63% 66%,#000 66% 77%,transparent 77% 79%,#000 79% 86%,transparent 86% 88%,#000 88% 100%);
  -webkit-mask:linear-gradient(0deg,#000 40%,transparent 100%);mask:linear-gradient(0deg,#000 40%,transparent 100%)}
#stHub .box{position:relative;width:min(760px,100%);max-height:100%;overflow:auto;text-align:center}
.stLogo{font:40px/.95 'Luckiest Guy',Impact,sans-serif;color:#fff;letter-spacing:1px;text-shadow:0 4px 0 #3a0008,0 0 22px rgba(255,40,60,.45);margin:0}
.stLogo span{display:block;font-size:20px;color:#ff4d5e;letter-spacing:4px;text-shadow:0 2px 0 #000}
.stSub{font-size:12.5px;font-weight:800;color:#c9a0a6;margin:6px 0 8px;letter-spacing:.3px}
.stProg{display:flex;align-items:center;gap:8px;margin:0 auto 8px;max-width:420px;font:12px 'Luckiest Guy',Impact,sans-serif;color:#c9a0a6;letter-spacing:1px}
.stProg i{flex:1;height:8px;border-radius:5px;background:#2a1a20;overflow:hidden;border:1px solid #4a1d26}.stProg i b{display:block;height:100%;background:linear-gradient(90deg,#ff4d5e,#ffd23a)}
.stCh{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:8px;text-align:left}
.stCard{position:relative;border-radius:12px;padding:10px 12px 9px;background:linear-gradient(160deg,#1c1018,#0b0a12);border:2px solid #4a1d26;cursor:pointer;min-height:84px;box-shadow:0 4px 0 #000}
.stCard:active{transform:translateY(2px)}
.stCard h5{margin:0;font:12px 'Luckiest Guy',Impact,sans-serif;color:#ff6a78;letter-spacing:1.5px}
.stCard h4{margin:7px 0 3px;font:18px/1.05 'Luckiest Guy',Impact,sans-serif;color:#fff;letter-spacing:.5px}
.stCard p{margin:0;font-size:11.5px;font-weight:800;color:#a8909a;line-height:1.3}
.stCard .st{position:absolute;top:8px;right:10px;font:12px 'Luckiest Guy',Impact,sans-serif;padding:3px 7px 1px;border-radius:7px;background:#2a1a20;color:#c9a0a6}
.stCard.sdone{border-color:#2f7a4a}.stCard.sdone .st{background:#1f5c37;color:#bfffd5}
.stCard.snext{border-color:#ffd23a;box-shadow:0 0 16px rgba(255,210,58,.35),0 4px 0 #000;animation:stGlow 1.6s ease-in-out infinite alternate}.stCard.snext .st{background:#ffd23a;color:#2a1400}
@keyframes stGlow{to{box-shadow:0 0 26px rgba(255,210,58,.6),0 4px 0 #000}}
.stCard.slock{opacity:.55;cursor:default}.stCard.spay{border-style:dashed;border-color:#8a5cff}.stCard.spay .st{background:#3a2470;color:#e6dcff}
/* the case file */
.stFile{margin-top:10px;text-align:left}
.stFile h6{margin:0 0 5px;font:13px 'Luckiest Guy',Impact,sans-serif;color:#ffd23a;letter-spacing:2px}
.stFile .row{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}
.stEv{flex:0 0 auto;width:86px;border-radius:8px;padding:6px 4px 5px;text-align:center;background:#f3e6c8;color:#2a1a10;border:2px solid #000;box-shadow:3px 3px 0 #000;cursor:pointer;transform:rotate(-1.5deg)}
.stEv:nth-child(even){transform:rotate(1.5deg)}
.stEv i{display:block;font-style:normal;font-size:22px;line-height:1.1}.stEv b{display:block;font:10px/1.1 'Luckiest Guy',Impact,sans-serif;letter-spacing:.3px;margin-top:2px}
.stEv.no{background:#1c1018;color:#5a3a44;border-color:#3a1d26;box-shadow:none;cursor:default}.stEv.no i{filter:grayscale(1) brightness(.3)}
#stEvBox{position:fixed;inset:0;z-index:47;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.7)}#stEvBox.hide{display:none}
#stEvBox .c{width:min(330px,86vw);background:#f3e6c8;color:#2a1a10;border:4px solid #000;box-shadow:10px 10px 0 #ff4d5e;padding:16px;text-align:center;transform:rotate(-1deg);font-family:Nunito,system-ui,sans-serif}
#stEvBox .c i{font-style:normal;font-size:44px;display:block}#stEvBox .c b{display:block;font:22px 'Luckiest Guy',Impact,sans-serif;margin:4px 0}#stEvBox .c p{font-weight:800;margin:0 0 6px}
#stEvBox .c small{font:12px 'Luckiest Guy',Impact,sans-serif;color:#7a0f1c;letter-spacing:1px}
.stBtns{display:flex;gap:8px;margin-top:10px}
.stBtns button,#stRes button,.stPay button{font:18px/1 'Luckiest Guy',Impact,sans-serif;border:3px solid #000;border-radius:12px;padding:11px 14px 8px;cursor:pointer;box-shadow:0 4px 0 #000;min-height:46px;letter-spacing:.5px}
.stBtns .no{background:#fff;color:#1b1b2a}.stBtns .ctl{background:#2a1a40;color:#e6dcff;flex:1}.stBtns .go{background:#ff4d5e;color:#fff;flex:1.4}
/* comic scenes */
#stScene{padding:0;overflow:hidden;cursor:pointer}
#stScene .bg{position:absolute;inset:0;transition:background 1s}
#stScene .bg::after{content:'';position:absolute;inset:0;background:radial-gradient(rgba(0,0,0,.35) 1px,transparent 1.4px) 0 0/5px 5px;mix-blend-mode:multiply;opacity:.55}
#stScene .rainL{position:absolute;inset:-20%;background:repeating-linear-gradient(105deg,rgba(180,200,255,.0) 0 14px,rgba(180,200,255,.18) 14px 15px);animation:stRain .45s linear infinite;opacity:0;transition:opacity .6s}
#stScene.rain .rainL{opacity:1}@keyframes stRain{to{transform:translate(-30px,60px)}}
#stScene .page{position:relative;width:min(900px,96vw);height:min(560px,92vh);display:grid;grid-template-columns:minmax(120px,32%) 1fr;gap:14px;align-items:center}
#stScene .who{position:relative;aspect-ratio:3/4;max-height:86vh;border:4px solid #fff;border-radius:6px;background:#0b0a12;box-shadow:8px 8px 0 #000;transform:rotate(-1.5deg);overflow:hidden;transition:transform .3s}
#stScene .who canvas,#stScene .who svg{position:absolute!important;inset:0;width:100%!important;height:100%!important}
#stScene .who b{position:absolute;left:-4px;bottom:10px;font:16px/1 'Luckiest Guy',Impact,sans-serif;padding:7px 10px 4px;background:var(--c,#ffd23a);color:#000;border:3px solid #000;letter-spacing:.5px;transform:rotate(-2deg);max-width:92%}
#stScene.r .page{grid-template-columns:1fr minmax(120px,32%)}#stScene.r .who{order:2;transform:rotate(1.5deg)}
#stScene.nar .page{grid-template-columns:1fr}#stScene.nar .who{display:none}
#stScene .bub{position:relative;background:#fff;color:#111;border:4px solid #000;border-radius:18px;padding:16px 18px;font:800 clamp(15px,2.4vw,21px)/1.35 Nunito,system-ui,sans-serif;box-shadow:8px 8px 0 #000;min-height:3em}
#stScene.nar .bub{background:#ffe9a8;border-radius:4px;font-style:italic;font-weight:900;text-align:center;max-width:720px;margin:0 auto}
#stScene .bub::before{content:'';position:absolute;top:44%;left:-24px;border:12px solid transparent;border-right:14px solid #000}
#stScene .bub::after{content:'';position:absolute;top:calc(44% + 5px);left:-13px;border:7px solid transparent;border-right:9px solid #fff}
#stScene.r .bub::before{left:auto;right:-24px;border-right-color:transparent;border-left:14px solid #000}#stScene.r .bub::after{left:auto;right:-13px;border-right-color:transparent;border-left:9px solid #fff}
#stScene.nar .bub::before,#stScene.nar .bub::after{display:none}
#stScene.rival .bub{background:#1a0a10;color:#fff;border-color:#ff4d5e;box-shadow:8px 8px 0 #000,0 0 18px rgba(255,77,94,.35)}#stScene.rival .bub::after{border-right-color:#1a0a10}
#stScene.rival.r .bub::after{border-right-color:transparent;border-left-color:#1a0a10}#stScene.rival .bub::before{border-right-color:#ff4d5e}#stScene.rival.r .bub::before{border-right-color:transparent;border-left-color:#ff4d5e}
#stScene .tap{position:absolute;right:14px;bottom:10px;font:13px 'Luckiest Guy',Impact,sans-serif;color:rgba(255,255,255,.7);letter-spacing:1px;animation:stBlink 1s infinite alternate}
@keyframes stBlink{to{opacity:.35}}
#stScene .skip{position:absolute;top:max(10px,env(safe-area-inset-top));right:12px;z-index:2;font:14px 'Luckiest Guy',Impact,sans-serif;background:rgba(0,0,0,.6);color:#fff;border:2px solid #fff;border-radius:9px;padding:7px 10px 4px;cursor:pointer}
#stScene .chap{position:absolute;top:max(10px,env(safe-area-inset-top));left:12px;font:13px 'Luckiest Guy',Impact,sans-serif;color:#ff6a78;letter-spacing:2px;text-shadow:0 2px 0 #000}
#stScene .choice{display:flex;gap:10px;margin-top:12px}
#stScene .choice button{flex:1;font:17px/1.1 'Luckiest Guy',Impact,sans-serif;border:3px solid #000;border-radius:10px;padding:12px 8px 9px;cursor:pointer;box-shadow:5px 5px 0 #000;background:#ffd23a;color:#1b1b2a;animation:chIn .4s both cubic-bezier(.2,1.5,.4,1)}
#stScene .choice button+button{background:#ff4d5e;color:#fff;animation-delay:.12s}
@keyframes chIn{from{transform:translateY(20px) scale(.8);opacity:0}}
#stScene .choice small{display:block;width:100%;font:11px 'Luckiest Guy',Impact,sans-serif;color:#ffd23a;letter-spacing:2px;text-align:center;margin-bottom:-4px}
#stScene .choice{flex-wrap:wrap}
#stRes .box,.stPay{width:min(440px,100%);text-align:center}
#stRes h2{margin:0;font:44px/1 'Luckiest Guy',Impact,sans-serif;color:#fff;text-shadow:0 4px 0 #000}
#stRes .w{color:#ffd23a}#stRes .l{color:#ff4d5e}
#stRes p{font-weight:800;color:#c9a0a6;margin:8px 0 12px}
#stRes .rq{display:flex;gap:10px;align-items:center;text-align:left;margin:10px 0;background:#1a0a10;border:2px solid #ff4d5e;border-radius:12px;padding:8px 10px}
#stRes .rq canvas{position:static!important;width:54px!important;height:54px!important;border:2px solid #fff;border-radius:6px;flex:0 0 auto}
#stRes .rq div{font:800 14px/1.3 Nunito,system-ui,sans-serif;color:#fff}#stRes .rq div b{display:block;font:12px 'Luckiest Guy',Impact,sans-serif;color:#ff8a96;letter-spacing:1px}
#stRes .end{font:13px 'Luckiest Guy',Impact,sans-serif;color:#ff8a96;letter-spacing:3px}
#stRes button{display:block;width:100%;margin:8px 0 0}#stRes .go{background:#ffd23a;color:#2a1400}#stRes .no{background:#fff;color:#1b1b2a}#stRes .alt{background:#2a1a40;color:#e6dcff}
.stPay{border:3px dashed #8a5cff;border-radius:16px;padding:14px;background:rgba(20,10,40,.6);margin-top:10px}
.stPay h3{margin:0 0 4px;font:24px 'Luckiest Guy',Impact,sans-serif;color:#e6dcff}.stPay p{color:#b8a8e0!important}
/* texts in the middle of a match */
#stPhone{position:fixed;left:50%;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 12px);z-index:22;pointer-events:none;width:min(330px,44vw);transform:translate(-50%,140%);opacity:0;
  transition:transform .35s cubic-bezier(.2,1.4,.4,1),opacity .25s;background:rgba(12,12,20,.92);border:2px solid rgba(255,255,255,.28);border-radius:16px;padding:8px 12px 9px;box-shadow:0 8px 24px rgba(0,0,0,.45);font-family:Nunito,system-ui,sans-serif}
#stPhone.on{transform:translate(-50%,0);opacity:1}
#stPhone b{display:flex;align-items:center;gap:6px;font:12px 'Luckiest Guy',Impact,sans-serif;letter-spacing:1px;color:#7fe3ff}#stPhone b::before{content:'💬';font-size:13px}
#stPhone.threat b{color:#ff6a78}#stPhone.threat{border-color:rgba(255,77,94,.6)}
#stPhone span{display:block;color:#fff;font-weight:800;font-size:14px;line-height:1.3;margin-top:2px}
@media (orientation:portrait){#stPhone{width:min(330px,80vw);bottom:calc(max(10px,env(safe-area-inset-bottom)) + 200px)}}
@media (max-height:460px){.stLogo{font-size:30px}.stLogo span{font-size:15px}.stCard{min-height:70px;padding:8px 10px 7px}.stCard h4{font-size:16px}
  #stScene .page{height:94vh}#stScene .bub{padding:12px 14px}}
@media (orientation:portrait){#stScene .page{grid-template-columns:1fr;grid-template-rows:auto 1fr;height:auto}#stScene .who{max-height:40vh;width:60vw;margin:0 auto}
  #stScene.r .page{grid-template-columns:1fr}#stScene.r .who{order:0}#stScene .bub::before,#stScene .bub::after{display:none}}
`;document.head.appendChild(css);
const el=(id,html)=>{const d=document.createElement('div');d.id=id;d.className='hide';d.innerHTML=html;document.body.appendChild(d);['pointerdown','pointerup','pointermove'].forEach(t=>d.addEventListener(t,e=>e.stopPropagation()));return d};
const hub=el('stHub','<div class="box"></div>');
const scene=el('stScene','<div class="bg"></div><div class="rainL"></div><div class="chap"></div><button class="skip">SKIP ▸▸</button><div class="page"><div class="who"></div><div><div class="bub"></div><div class="choice"></div></div></div><div class="tap">TAP ▸</div>');
const res=el('stRes','<div class="box"></div>');
const evBox=el('stEvBox','<div class="c"></div>');evBox.onclick=()=>evBox.classList.add('hide');
const phone=document.createElement('div');phone.id='stPhone';phone.innerHTML='<b></b><span></span>';document.body.appendChild(phone);

/* ---------- portraits for scenes ---------- */
const POR={};
[['me','ace_p1',.323,.33,.2],['op','ace_p2',.106,.26,.17]].forEach(([k,n,cx,cy,s])=>{const i=new Image();i.onload=()=>{POR[k]={i,cx,cy,s}};i.src='/api/art?n='+n});
const SIL={// noir silhouettes: head-and-shoulders shapes with a coloured rim light
  cap:'M60 210 Q60 150 100 140 Q80 118 82 92 Q84 62 112 58 L150 54 Q170 50 176 66 L150 70 Q158 86 156 104 Q152 126 132 140 Q172 150 172 210 Z',
  fedora:'M58 210 Q58 152 100 140 Q82 120 84 96 L70 92 Q90 82 92 64 Q118 40 146 62 Q150 82 168 90 L150 96 Q152 120 132 140 Q174 152 174 210 Z',
  boss:'M40 210 Q36 140 98 132 Q76 112 78 84 L64 80 Q86 70 90 54 Q120 34 150 54 Q154 70 176 80 L160 84 Q162 112 140 132 Q200 140 196 210 Z',
  headset:'M64 210 Q62 156 102 144 Q84 124 86 98 Q86 66 116 62 Q150 60 152 98 Q152 124 134 144 Q170 156 170 210 Z M80 96 Q80 56 118 54 Q156 56 158 96 L152 96 Q150 64 118 62 Q88 64 86 96 Z',
  woman:'M62 210 Q60 152 100 142 Q74 132 76 96 Q76 58 116 56 Q156 58 158 96 Q162 132 134 142 Q176 152 172 210 Z M150 70 Q176 84 170 130 Q162 106 152 96 Z',
  rival:'M58 210 Q58 150 100 140 Q76 128 78 94 Q78 58 116 55 Q154 58 156 94 Q158 128 134 140 Q176 150 176 210 Z M108 52 Q128 30 152 46 Q170 60 166 88 Q156 64 140 58 Z'};
function drawWho(box,c){box.innerHTML='';box.style.setProperty('--c',c.col||'#ffd23a');
  if(c.art&&POR[c.art]){const cv=document.createElement('canvas');cv.width=360;cv.height=480;const g=cv.getContext('2d'),P0=POR[c.art],W=P0.i.naturalWidth,H=P0.i.naturalHeight,s=P0.s*W;
    const bg=g.createRadialGradient(180,170,20,180,220,320);bg.addColorStop(0,'#3a2a5a');bg.addColorStop(1,'#07060c');g.fillStyle=bg;g.fillRect(0,0,360,480);
    g.drawImage(P0.i,P0.cx*W-s/2,P0.cy*H-s*.55,s,s*1.33,0,0,360,480);
    // a hard noir key light from one side
    const kl=g.createLinearGradient(0,0,360,0);kl.addColorStop(0,'rgba(0,0,0,.55)');kl.addColorStop(.6,'rgba(0,0,0,0)');kl.addColorStop(1,'rgba(255,60,80,.18)');g.fillStyle=kl;g.fillRect(0,0,360,480);
    box.appendChild(cv)}
  else{const p=SIL[c.sil]||SIL.cap;box.innerHTML=`<svg viewBox="0 0 240 240" preserveAspectRatio="xMidYMax slice"><defs><radialGradient id="sg" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#2a1a30"/><stop offset="1" stop-color="#07060c"/></radialGradient>
    <filter id="rim"><feMorphology operator="dilate" radius="2"/><feGaussianBlur stdDeviation="3"/></filter></defs><rect width="240" height="240" fill="url(#sg)"/>
    <rect y="160" width="240" height="80" fill="rgba(255,255,255,.04)"/><path d="${p}" fill="${c.col}" opacity=".7" filter="url(#rim)" transform="translate(5,0) scale(1.04)"/><path d="${p}" fill="#050407"/>
    ${c.sil==='boss'?'<circle cx="182" cy="118" r="4" fill="#ff7a2a"/><path d="M168 120 L182 118" stroke="#cfcfcf" stroke-width="5"/>':''}
    ${c.sil==='rival'?`<path d="M70 190 L176 176 L176 186 L70 200 Z" fill="${c.col}" opacity=".9"/>`:''}</svg>`}
  const tag=document.createElement('b');tag.textContent=c.n;box.appendChild(tag)}
const short=n=>(n||'').replace(/\s*"[^"]*"\s*/,' ').trim();
const nick=n=>((n||'').match(/"([^"]+)"/)||[])[1]||'';
// who is speaking: a cast member, or the rival of the match at hand (Rosa uses her painted portrait)
const BG={rain:'linear-gradient(180deg,#0b1424,#05070d)',street:'linear-gradient(180deg,#141018,#07060a), radial-gradient(circle at 80% 20%,rgba(255,180,60,.25),transparent 40%)',
  velvet:'radial-gradient(circle at 50% 0%,rgba(150,10,40,.55),transparent 60%),linear-gradient(180deg,#1a060c,#070308)',fire:'radial-gradient(circle at 50% 100%,rgba(255,90,20,.55),transparent 60%),linear-gradient(180deg,#1a0806,#050202)',
  dark:'linear-gradient(180deg,#07070b,#000)',dawn:'radial-gradient(circle at 50% 110%,rgba(255,190,120,.6),transparent 60%),linear-gradient(180deg,#1b2848,#0a0f20)'};
/* ---------- the scene player: comic panels, a painted cast that talks, voices, suspense ----------
   Like Ballpark Duel's story: every line drops in as a new comic panel (up to 3 stacked, the newest biggest), the speaker
   stands inside the panel, the bubble pops beside them, narration runs in a yellow caption bar.
   Every line has its recorded voice; the speaker's mouth follows the loudness of the clip (30 steps a second), the head
   bobs with it and the text types out in time with the voice. Hard beats slam in with a shake, a flash and a low hit;
   fire, sirens, lightning, a phone photo and a heartbeat under the threats and the choices. */
const ASSET=window.ACE_ASSET!=null?window.ACE_ASSET:'https://cdn.jsdelivr.net/gh/dominateubro/strike-duel@ace-art/';
const RIG=Object.assign({"hoss":[0.3506,0.3877,0.2344,0.1562],"moretti":[0.374,0.3994,0.2344,0.1562],"suit":[0.374,0.5342,0.2344,0.1562],"rosa":[0.3389,0.4922,0.2344,0.1562],"you":[0.3682,0.5381,0.2344,0.1562],"mila":[0.3594,0.5,0.2344,0.1562],"rva":[0.376,0.4502,0.2344,0.1562],"rvb":[0.3779,0.4736,0.2344,0.1562],"silk":[0.3604,0.4375,0.2344,0.1562],"valentina":[0.3594,0.4824,0.2344,0.1562],"nadia":[0.3662,0.4971,0.2344,0.1562],"lena":[0.4053,0.4492,0.2344,0.1562],"branka":[0.3389,0.4492,0.2344,0.1562],"carmen":[0.3818,0.4824,0.2344,0.1562],"sofia":[0.3916,0.2891,0.2344,0.1562],"twin":[0.3623,0.4893,0.2344,0.1562]},{"hero_f0":[0.3506,0.498,0.2344,0.1562],"hero_f1":[0.3584,0.5039,0.2344,0.1562],"hero_f2":[0.3652,0.5127,0.2344,0.1562],"hero_f3":[0.3662,0.5127,0.2344,0.1562],"hero_m0":[0.3594,0.5059,0.2344,0.1562],"hero_m2":[0.3633,0.5146,0.2344,0.1562],"hero_m3":[0.3643,0.5283,0.2344,0.1562],"hero_m1":[0.3682,0.5381,0.2344,0.1562]});
const HERO=()=>window.ACE_HERO?window.ACE_HERO.get():{g:'m',t:1};
// the line → clip map and each clip's loudness track travel with the clips
let VM={lines:{},env:{}};fetch(ASSET+'vo2/map.json').then(r=>r.ok?r.json():null).then(j=>{if(j&&j.lines)VM=j}).catch(()=>{});
const RIVP={"TIA \"TWO-STEP\" RAMOS":"rva","DEE \"HAMMER\" KOWALSKI":"rvb","VALENTINA \"VIPER\" CRUZ":"valentina","NADIA \"ICE\" PETROVA":"nadia","LENA \"SWITCHBLADE\" ORTIZ":"lena","ROSA VEGA":"rosa","BRANKA \"THE WALL\" HOLT":"branka","CARMEN \"LOWBALL\" REYES":"carmen","\"SAINT\" SOFIA MARCHETTI":"sofia","THE MORETTI TWIN":"twin","MILA \"THE MACHINE\" VOLKOV":"mila"};
const MENACE=/^(MORETTI|SUIT|SILK)$/;
const SLAM=/burns|tied to a chair|river|break easy|nobody walks|TO BE CONTINUED|Sirens|bought calls|OUT\.|Out\.|handcuffs|disappeared|gun|dead quiet/i;
const _PN=performance.now.bind(performance);let frozenAt=null,shift=0;const RN=()=>_PN();
let muted=false;try{muted=localStorage.getItem('aceVoMute')==='1'}catch(e){}
const scss=document.createElement('style');scss.textContent=`
#stScene{background:#0b0910}
@keyframes pnIn{from{opacity:0;transform:translateY(30px) scale(.94) rotate(var(--rt,0deg))}to{opacity:1}}
@keyframes breathe{from{transform:translateY(0)}to{transform:translateY(-1.2%)}}
@keyframes kbR{from{transform:translateX(-4%) scale(1.04)}to{transform:translateX(4%) scale(1.04)}}
@keyframes kbL{from{transform:translateX(4%) scale(1.04)}to{transform:translateX(-4%) scale(1.04)}}
@keyframes kbIn{from{transform:scale(1)}to{transform:scale(1.1)}}
@keyframes pop{from{transform:scale(.55);opacity:0}to{transform:none;opacity:1}}
@keyframes capIn{from{transform:translateY(-100%)}to{transform:none}}
#stScene>.page{display:none!important}
#stScene::before{content:'';position:absolute;inset:0;background:radial-gradient(rgba(255,255,255,.06) 1.2px,transparent 1.4px) 0 0/9px 9px;pointer-events:none}
#stScene .cmx{position:absolute;left:50%;transform:translateX(-50%);width:min(980px,96vw);top:calc(max(10px,env(safe-area-inset-top)) + 34px);bottom:max(14px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px;z-index:2}
#stScene .pn{position:relative;flex:1 1 0;min-height:0;border:5px solid #000;box-shadow:0 0 0 3px #f4efe2,7px 8px 0 3px rgba(0,0,0,.6);overflow:hidden;background:#07060c;
  transition:flex-grow .45s cubic-bezier(.2,1.2,.4,1),filter .35s,opacity .3s;animation:pnIn .45s cubic-bezier(.2,1.3,.4,1) both;transform-origin:50% 100%}
#stScene .pn:nth-child(odd){--rt:-.6deg}#stScene .pn:nth-child(even){--rt:.5deg}
#stScene .pn.now{flex-grow:1.9}
#stScene .pn:not(.now){filter:brightness(.5) saturate(.6)}
#stScene .pn:not(.now) .sb{transform:scale(.82);transform-origin:0 0;animation:none}#stScene .pn:not(.now) .sb.sl{transform-origin:100% 0}
#stScene .pn.out{flex-grow:.0001;opacity:0;border-width:0;margin-top:-10px}
#stScene .pn.slam{animation:pnSlam .5s cubic-bezier(.2,1.6,.4,1) both}
#stScene .pbg{position:absolute;inset:-8%;animation:kbR 11s linear both;filter:blur(1.5px) saturate(.8)}
#stScene .pn.nar .pbg{filter:blur(.5px) saturate(.9);animation-name:kbIn;animation-duration:9s}
#stScene .pn:nth-child(even) .pbg{animation-name:kbL}
#stScene .pbg::after{content:'';position:absolute;inset:0;background:radial-gradient(rgba(0,0,0,.35) 1px,transparent 1.4px) 0 0/5px 5px;mix-blend-mode:multiply}
#stScene .rn{position:absolute;inset:-30%;background:repeating-linear-gradient(105deg,transparent 0 14px,rgba(180,200,255,.2) 14px 15px);animation:stRain .45s linear infinite;pointer-events:none;z-index:2}
#stScene .ch{position:absolute;bottom:-38%;height:154%;aspect-ratio:1/1;z-index:1;animation:chIn .5s cubic-bezier(.2,1.2,.4,1) both}
#stScene .ch.l{left:-3%}#stScene .ch.r{right:-3%}
#stScene .ch .bd{position:absolute;inset:0;animation:breathe 2.6s ease-in-out infinite alternate;-webkit-mask-image:radial-gradient(ellipse 54% 60% at 50% 46%,#000 58%,transparent 100%);mask-image:radial-gradient(ellipse 54% 60% at 50% 46%,#000 58%,transparent 100%)}
#stScene .ch .hd{position:absolute;inset:0;transform-origin:50% 70%}
#stScene .ch img{position:absolute;display:block;pointer-events:none;user-select:none}
#stScene .ch .pf{inset:0;width:100%;height:100%}
#stScene .ch .mo{opacity:0;will-change:opacity,transform}
#stScene .ch.push{animation:chIn .5s cubic-bezier(.2,1.2,.4,1) both,kbIn 7s .5s ease-out both}
#stScene .ch svg{position:absolute;inset:0;width:100%;height:100%}
#stScene .pn.threat::after{content:'';position:absolute;inset:0;z-index:2;pointer-events:none;box-shadow:inset 0 0 60px 10px rgba(200,0,30,.55);animation:hb 1.1s ease-in-out infinite}
@keyframes hb{0%,40%,100%{opacity:.35}15%,55%{opacity:1}}
#stScene .spd{position:absolute;inset:-20%;z-index:0;background:repeating-conic-gradient(from 0deg at var(--sx,30%) 60%,rgba(255,255,255,.13) 0 1.2deg,transparent 1.2deg 7deg);animation:spd .25s steps(2) infinite;pointer-events:none}
@keyframes spd{50%{transform:rotate(1.5deg)}}
#stScene .sb{position:absolute;top:9%;max-width:56%;padding:10px 14px 11px;background:#fff;color:#111;border:3px solid #000;border-radius:20px;font:900 clamp(13px,2.05vw,18px)/1.28 Nunito,system-ui,sans-serif;
  box-shadow:4px 5px 0 rgba(0,0,0,.7);animation:pop .3s cubic-bezier(.2,1.7,.4,1) both;z-index:3;min-width:110px}
#stScene .sb b{display:block;font:11px 'Luckiest Guy',Impact,sans-serif;letter-spacing:1.5px;margin-bottom:3px;color:var(--c,#a3121f);-webkit-text-stroke:.3px #000}
#stScene .sb.sl{left:auto;right:4%}#stScene .sb.sr{left:4%}
#stScene .sb::after{content:'';position:absolute;bottom:-15px;border:9px solid transparent;border-top:15px solid #000}
#stScene .sb.sl::after{left:14px;transform:skewX(35deg)}#stScene .sb.sr::after{right:14px;transform:skewX(-35deg)}
#stScene .sb.dark{background:#16070c;color:#fff;border-color:#ff4d5e;box-shadow:4px 5px 0 #000,0 0 18px rgba(255,77,94,.4)}
#stScene .sb.dark::after{border-top-color:#ff4d5e}
#stScene .sb.yell{font-size:clamp(15px,2.5vw,22px);border-radius:6px;transform:rotate(-1deg)}
#stScene .sb.think{border-style:dashed;border-radius:28px;background:#f3f0ff}
#stScene .sb.think::after{border:0;width:12px;height:12px;border-radius:50%;background:#f3f0ff;outline:3px solid #000;bottom:-20px;box-shadow:-14px 12px 0 -3px #f3f0ff}
#stScene .sb i.cur{display:inline-block;width:.5em;height:.9em;vertical-align:-1px;background:currentColor;opacity:.6;animation:stBlink .45s infinite alternate;margin-left:2px}
#stScene .cap{position:absolute;left:0;right:0;top:0;padding:10px 14px 11px;background:#ffe14d repeating-linear-gradient(0deg,rgba(120,80,20,.06) 0 2px,transparent 2px 5px);color:#111;border-bottom:4px solid #000;
  font:800 italic clamp(13px,2vw,17px)/1.32 Nunito,system-ui,sans-serif;z-index:3;animation:capIn .32s ease-out both}
#stScene .stamp{position:absolute;left:50%;top:58%;z-index:3;transform:translate(-50%,-50%) rotate(-6deg);font:clamp(30px,6vw,60px)/1 'Luckiest Guy',Impact,sans-serif;color:#ff2a3c;letter-spacing:2px;
  border:5px solid #ff2a3c;padding:8px 18px 2px;text-shadow:0 3px 0 #000;box-shadow:0 0 0 3px #000;animation:stampIn .5s .3s cubic-bezier(.2,1.8,.4,1) both;white-space:nowrap}
@keyframes stampIn{from{transform:translate(-50%,-50%) rotate(-6deg) scale(3);opacity:0}}
#stScene .photo{position:absolute;left:50%;top:56%;width:min(34%,46vh);aspect-ratio:1/1.1;z-index:2;transform:translate(-50%,-50%) rotate(4deg);background:#f5f1e6;padding:6px 6px 22px;box-shadow:0 10px 30px #000;animation:phIn .7s .2s cubic-bezier(.2,1.4,.4,1) both}
#stScene .photo div{width:100%;height:100%;background-size:cover;background-position:50% 30%;filter:grayscale(1) contrast(1.4) brightness(.6) sepia(.35)}
#stScene .photo::after{content:'UNKNOWN NUMBER';position:absolute;left:0;right:0;bottom:4px;text-align:center;font:10px 'Luckiest Guy',Impact,sans-serif;color:#a3121f;letter-spacing:2px}
@keyframes phIn{from{transform:translate(-50%,-30%) rotate(-12deg) scale(.4);opacity:0}}
#stScene .fire{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse 80% 60% at 50% 110%,rgba(255,120,20,.75),rgba(255,40,0,.25) 50%,transparent 75%);animation:flick .18s steps(2) infinite alternate;mix-blend-mode:screen}
#stScene .emb{position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(circle,#ffb347 0 1.5px,transparent 2px) 0 0/37px 41px,radial-gradient(circle,#ff6a1a 0 1px,transparent 1.6px) 13px 7px/23px 29px;animation:embUp 1.6s linear infinite;opacity:.9}
@keyframes flick{to{opacity:.7;transform:scaleY(1.04)}}@keyframes embUp{to{background-position:9px -82px,22px -58px}}
#stScene .siren{position:absolute;inset:0;z-index:2;pointer-events:none;animation:siren .6s steps(1) infinite;mix-blend-mode:screen}
@keyframes siren{0%{background:radial-gradient(ellipse at 15% 20%,rgba(255,30,50,.6),transparent 60%)}50%{background:radial-gradient(ellipse at 85% 20%,rgba(40,90,255,.6),transparent 60%)}}
#stScene .bolt{position:absolute;inset:0;z-index:4;background:#dfe8ff;opacity:0;pointer-events:none}
#stScene .bolt.go{animation:bolt .5s}
@keyframes bolt{0%,30%{opacity:.85}15%,45%{opacity:.1}100%{opacity:0}}
#stScene .flsh{position:fixed;inset:0;z-index:5;background:#fff;opacity:0;pointer-events:none}
#stScene .flsh.go{animation:flW .35s}
#stScene.shk .cmx{animation:pgShake2 .45s}
@keyframes pgShake2{10%,50%,90%{transform:translateX(calc(-50% - 7px)) translateY(3px)}30%,70%{transform:translateX(calc(-50% + 7px)) translateY(-3px)}}
@keyframes pnSlam{from{transform:scale(1.35) rotate(var(--rt,0deg));opacity:0}60%{transform:scale(.97)}to{transform:none;opacity:1}}
#stScene .choice{position:absolute;left:50%;transform:translateX(-50%);bottom:max(18px,env(safe-area-inset-bottom));width:min(760px,92vw);z-index:5;display:flex;gap:10px;flex-wrap:wrap;margin:0}
#stScene .choice:empty{display:none}
#stScene .choice button.q{background:#1c2b63!important;color:#fff!important;font-size:15px!important;min-width:calc(50% - 10px);animation-delay:0s!important}
#stScene .choice button.go{min-width:calc(50% - 10px);background:#ffd23a!important;color:#1b1b2a!important;border-color:#fff!important}
#stScene .choice small{animation:stBlink .7s infinite alternate}
#stScene .vol{position:absolute;top:max(10px,env(safe-area-inset-top));right:112px;z-index:6;font:14px/1 sans-serif;background:rgba(0,0,0,.6);color:#fff;border:2px solid #fff;border-radius:9px;padding:6px 9px;cursor:pointer}
#stScene .skip{z-index:6!important}#stScene .chap{z-index:6!important;right:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@media (max-width:520px){.chap{font-size:11px!important;letter-spacing:1px!important}}#stScene .tap{z-index:6!important}
#stScene.chz .tap{display:none}
@media (orientation:portrait){#stScene .sb{max-width:62%}#stScene .ch{height:auto;width:84%;bottom:-18vw}#stScene .ch.l{left:-10%}#stScene .ch.r{right:-10%}#stScene .sb{top:6%}}
`;document.head.appendChild(scss);
const cmx=document.createElement('div');cmx.className='cmx';scene.appendChild(cmx);
const choiceBox=scene.querySelector('.choice');scene.appendChild(choiceBox);
const flsh=document.createElement('div');flsh.className='flsh';scene.appendChild(flsh);
const vol=document.createElement('button');vol.className='vol';scene.appendChild(vol);
const setVol=()=>{vol.textContent=muted?'🔇':'🔊';vol.title=muted?'Voices off':'Voices on'};setVol();
vol.onclick=e=>{e.stopPropagation();muted=!muted;try{localStorage.setItem('aceVoMute',muted?'1':'0')}catch(x){}setVol();if(muted)stopVoice()};

/* sound design (through the game's own mixer) */
const AX=()=>typeof AC!=='undefined'&&AC&&typeof MG!=='undefined'&&MG?AC:null;
function tone(f,d,type,v,to,dl){const a=AX();if(!a)return;const t=a.currentTime+(dl||0),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.05)}
function hiss(d,v,fq,type,dl){const a=AX();if(!a||typeof NB==='undefined'||!NB)return;const t=a.currentTime+(dl||0),s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=NB;s.loop=true;f.type=type||'lowpass';f.frequency.value=fq;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(MG);s.start(t);s.stop(t+d+.05)}
const SFX={
  slam(){tone(72,.55,'sine',.55,38);hiss(.3,.22,800)},
  whoosh(){hiss(.32,.07,1800,'bandpass')},
  pop(){tone(520,.07,'triangle',.05,780)},
  thunder(){hiss(2.4,.3,260,'lowpass',.05);tone(42,1.6,'sine',.28,28,.05)},
  beat(){tone(60,.16,'sine',.42,38);tone(54,.18,'sine',.32,36,.2)},
  fire(){hiss(1.8,.16,900,'lowpass');hiss(1.2,.05,3200,'highpass',.2)},
  siren(){for(let i=0;i<4;i++){tone(700,.3,'sawtooth',.03,980,i*.6);tone(980,.3,'sawtooth',.03,700,i*.6+.3)}},
  buzz(){for(let i=0;i<3;i++)tone(150,.12,'square',.035,150,i*.16)},
  sting(){tone(98,1.2,'sawtooth',.06,92);tone(147,1.2,'sawtooth',.04,139);tone(196,1.2,'sawtooth',.03,185)}};

/* voices + lip-sync */
let au=null,raf=0,line=null;
function stopVoice(){if(au){try{au.pause()}catch(e){}au.onended=null;au=null}}
function speak(text,ch,bubTxt,cur,who){stopVoice();try{window.ACE_VOICE&&ACE_VOICE.hush()}catch(e){}let clip=VM.lines[text];
  // a female hero speaks your lines in her own voice (youf_NN mirrors you_NN)
  if(clip&&who==='YOU'&&HERO().g==='f'&&/^you_/.test(clip)&&VM.env['youf_'+clip.slice(4)])clip='youf_'+clip.slice(4);
  const env=clip?VM.env[clip]:null;
  const L=line={text,ch,bubTxt,cur,env,t0:RN(),dur:Math.max(900,text.length*34),done:false,m:0,shown:0};
  if(clip&&!muted){const a=new Audio(ASSET+'vo2/'+clip+'.mp3');a.preload='auto';au=a;
    a.onloadedmetadata=()=>{if(line===L&&isFinite(a.duration))L.dur=a.duration*1000};
    a.onended=()=>{if(au===a)au=null};
    // if the clip never arrives the line still plays out with typed text and a simulated mouth
    a.play().then(()=>{if(line===L)L.t0=RN()-a.currentTime*1000}).catch(()=>{if(au===a)au=null})}
  cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
function finishLine(){if(!line)return;line.done=true;line.shown=line.text.length;line.bubTxt.textContent=line.text;if(line.cur)line.cur.remove()}
function tick(){const L=line;if(!L){return}const now=RN(),live=au&&!au.paused&&L.env;
  const t=live?au.currentTime*1000:now-L.t0;
  // the text types in time with the voice (a little ahead of it, the way a reader reads)
  if(!L.done){const n=Math.min(L.text.length,Math.floor(L.text.length*Math.min(1,t/(L.dur*.88))));
    if(n!==L.shown){L.shown=n;L.bubTxt.textContent=L.text.slice(0,n)}if(n>=L.text.length){L.done=true;if(L.cur)L.cur.remove()}}
  // mouth: loudness of the clip at this instant (30 steps a second), or a talking rhythm drawn from the letters
  let target=0;
  if(live){const k=t/1000*30,i=Math.floor(k),f=k-i,e=L.env,a=(+e[i]||0),b=(+e[i+1]||0),v=a+(b-a)*f;
    // contrast against the quiet floor around this moment so the lips shut between syllables instead of hanging open
    let lo=9;for(let j=Math.max(0,i-6);j<=i+6&&j<e.length;j++){const x=+e[j];if(x<lo)lo=x}
    target=Math.max(0,(v-lo*.55)/(9-lo*.55))*(.72+.28*Math.abs(Math.sin(t/1000*Math.PI*5.5)))}
  else if(!L.done&&L.ch){const c=L.text[L.shown]||' ';target=/[aeiouyAEIOUY]/.test(c)?.85:/[\s.,!?…—-]/.test(c)?0:.45;target*=.75+.25*Math.sin(now/45)}
  L.m+=(target-L.m)*(target>L.m?.65:.35);
  if(L.ch&&L.ch.mo){const o=Math.max(0,Math.min(1,(L.m-.12)*1.45));L.ch.mo.style.opacity=o.toFixed(3);L.ch.mo.style.transform=`translateY(${(o*3).toFixed(2)}%) scaleY(${(.96+o*.08).toFixed(3)})`;
    L.ch.hd.style.transform=`translateY(${(-o*1.1).toFixed(2)}%) rotate(${(Math.sin(now/260)*o*.7).toFixed(2)}deg)`}
  const talking=live||!L.done||L.m>.02;if(talking)raf=requestAnimationFrame(tick);else if(L.ch&&L.ch.mo){L.ch.mo.style.opacity=0}}

/* a cast member standing in a panel (painted portrait with a mouth that opens; silhouette when there is no painting) */
function castOf(who){if(who==='YOU')return Object.assign({},CAST.YOU,{p:'hero_'+HERO().g+HERO().t});if(who==='RIVAL'&&curM){if(/ROSA/.test(curM.opp))return CAST.ROSA;return{n:short(curM.opp),p:RIVP[curM.opp]||'rva',col:curM.kit||'#ff4d5e',riv:1}}return CAST[who]||CAST.NAR}
function mkChar(pn,c,side,push){const d=document.createElement('div');d.className='ch '+side+(push?' push':'');const o={el:d};
  if(c.p&&RIG[c.p]){const r=RIG[c.p];d.innerHTML=`<div class="bd"><div class="hd"><img class="pf" alt="" src="${ASSET}cast/${c.p}.webp"><img class="mo" alt="" src="${ASSET}cast/${c.p}_mo.webp" style="left:${r[0]*100}%;top:${r[1]*100}%;width:${r[2]*100}%;height:${r[3]*100}%"></div></div>`;
    o.mo=d.querySelector('.mo');o.hd=d.querySelector('.hd');
    // painted art missing (offline / not hosted yet): fall back to the noir silhouette
    d.querySelector('.pf').onerror=()=>{d.innerHTML=silSvg(c);o.mo=null}}
  else d.innerHTML=silSvg(c);
  pn.appendChild(d);return o}
function silSvg(c){const p=SIL[c.sil]||SIL.rival;return`<svg viewBox="0 0 240 240" preserveAspectRatio="xMidYMax meet"><path d="${p}" fill="${c.col||'#888'}" opacity=".7" transform="translate(5,0) scale(1.04)"/><path d="${p}" fill="#050407"/></svg>`}
// painted backdrops behind every story scene (no more black screens): the rain-soaked Eastside courts, the street,
// Moretti's Velvet Room, the fire, Warehouse 9 at the docks and the final at dawn; a light tint keeps the text readable
const BGART={rain:['scene_rain','rgba(5,12,30,.28)'],street:['scene_street','rgba(20,10,5,.26)'],velvet:['scene_velvet','rgba(40,0,12,.26)'],fire:['scene_fire','rgba(30,8,0,.22)'],dark:['scene_dark','rgba(0,0,0,.3)'],dawn:['scene_dawn','rgba(40,20,10,.15)'],office:['scene_office','rgba(10,5,10,.25)']};
const artUrl=n=>ASSET?ASSET+'art/ace/'+n+'.webp':'art/'+n+'.webp';
setTimeout(()=>Object.values(BGART).forEach(a=>{new Image().src=artUrl(a[0])}),4000);
function bgCss(k){const a=BGART[k]||BGART.dark;return`linear-gradient(${a[1]},${a[1]}),linear-gradient(180deg,rgba(0,0,0,0) 40%,rgba(0,0,0,.6)),url(${artUrl(a[0])}) center/cover,${BG[k]||BG.dark}`}
let curM=null,Q=[],qi=0,onDone=null,bgNow='rain',lastP=null,boltT=0;
function newPanel(extra,slam){const p=document.createElement('div');p.className='pn now'+(extra?' '+extra:'')+(slam?' slam':'');
  p.innerHTML=`<div class="pbg" style="background:${bgCss(bgNow)}"></div>`+(bgNow==='rain'?'<div class="rn"></div>':'')+(bgNow==='fire'?'<div class="fire"></div><div class="emb"></div>':'');
  cmx.querySelectorAll('.pn').forEach(x=>x.classList.remove('now'));cmx.appendChild(p);
  const live=[...cmx.querySelectorAll('.pn:not(.out)')];if(live.length>(innerHeight<560?2:3)){const o=live[0];o.classList.add('out');setTimeout(()=>o.remove(),480)}
  lastP=p;return p}
function hit(){scene.classList.remove('shk');void scene.offsetWidth;scene.classList.add('shk');flsh.classList.remove('go');void flsh.offsetWidth;flsh.classList.add('go');SFX.slam();try{navigator.vibrate&&navigator.vibrate([40,30,60])}catch(e){}}
function lightning(p){const b=document.createElement('div');b.className='bolt';p.appendChild(b);requestAnimationFrame(()=>b.classList.add('go'));SFX.thunder()}
function playScene(list,chapLabel,done){if(!list||!list.length){done&&done();return}try{audioInit()}catch(e){}
  Q=list.slice();qi=0;onDone=done;scene.querySelector('.chap').textContent=chapLabel||'';bgNow='rain';cmx.innerHTML='';choiceBox.innerHTML='';
  // warm the painted cast for this scene so panels never pop in empty
  new Set(list.map(x=>Array.isArray(x)?x[0]:'YOU')).forEach(w=>{const c=castOf(w);if(c.p){const i=new Image();i.src=ASSET+'cast/'+c.p+'.webp';const m=new Image();m.src=ASSET+'cast/'+c.p+'_mo.webp'}});
  scene.classList.remove('hide');setTimeout(step,chapLabel?60:0)}
function step(){
  while(qi<Q.length&&Q[qi]&&Q[qi].if){const b=Q[qi];Q.splice(qi,1,...((flag(b.if)?b.then:b.else)||[]))}
  stopVoice();line=null;choiceBox.innerHTML='';scene.classList.remove('chz');
  if(qi>=Q.length){scene.classList.add('hide');cmx.innerHTML='';const f=onDone;onDone=null;f&&f();return}
  const it=Q[qi];
  if(it.ask){// ask before you play: every question opens a short scene, then comes back here until you're ready
    const left=it.ask.filter(a=>!it.used[a[0]]);
    if(!left.length){qi++;step();return}
    scene.classList.add('chz');const p=newPanel('');mkChar(p,castOf('YOU'),'l',false);
    const bub=document.createElement('div');bub.className='sb sl think';bub.innerHTML=`<b style="--c:#2fa0ff">YOU · BEFORE THE MATCH</b><span></span>`;p.appendChild(bub);
    bub.querySelector('span').textContent=Object.keys(it.used).length?'Anything else?':'Got a minute before the match. Ask about something?';
    choiceBox.insertAdjacentHTML('beforeend','<small>TAP A QUESTION TO LEARN MORE · OR JUST PLAY</small>');
    left.forEach(([lab,lines])=>{const b=document.createElement('button');b.className='q';b.textContent='❓ '+lab;b.onclick=e=>{e.stopPropagation();it.used[lab]=1;
      Q.splice(qi+1,0,...lines.map(l=>l.slice()),it);qi++;SFX.whoosh();step()};choiceBox.appendChild(b)});
    const go=document.createElement('button');go.className='go';go.textContent="LET'S PLAY ▸";go.onclick=e=>{e.stopPropagation();
      // jump past any later copy of this menu
      qi++;while(qi<Q.length&&Q[qi]===it)qi++;SFX.whoosh();step()};choiceBox.appendChild(go);return}
  if(it.choice){// you, thinking it over, while your heart pounds
    scene.classList.add('chz');const p=newPanel('threat');const ch=mkChar(p,castOf('YOU'),'l',true);
    const bub=document.createElement('div');bub.className='sb sl think';bub.innerHTML=`<b style="--c:#7a5cff">YOU · THINKING</b><span></span>`;p.appendChild(bub);
    bub.querySelector('span').textContent=it.q||'What do you do?';SFX.sting();
    let hb=setInterval(()=>{if(scene.classList.contains('hide')||!scene.classList.contains('chz')){clearInterval(hb);return}SFX.beat()},1100);
    choiceBox.insertAdjacentHTML('beforeend','<small>YOUR CHOICE · IT WILL BE REMEMBERED</small>');
    it.choice.forEach(([lab,who,reply,fl])=>{const b=document.createElement('button');b.textContent=lab;b.onclick=e=>{e.stopPropagation();clearInterval(hb);
      it.choice.forEach(o=>{if(o[3])delete SV.flags[o[3]]});if(fl)SV.flags[fl]=1;save();Q.splice(qi+1,0,[who,reply]);qi++;SFX.whoosh();step()};choiceBox.appendChild(b)});return}
  const [who,text,bg]=it,c=castOf(who);if(bg)bgNow=bg;
  const dram=SLAM.test(text),menace=MENACE.test(who)||(c.riv&&/[!]/.test(text)),yell=/!/.test(text)&&text.length<70;
  if(c.nar){const p=newPanel('nar',dram);
    const cap=document.createElement('div');cap.className='cap';p.appendChild(cap);
    if(/tied to a chair|A photo/i.test(text)){p.insertAdjacentHTML('beforeend',`<div class="photo"><div style="background-image:url(${ASSET}cast/hoss.webp)"></div></div>`);SFX.buzz();setTimeout(SFX.beat,500);p.classList.add('threat')}
    if(/burns|fire|flames/i.test(text)){p.insertAdjacentHTML('beforeend','<div class="fire"></div><div class="emb"></div>');SFX.fire()}
    if(/Sirens|police|cops|handcuffs/i.test(text)){p.insertAdjacentHTML('beforeend','<div class="siren"></div>');SFX.siren()}
    if(/buzzes|phone/i.test(text)&&!/photo/i.test(text))SFX.buzz();
    if(/TO BE CONTINUED/.test(text))p.insertAdjacentHTML('beforeend','<div class="stamp">TO BE CONTINUED</div>');
    else if(/FRONT PAGE|headline/i.test(text))p.insertAdjacentHTML('beforeend','<div class="stamp" style="color:#111;background:#f5f1e6;border-color:#111">RIGGED?</div>');
    if(dram)hit();else SFX.whoosh();
    if(bgNow==='rain'&&!dram&&RN()-boltT>9000&&Math.random()<.45){boltT=RN();setTimeout(()=>lightning(p),700)}
    speak(text,null,cap,null);return}
  // a speaking panel: you stand on the left, everyone else on the right; the bubble pops on the open side
  const side=who==='YOU'?'l':'r',p=newPanel(menace&&/MORETTI|SILK/.test(who)?'threat':'',dram);
  if(yell){const s=document.createElement('div');s.className='spd';s.style.setProperty('--sx',side==='l'?'22%':'78%');p.appendChild(s)}
  const ch=mkChar(p,c,side,menace);
  const bub=document.createElement('div');bub.className='sb '+(side==='l'?'sl':'sr')+(menace||c.riv?' dark':'')+(yell?' yell':'');bub.style.setProperty('--c',c.col||'#a3121f');
  bub.innerHTML=`<b></b><span></span><i class="cur"></i>`;bub.querySelector('b').textContent=c.n;p.appendChild(bub);
  if(dram)hit();else SFX.pop();
  if(menace&&/MORETTI/.test(who))setTimeout(SFX.beat,300);
  speak(text,ch,bub.querySelector('span'),bub.querySelector('.cur'),who)}
scene.addEventListener('click',e=>{if(e.target.closest('.choice')||e.target.closest('.skip')||e.target.closest('.vol'))return;if(Q[qi]&&(Q[qi].choice||Q[qi].ask))return;
  if(line&&!line.done){finishLine();return}qi++;step()});
scene.querySelector('.skip').onclick=e=>{e.stopPropagation();stopVoice();line=null;
  for(let i=qi;i<Q.length;i++){while(Q[i]&&Q[i].if){const b=Q[i];Q.splice(i,1,...((flag(b.if)?b.then:b.else)||[]))}if(Q[i]&&(Q[i].choice||(Q[i].ask&&i>qi))){qi=i;step();return}}
  qi=Q.length;step()};

window.__aceScene=playScene;

/* ---------- mid-match checkpoints: between points the match freezes and a story scene drops in ----------
   Each story rival has up to three: 'mid' (the match is about three quarters through its games), 'down' (the rival leads by
   two games) and 'close' (match point for either side). At most two play in one match. The game clock is frozen while the
   scene plays (performance.now holds still), so the point timers, the bots and the score all pick up exactly where they were. */
performance.now=function(){return frozenAt!=null?frozenAt:_PN()-shift};
function freeze(){if(frozenAt==null)frozenAt=_PN()-shift}
function thaw(){if(frozenAt!=null){shift=_PN()-frozenAt;frozenAt=null}}
let bt={m:null};
function inStory(){return LV.on&&curM&&LV.botCfg&&LV.oppName}
function gamesPlayed(T,me,op){return T.g[me]+T.g[op]+(T.hist||[]).reduce((s,h)=>s+(h[me]||0)+(h[op]||0),0)}
function beatTick(){requestAnimationFrame(beatTick);
  if(!inStory()){if(frozenAt!=null&&scene.classList.contains('hide'))thaw();bt.m=null;return}
  if(bt.m!==curM)bt={m:curM,n:0,fired:{},logN:(LV.log||[]).length,gm:0,low:0,run:0,streak:0,busy:false};
  const L=LV.log||[];if(L.length===bt.logN||bt.busy)return;
  const newE=L.slice(bt.logN);bt.logN=L.length;
  const me=LV.myTeam,op=me==='A'?'B':'A',T=LV.TS;if(!T||!T.g)return;
  // the booth: bad calls, hot streaks, comebacks
  newE.forEach(e=>{if(/^US /.test(e)){bt.run++}else bt.run=0;
    if(/BAD CALL/.test(e))setTimeout(()=>booth(Math.random()<.5?(Math.random()<.5?'bad:0':'bad:2'):(Math.random()<.5?'skipbad:1':'skipbad:3')),900)});
  if(bt.run===3&&!bt.streak){bt.streak=1;setTimeout(()=>booth('x:streak'),1100)}
  const gm=gamesPlayed(T,me,op),gameEnded=gm!==bt.gm;bt.gm=gm;bt.low=Math.max(bt.low,T.g[op]-T.g[me]);
  if(gameEnded&&bt.low>=2&&T.g[me]>=T.g[op]&&!bt.fired.comeback){bt.fired.comeback=1;setTimeout(()=>booth('x:comeback'),1300)}
  const B=BEATS[curM.opp];if(!B||bt.n>=2||game.phase!=='post')return;
  const f=curM.fmt||{games:6},half=(f.games||6)<=3&&!(f.sets>1)?1:Math.max(2,Math.ceil((f.games||6)*(f.sets>1?1.2:.75)));
  const mp=LV.peek&&(LV.peek(me)==='match'||LV.peek(op)==='match');
  let at=null;
  if(B.close&&!bt.fired.close&&mp)at='close';
  else if(B.down&&!bt.fired.down&&T.g[op]-T.g[me]>=2)at='down';
  else if(B.mid&&!bt.fired.mid&&gameEnded&&gm>=half)at='mid';
  if(!at)return;bt.fired[at]=1;bt.n++;bt.busy=true;
  setTimeout(()=>{if(!inStory()||game.phase!=='post'){bt.busy=false;return}
    freeze();SFX.sting();
    playScene(B[at],'',()=>{thaw();bt.busy=false;if(at!=='close'&&Math.random()<.6)setTimeout(()=>booth('x:back'),500)})},650)}
requestAnimationFrame(beatTick);

/* ---------- the broadcast booth's story lines: Big Dave introduces every rival, both of them react to Silk ---------- */
const BTXT={"intro:TIA \"TWO-STEP\" RAMOS": ["BIG DAVE", "Live from the Eastside public courts! In this corner, the queen of the chain-link nets, Tia Two-Step Ramos! And the kid nobody saw coming!"], "intro:DEE \"HAMMER\" KOWALSKI": ["BIG DAVE", "Dee The Hammer Kowalski, folks! Biggest serve on the Eastside, and there's a very expensive car parked by the fence tonight."], "intro:VALENTINA \"VIPER\" CRUZ": ["BIG DAVE", "Welcome to the Velvet Circuit, under the old Lyric Theater! First up for our rookie: Valentina The Viper Cruz!"], "intro:NADIA \"ICE\" PETROVA": ["BIG DAVE", "Nadia Ice Petrova takes the court. Folks, I'm told the betting line on this one is... very specific."], "intro:LENA \"SWITCHBLADE\" ORTIZ": ["BIG DAVE", "Lena Switchblade Ortiz! And look who's in the umpire chair tonight. Silk. Oh boy."], "intro:ROSA VEGA": ["BIG DAVE", "The Queen of the Velvet herself! Rosa Vega has never lost on this court! Ever!"], "intro:BRANKA \"THE WALL\" HOLT": ["BIG DAVE", "They call her The Wall! Branka Holt has never met a ball she couldn't send back!"], "intro:CARMEN \"LOWBALL\" REYES": ["BIG DAVE", "Carmen Lowball Reyes, folks. And the chair has been... generous to her lately."], "intro:\"SAINT\" SOFIA MARCHETTI": ["BIG DAVE", "Undefeated. Unbothered. Saint Sofia Marchetti! Somebody say a prayer for the kid."], "intro:THE MORETTI TWIN": ["BIG DAVE", "Ladies and gentlemen... the Moretti Twin. Family business, they say. I'm just going to call the match."], "intro:MILA \"THE MACHINE\" VOLKOV": ["BIG DAVE", "The final! Four hundred matches, zero losses! Mila The Machine Volkov! And forty thousand people watching the stream!"], "bad:0": ["BIG DAVE", "Another call from Silk that only Silk could see!"], "bad:2": ["BIG DAVE", "Out?! Folks, that ball had chalk on it!"], "x:back": ["BIG DAVE", "And we're back! What a moment, folks. This kid is not going quietly!"], "x:comeback": ["BIG DAVE", "Look at this comeback! The Eastside kid will NOT go away!"], "skipbad:1": ["SKIP", "I'd ask for a replay, but I think the replay's on Moretti's payroll too."], "skipbad:3": ["SKIP", "Fantastic eyesight on that umpire. Fantastic. Truly."], "x:streak": ["SKIP", "That's three points in a row. Somebody check the kid for batteries."]};let boothAu=null,boothT=0;
function booth(key){const clip=VM.booth&&VM.booth[key],t=BTXT[key];if(!t||!scene.classList.contains('hide'))return;
  const AV=window.ACE_VOICE;
  // one voice at a time: wait a moment for whoever has the mic, or skip this line
  if(AV&&AV.busy()){const w=AV.until-RN();if(!booth.__w&&w>0&&w<3000){booth.__w=1;setTimeout(()=>{booth.__w=0;booth(key)},w+200)}return}
  if(boothAu&&!boothAu.paused)return;
  const cap=document.getElementById('booth');
  if(cap){cap.className=t[0]==='SKIP'?'col on':'on';cap.querySelector('i').textContent='\u{1F399} '+t[0];cap.querySelector('span').textContent=t[1];
    clearTimeout(cap.__t);cap.__t=setTimeout(()=>cap.className='',Math.max(3500,t[1].length*70))}
  const est=Math.max(2500,t[1].length*62);if(AV)AV.hold(est);
  if(clip&&!muted){const a=new Audio(ASSET+'vo2/'+clip+'.mp3');a.volume=.95;boothAu=a;boothT=RN()+8000;
    a.onloadedmetadata=()=>{if(AV&&isFinite(a.duration)){AV.until=RN()+a.duration*1000+300}};
    a.onended=()=>{if(AV)AV.until=Math.min(AV.until,RN()+250)};a.play().catch(()=>{})}}
if(window.ACE_VOICE)ACE_VOICE.hushers.push(()=>{if(boothAu){try{boothAu.pause()}catch(e){}boothAu=null}});
(function vsHook(){const V=document.getElementById('lvV');if(!V){setTimeout(vsHook,400);return}let last=null;
  new MutationObserver(()=>{if(V.classList.contains('hide')){last=null;return}if(!LV.oppName||!LV.botCfg||last===LV.oppName)return;last=LV.oppName;
    setTimeout(()=>booth('intro:'+LV.oppName),450)}).observe(V,{attributes:true,attributeFilter:['class']})})();


/* ---------- texts in the middle of a match ---------- */
let txtQ=[],txtBusy=0;
function beep(){try{if(typeof AC==='undefined'||!AC||typeof MG==='undefined')return;const t=AC.currentTime;[0,.12].forEach(d=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=1320;
  g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.08,t+d+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d+.09);o.connect(g).connect(MG);o.start(t+d);o.stop(t+d+.1)})}catch(e){}}
function text(from,msg){txtQ.push([from,msg]);pump()}
function pump(){if(txtBusy||!txtQ.length)return;const [from,msg]=txtQ.shift();txtBusy=1;
  phone.querySelector('b').textContent=from;phone.querySelector('span').textContent=msg;phone.className=/UNKNOWN|MORETTI/.test(from)?'on threat':'on';beep();
  setTimeout(()=>{phone.className=phone.className.replace('on','');setTimeout(()=>{txtBusy=0;pump()},450)},3600)}
let watchT=0;
function watchMatch(m){clearInterval(watchT);txtQ=[];const T=m.txt;if(!T)return;const sent={};let logN=0,t0=performance.now();
  const say=k=>{if(sent[k]||!T[k])return;sent[k]=1;text(T.from,T[k])};
  watchT=setInterval(()=>{if(!LV.on){if(performance.now()-t0>9000)clearInterval(watchT);return}
    const TS=LV.TS,me=LV.myTeam,op=me==='A'?'B':'A';if(!TS||!TS.g)return;
    if(performance.now()-t0>2600)say('start');
    const d=(TS.g[me]-TS.g[op])+(TS.s[me]-TS.s[op])*3;if(d>=2)say('up');if(d<=-2)say('down');
    try{if(LV.peek&&LV.peek(me)==='match')say('mp');if(LV.peek&&LV.peek(op)==='match')say('opmp')}catch(e){}
    const L=LV.log||[];while(logN<L.length){if(L[logN]==='THEM BAD CALL')setTimeout(()=>say('bad'),1200);logN++}},400)}

/* ---------- the hub ---------- */
function nextIdx(){for(let i=0;i<CH.length;i++)if(!SV.done[i])return i;return-1}
function renderHub(){const nx=nextIdx(),nd=CH.filter((c,i)=>SV.done[i]).length;
  hub.firstChild.innerHTML=`<h1 class="stLogo">THE FIX<span>ACE DUEL · STORY MODE</span></h1>
   <div class="stSub">The Velvet Circuit is rigged. Every match. Every call. You’re going to win anyway.</div>
   <div class="stProg">${nd}/${CH.length}<i><b style="width:${nd/CH.length*100}%"></b></i>${nd===CH.length?'CASE CLOSED':'CHAPTERS'}</div>
   <div class="stCh">${CH.map((c,i)=>{const lk=!open(i)||locked(i),pay=locked(i),dn=!!SV.done[i];
      const st=dn?'✓ DONE':pay?'🔒 FULL STORY':!open(i)?'🔒':i===nx?'▶ PLAY':'REPLAY';
      return `<div class="stCard ${dn?'sdone':''} ${i===nx&&!lk?'snext':''} ${lk?'slock':''} ${pay?'spay':''}" data-i="${i}"><span class="st">${st}</span><h5>CHAPTER ${i+1}</h5><h4>${c.t}</h4>
        <p>${c.tag}<br>${c.matches.map(m=>short(m.opp)).join(' · ')}</p></div>`}).join('')}</div>
   <div class="stFile"><h6>🗂 CASE FILE · ${nd}/${CH.length} EVIDENCE</h6><div class="row">${CH.map((c,i)=>SV.done[i]?`<div class="stEv" data-e="${i}"><i>${c.ev.i}</i><b>${c.ev.n}</b></div>`:'<div class="stEv no"><i>❔</i><b>???</b></div>').join('')}</div></div>
   <div class="stBtns"><button class="no" id="stHB">BACK</button><button class="ctl" id="stCtl">🎮 CONTROLLER</button><button class="go" id="stGo">${nx<0?'REPLAY THE FINAL':nx>=0&&locked(nx)?'THE FULL STORY':nd?'CONTINUE':'START THE STORY'}</button></div>`;
  hub.querySelectorAll('.stCard').forEach(c=>c.onclick=()=>{const i=+c.dataset.i;if(locked(i)){payScreen();return}if(!open(i))return;startChapter(i)});
  hub.querySelectorAll('.stEv[data-e]').forEach(c=>c.onclick=()=>showEv(+c.dataset.e));
  hub.querySelector('#stHB').onclick=()=>hub.classList.add('hide');
  hub.querySelector('#stCtl').onclick=()=>{if(ctlOpen)ctlOpen()};
  hub.querySelector('#stGo').onclick=()=>{const i=nx<0?CH.length-1:nx;if(locked(i)){payScreen();return}startChapter(i)}}
function showEv(i,isNew){const e=CH[i].ev;evBox.firstChild.innerHTML=`${isNew?'<small>NEW EVIDENCE · CASE FILE</small>':`<small>EVIDENCE ${i+1} OF ${CH.length}</small>`}<i>${e.i}</i><b>${e.n}</b><p>${e.d}</p><small>TAP TO CLOSE</small>`;evBox.classList.remove('hide')}
function openHub(){SV=norm(load());renderHub();hub.classList.remove('hide')}

/* ---------- a chapter: intro, then each rival (their scene and trash talk), then the outro ---------- */
let cur=null;
const label=i=>'CHAPTER '+(i+1)+' · '+CH[i].t;
function startChapter(i){hub.classList.add('hide');cur={i,m:0};curM=CH[i].matches[0];window.ACE_STORY_CH=i;
  const ask=typeof ASK!=='undefined'&&ASK[i]?[{ask:ASK[i],used:{}}]:[];playScene(CH[i].intro.concat(ask),label(i),()=>nextMatch())}
function nextMatch(){const c=CH[cur.i],m=c.matches[cur.m];if(!m){return endChapter()}curM=m;
  playScene((m.before||[]).concat(m.taunt?[['RIVAL',m.taunt]]:[]),label(cur.i),()=>runMatch(m))}
function runMatch(m){try{audioInit()}catch(e){}curM=m;
  // the woman across the net is the one from the scene: her portrait in the corner, her painted player on court
  const pk=RIVP[m.opp]||'rva';window.ACE_OPP_PORT=pk;window.ACE_STORY_CH=cur?cur.i:0;try{window.ACE_SET_FAR&&window.ACE_SET_FAR(pk==='rosa'?null:pk)}catch(e){}
  LV.mode='1v1';LV.role='base';LV.ctl=LV.ctl||'pad';LV.story=true;LV.botCfg=m.cfg;LV.fmt=m.fmt;LV.rig=m.rig||0;LV.oppName=m.opp;
  LV.onEnd=(won)=>{LV.onEnd=null;clearInterval(watchT);txtQ=[];const e=document.getElementById('lvE');if(e)e.classList.add('hide');showResult(won,m)};
  const kitT=setInterval(()=>{if(LV.on){try{opp.shirt=m.kit}catch(e){}clearInterval(kitT)}},50);setTimeout(()=>clearInterval(kitT),6000);
  try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}
  watchMatch(m);document.getElementById('lvBot').onclick()}
setInterval(()=>{if(!LV.story&&!LV.on&&window.ACE_OPP_PORT){window.ACE_OPP_PORT=null;window.ACE_STORY_CH=null;try{window.ACE_SET_FAR&&window.ACE_SET_FAR(null)}catch(e){}}},1000);
function clearMatchCfg(){LV.botCfg=null;LV.fmt=null;LV.rig=0;LV.oppName=null}
// the rival's last word, in a small speech card with their picture
function rivalQuote(m,line){const c=/ROSA/.test(m.opp)?CAST.ROSA:{n:short(m.opp),sil:'rival',col:m.kit};const d=document.createElement('div');d.className='rq';
  const box=document.createElement('div');box.style.cssText='position:relative;width:54px;height:54px;flex:0 0 auto;border:2px solid #fff;border-radius:6px;overflow:hidden';const rp=/ROSA/.test(m.opp)?'rosa':(RIVP[m.opp]||'rva');box.innerHTML=`<img alt='' src='${ASSET}cast/${rp}.webp' style='position:absolute;inset:-12%;width:124%;height:124%;object-fit:cover'>`;const vc=VM.lines[line];if(vc&&!muted)setTimeout(()=>{try{new Audio(ASSET+'vo2/'+vc+'.mp3').play().catch(()=>{})}catch(e){}},500);
  d.appendChild(box);d.insertAdjacentHTML('beforeend',`<div><b>${short(m.opp)}${nick(m.opp)?' · “'+nick(m.opp)+'”':''}</b>${line}</div>`);return d}
function showResult(won,m){clearMatchCfg();const sets=(document.querySelector('#lvE .s')||{}).textContent||'';
  const c=CH[cur.i],left=c.matches.length-cur.m-1;
  res.firstChild.innerHTML=won?`<h2 class="w">VICTORY</h2><p>${short(m.opp)} goes down. ${sets}</p><button class="go" id="rsGo">${left?'NEXT RIVAL ▸':'FINISH THE CHAPTER ▸'}</button><button class="no" id="rsHub">STORY MENU</button>`
    :`<h2 class="l">DEFEATED</h2><p>${short(m.opp)} wins this one. ${sets}<br>Moretti’s people are smiling. Get back out there.</p><button class="go" id="rsGo">REMATCH</button><button class="no" id="rsHub">STORY MENU</button>`;
  const line=won?m.win:m.lose;if(line)res.firstChild.insertBefore(rivalQuote(m,line),res.firstChild.querySelector('#rsGo'));
  res.classList.remove('hide');
  res.querySelector('#rsGo').onclick=()=>{res.classList.add('hide');if(won){cur.m++;nextMatch()}else runMatch(m)};
  res.querySelector('#rsHub').onclick=()=>{res.classList.add('hide');try{toMenu()}catch(e){}openHub()}}
function endChapter(){const i=cur.i,c=CH[i];playScene(c.outro,label(i),()=>{const first=!SV.done[i];SV.done[i]=1;save();try{toMenu()}catch(e){}
  // first clear pays out (XP, DRIP and a piece of gear), then guests are reminded their progress only lives on this device
  // one thing at a time: the new evidence card, then the rewards, then the save reminder, then what's next
  const go=()=>afterChapter(i,c,false),acc=()=>{if(window.ACE_ACCOUNT)ACE_ACCOUNT.chapterDone(i,go);else go()};
  if(!first){setTimeout(acc,300);return}
  showEv(i,true);const wait=setInterval(()=>{if(!evBox.classList.contains('hide'))return;clearInterval(wait);
    let r=null;try{r=window.ACE_GEAR&&ACE_GEAR.chapter&&ACE_GEAR.chapter(i)}catch(e){}setTimeout(acc,r?2600:300)},250)})}
function afterChapter(i,c,first){{
  if(i===CH.length-1){endingScreen();return}
  if(c.cliff&&!unlockedAll()){payScreen(true);if(first)showEv(i,true);return}
  if(i+1<CH.length&&!locked(i+1)){res.firstChild.innerHTML=`<h2 class="w">CHAPTER ${i+1} DONE</h2><p>${CH[i+1]?'Next: '+label(i+1):''}</p><button class="go" id="rsGo">PLAY CHAPTER ${i+2} ▸</button><button class="no" id="rsHub">STORY MENU</button>`;
    res.classList.remove('hide');res.querySelector('#rsGo').onclick=()=>{res.classList.add('hide');startChapter(i+1)};res.querySelector('#rsHub').onclick=()=>{res.classList.add('hide');openHub()}}
  else openHub();
  if(first)showEv(i,true)}}
// the ending you earned, plus what your other choices said about you
function endingScreen(){const E=flag('press')?ENDINGS.press:ENDINGS.rosa;
  const notes=[flag('took')?'You took Moretti’s envelope, and handed every dollar to the police.':'You never took a dollar from Moretti.',
    flag('defy')?'You dared Moretti to come for you. He did, and lost.':'You told Moretti you’d fold. You lied.'];
  res.firstChild.innerHTML=`<div class="end">ENDING ${flag('press')?'1':'2'} OF 2</div><h2 class="w">${E.t}</h2><p>${E.d}</p><p style="font-size:13px">${notes.join('<br>')}</p>
    <p style="font-size:12px;color:#ff8a96">Replay chapter 4 and choose differently to see the other ending.</p><button class="go" id="rsHub">CASE CLOSED ▸</button>`;
  res.classList.remove('hide');res.querySelector('#rsHub').onclick=()=>{res.classList.add('hide');openHub();showEv(CH.length-1,true)}}
function payScreen(fromCliff){res.firstChild.innerHTML=`${fromCliff?'<h2 class="l">TO BE CONTINUED</h2><p>Coach is in Warehouse 9. Moretti wants the final thrown.</p>':''}
  <div class="stPay"><h3>🔒 THE FULL STORY</h3><p>Chapters 4–6: BAD CALLS · THE DEBT · THE MACHINE.<br>Your choices so far carry over. Two endings.</p>
  <button class="go" style="width:100%;background:#8a5cff;color:#fff" disabled>UNLOCKS WITH THE FULL GAME</button></div><button class="no" id="rsHub" style="margin-top:10px">STORY MENU</button>`;
  res.classList.remove('hide');res.querySelector('#rsHub').onclick=()=>{res.classList.add('hide');openHub()}}
// leaving a story match early clears its settings so practice and live matches are never affected
setInterval(()=>{if(!LV.on&&!LV.onEnd&&(LV.botCfg||LV.fmt||LV.rig||LV.oppName)&&scene.classList.contains('hide')&&res.classList.contains('hide'))clearMatchCfg()},1000);
{const leave=document.getElementById('hudSheet');if(leave)new MutationObserver(()=>{const b=leave.querySelector('#hsLeave');
  if(b&&!b.__st){b.__st=1;b.addEventListener('click',()=>{if(LV.onEnd){LV.onEnd=null;clearInterval(watchT);txtQ=[];setTimeout(()=>{clearMatchCfg();openHub()},300)}})}}).observe(leave,{childList:true,subtree:true})}

/* ---------- the STORY MODE menu button opens the story (the controller setup moves inside it) ---------- */
let ctlOpen=null;
(function hook(){const b=document.getElementById('bStory');if(!b){setTimeout(hook,300);return}ctlOpen=b.onclick;b.onclick=openHub;
  b.innerHTML='STORY MODE<small>THE FIX · take down a rigged circuit · 🎮 controller</small>';
  // the controller screen's warm-up and back buttons return to the story
  const cs=document.getElementById('storyS');if(cs){const bk=cs.querySelector('#stBack');if(bk){const o=bk.onclick;bk.onclick=e=>{o&&o(e);openHub()}}}})();
})();
