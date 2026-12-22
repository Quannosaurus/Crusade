/* ================= Morning routine (home, mat, right after waking) =================
   Built on: gentle start without deep loaded spinal flexion in the first hour (discs are fully hydrated after sleep),
   RAMP order (raise, activate, mobilise), daily CARs for joint health, then one focus module by need. */
var MPH={
 wake:{n:"Wake up",info:"lying on the mat",items:[["Supine belly breathing","5 slow breaths","Hands on belly, breathe into them, long exhale"],["Pelvic tilts","10","Small and slow: flatten the low back, then arch gently"],["Glute bridge","10 × 2 s","Squeeze the glutes at the top, ribs stay down"]]},
 raise:{n:"Raise",info:"get warm",items:[["March in place with arm swings","60 s","Knees to hip height, swing the arms"],["Arm circles","10 each way","Big, relaxed circles"],["Hip hinge, hands on hips","10","Push the hips back, back stays long"]]},
 cars:{n:"Joint circles",info:"CARs · slow and controlled",items:[["Neck CARs","3 each way","Slow circle, the rest of the body stays still"],["Shoulder CARs","3 each side","Biggest circle you can, ribs do not move"],["Hip CARs on all fours","3 each side","The knee draws a big circle, back stays flat"],["Wrist and ankle circles","10 each way",""]]},
 fin:{n:"Finish",info:"stand tall",items:[["Overhead reach","3 breaths","Reach high, ribs down, feel tall"]]}
};
var MMOD={
 desk:{n:"Desk antidote",why:"Daily: upper back, neck and shoulders against hours at the desk.",items:[["Sphinx","5 × 3 breaths","Pull the chest forward, shoulders away from the ears"],["Quadruped T-spine rotation","6 each side","Hand behind the head, open the elbow to the ceiling"],["Open book","6 each side","Knees stay together, follow the hand with your eyes"],["Prone Y raises","3 × 5 breaths","Thumbs up, eyes to the floor"],["Chin tucks lying","10 × 5 s","Slide the chin straight back, make a double chin"],["Floor angels","8","Back of the hands slide along the floor"]]},
 hips:{n:"Hips",why:"",items:[["Half-kneeling hip flexor stretch","45 s each side","Squeeze the back glute, tuck the pelvis"],["90/90 windshield wipers","8 each side","Knees fall side to side, chest stays tall"],["World's greatest stretch","4 each side","Lunge, hand down, then rotate the other arm up"],["Adductor rock-back","8 each side","One leg out to the side, rock the hips back"],["Cossack squat","5 each side","Heel down, straight leg toes up"]]},
 shoulders:{n:"Shoulders & wrists",why:"",items:[["Wrist prep on all fours","60 s","Fingers forward, sideways, backward. Lean gently"],["Scapular push-ups","10","Arms straight, only the shoulder blades move"],["Thread the needle","5 each side","Slide the arm under, shoulder to the mat"],["Puppy pose","45 s","Hips over knees, chest sinks to the floor"]]},
 ankles:{n:"Ankles & calves",why:"",items:[["Half-kneeling ankle rocks","10 each side","Knee travels over the toes, heel stays down"],["Downward dog calf pedals","45 s","Press one heel down, then the other"],["Heel and toe walks","30 s each","Tall posture, small steps"]]},
 rec:{n:"Easy recovery",why:"",items:[["Legs-up breathing","60 s","Legs up, long slow exhales"],["Supine figure-4 stretch","40 s each side","Pull the thigh in, keep the head down"],["Gentle supine twist","30 s each side","Let the knees fall, shoulders stay on the mat"]]}
};
var MNEED={RE:["ankles","hips"],RH:["ankles","hips"],RI:["ankles","hips"],KC:["hips","ankles"],KI:["hips"],KA:["shoulders"],KB:["shoulders"],SK:["shoulders"],HO:["shoulders"],HK:["shoulders"],CH:["shoulders","hips"],TE:["shoulders","hips"],DL:["shoulders"]};
function mLast(k,s){for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.id==="MO"&&l.d<s&&l.m&&l.m.indexOf(k)>=0)return diff(l.d,s);}return 9;}
function morning(s){
  var r=recAll(s,day(s).noKick),y=onDay(addD(s,-1)),sc={hips:0,shoulders:0,ankles:0,rec:0},why=[];
  (MNEED[r.id]||[]).forEach(function(k,i){sc[k]+=i?1.5:3;});
  y.forEach(function(l){(MNEED[l.id]||[]).forEach(function(k,i){sc[k]+=i?1:2;});if(l.id==="RH"||l.id==="RI"||(l.rpe||0)>=10)sc.rec+=4;});
  Object.keys(sc).forEach(function(k){sc[k]+=Math.min(mLast(k,s),5)*0.4;});
  var order=Object.keys(sc).sort(function(a,b){return sc[b]-sc[a];}),top=order[0],sec=order[1];
  var lab={RE:"an easy run",RH:"a hard run",RI:"intervals",KC:"legs",KI:"kickboxing",KA:"pulling and handstand",KB:"pushing and handstand",SK:"skill work",HO:"strength at home",HK:"skills at home",CH:"the Skill Trial",TE:"test day",DL:"deload",RS:"recovery"};
  if(sc.rec>=4&&top==="rec") why.push("Yesterday was hard, so today starts with recovery.");
  else if(lab[r.id]) why.push("Today: "+lab[r.id]+". Focus: "+MMOD[top].n.toLowerCase()+".");
  var yl=y.filter(function(l){return lab[l.id];})[0]; if(yl&&top!=="rec") why.push("Yesterday: "+lab[yl.id]+".");
  var doy=Math.floor(pd(s).getTime()/864e5),dk=MMOD.desk.items,desk=[0,1,2].map(function(i){return dk[(doy+i*2)%dk.length];});
  return {r:r,top:top,sec:sec,why:why,desk:desk};
}
function mSections(m,short){var L=mSections0(m,short);
  /* A-027: pain-hit poses leave the morning routine (a section left empty goes too). */
  if(painAny())L=L.map(function(x){var o={};Object.keys(x).forEach(function(k){o[k]=x[k];});o.items=x.items.filter(function(y){return !painHit(y[0]);});return o;}).filter(function(x){return x.items.length;});
  return L;}
function mSections0(m,short){
  var L=[];
  L.push({k:"wake",n:MPH.wake.n,info:MPH.wake.info,items:short?[MPH.wake.items[0],MPH.wake.items[2]]:MPH.wake.items});
  L.push({k:"raise",n:MPH.raise.n,info:MPH.raise.info,items:short?[MPH.raise.items[0]]:MPH.raise.items});
  L.push({k:"cars",n:MPH.cars.n,info:MPH.cars.info,items:short?MPH.cars.items.slice(1,3):MPH.cars.items});
  L.push({k:"desk",n:MMOD.desk.n,info:"anti-hunchback",items:short?m.desk.slice(0,2):m.desk});
  var t=MMOD[m.top];L.push({k:m.top,n:t.n,info:"focus today",items:short?t.items.slice(0,2):t.items});
  if(!short&&m.sec&&m.sec!==m.top){var s2=MMOD[m.sec];L.push({k:m.sec,n:s2.n,info:"short extra",items:s2.items.slice(0,1)});}
  L.push({k:"fin",n:MPH.fin.n,info:MPH.fin.info,items:MPH.fin.items});
  return L;
}
function poseRow(x,id2,dy){var on=!!dy.done[id2],pc=picFor(x[0]);
  return '<div class="ex pose'+(on?" done":"")+'"><input type="checkbox" id="c'+id2+'" data-a="done" data-id="'+id2+'"'+(on?" checked":"")+' aria-label="'+esc(x[0])+' done">'+(pc?'<div class="pw">'+pc+'</div>':'')+'<div class="exb"><label class="n" for="c'+id2+'">'+esc(x[0])+'</label><div class="tg">'+esc(x[1])+'</div>'+(x[2]?'<div class="c">'+esc(x[2])+'</div>':'')+(holdBtn(x[1])?'<div class="acts">'+holdBtn(x[1])+'</div>':'')+'</div></div>';}

/* ================= Cool-down: 5 min static stretching after every session =================
   About 30–45 s per stretch on warm muscles. Static stretching improves flexibility; gains level off around
   4 min per muscle group per session and 10 min per week, so a daily 5-minute cool-down adds up. */
var COOLS={
 up:{n:"after upper-body work",items:[["Passive dead hang","30 s","Relax the shoulders, let the body hang","g"],["Doorway chest stretch","30 s each side","Elbow at shoulder height, step through",""],["Kneeling lat stretch on a bench","45 s","Sink the chest, arms long","g"],["Wrist flexor stretch","30 s","Fingers point to the knees, lean back gently",""],["Overhead triceps stretch","30 s each side","Elbow up, other hand pulls gently",""],["Child's pose","45 s","Arms long, breathe into the back",""],["Puppy pose","45 s","Hips over knees, chest sinks",""]]},
 legs:{n:"after leg work",items:[["Couch stretch","45 s each side","Back knee down, squeeze that glute",""],["Pigeon pose","45 s each side","Hips square, chest tall",""],["Supine hamstring stretch","40 s each side","Leg straight, pull gently",""],["Standing calf stretch","30 s each side","Back heel down, knee straight","g"],["Butterfly stretch","45 s","Soles together, knees fall out",""],["Deep squat hold","45 s","Heels down, elbows push the knees out",""]]},
 run:{n:"after running",items:[["Standing calf stretch","30 s each side","Hands on a wall, tree or fence. Back knee straight, heel down",""],["Bent-knee calf stretch","30 s each side","Same stance, bend the back knee",""],["Half-kneeling hip flexor stretch","40 s each side","Squeeze the back glute",""],["Standing quad stretch","30 s each side","Knees together, hips forward",""],["Supine figure-4 stretch","40 s each side","Pull the thigh in",""],["Supine hamstring stretch","40 s each side","Leg straight, pull gently",""]]},
 kick:{n:"after kickboxing",items:[["Frog stretch","60 s","Knees wide, rock the hips back",""],["Pigeon pose","45 s each side","Hips square",""],["Half-kneeling hip flexor stretch","40 s each side","Squeeze the back glute",""],["Seated straddle reach","45 s","Long spine, reach to each foot",""],["Gentle supine twist","30 s each side","Shoulders stay down",""]]}
};
function coolItems(kind,loc,s){var c=COOLS[kind],doy=Math.floor(pd(s||TODAY).getTime()/864e5),it=c.items.filter(function(x){return !(x[3]==="g"&&(loc==="h"||loc==="m"))&&!painHit(x[0]);}),out=[];
  for(var i=0;i<Math.min(5,it.length);i++) out.push(it[(doy+i)%it.length]);
  return out.filter(function(x,i,a){return a.indexOf(x)===i;});}
function COOL(kind){return {name:"Cool-down",info:"5 min · "+COOLS[kind].n+" · hold, breathe slowly",p:1,rest:0,cool:kind,items:coolItems(kind,LOC()).map(function(x){return F(x[1],x[2],[x[0]]);})};}
/* A-035 (A-027 rest): the kickboxing cool-down goes through the pain filter like every other list. */
function KMPOST(){return {name:"Cool-down",info:"5 min · after kickboxing · hold, breathe slowly",p:1,rest:0,cool:"kick",items:COOLS_KICK().filter(function(it){return painOK(it,"h");})};}
var COOLK={KA:"up",KB:"up",SK:"up",HO:"up",HK:"up",CH:"legs",TE:"up",DL:"legs",KC:"legs"};

/* A-084: one technique note per new catalogue form; they come first, so the generic family notes below do not catch them. */
var HOW84=[
 [/close-grip bench press/i,"Hands about shoulder-wide, elbows close to the body. Lower the bar to the lower chest, press up with the triceps; the shoulder blades stay pulled back."],
 [/barbell bench press/i,"Eyes under the bar, shoulder blades pulled back and down, feet planted. Lower to the lower chest with the elbows about 45°, press up and slightly back."],
 [/barbell overhead press/i,"Bar on the front of the shoulders, grip just outside them. Squeeze glutes and belly, press straight up, move the head back and then through the arms at the top."],
 [/incline dumbbell press/i,"Bench at 30–45°. Lower the dumbbells to the upper chest with the elbows a little in, press up and slightly together. No bouncing at the bottom."],
 [/cable chest fly/i,"Pulleys at shoulder height or a bit higher, one step forward. Soft elbows, bring the handles together in a wide arc in front of the chest, open slowly."],
 [/feet-elevated push-ups/i,"Feet on a chair or bench, hands under the shoulders, body like a plank. Lower the chest to the floor, press up. Higher feet put more load on the shoulders."],
 [/barbell bent-over row/i,"Hinge to about 45° with a flat back, bar hanging under the shoulders. Pull it to the lower ribs, squeeze the shoulder blades, lower under control. The torso stays still."],
 [/seated machine row/i,"Chest against the pad, arms long. Pull the elbows back past the body, squeeze the shoulder blades for 1 s, let the weight go forward slowly."],
 [/assisted pull-up machine/i,"Knees or feet on the pad, full hang. Pull until the chin clears the bar, lower slowly. Choose less assistance as you get stronger."],
 [/weighted chin-ups/i,"Weight on a belt or vest, underhand grip shoulder-wide. From a full hang pull until the chin clears the bar, lower under control, no swinging."],
 [/^chin-ups$/i,"Underhand grip shoulder-wide, full hang. Pull the shoulder blades down first, then pull until the chin clears the bar. Lower slowly."],
 [/^shrugs$/i,"Stand tall, weights at your sides, arms long. Lift the shoulders straight up towards the ears, hold 1 s, lower slowly. No rolling."],
 [/machine lateral raises/i,"Pads on the outside of the upper arms. Lift with the elbows to shoulder height, lower slowly. Do not shrug."],
 [/cable rear delt fly/i,"Stand between two pulleys at shoulder height, cables crossed. Arms almost straight, open them wide and back, squeeze the back of the shoulders, return slowly."],
 [/front squat/i,"Bar on the front of the shoulders, elbows high. Sit down between the heels with an upright torso, knees over the toes, stand up through the whole foot."],
 [/trap bar deadlift/i,"Stand in the middle of the bar, grip the handles. Hips back, flat back, chest up, then push the floor away and stand tall. Lower the same way."],
 [/dumbbell romanian deadlift/i,"Dumbbells in front of the thighs, soft knees. Push the hips back with a long back until you feel the hamstrings, then drive the hips forward."],
 [/single-leg leg press/i,"One foot in the middle of the plate, the other on the floor or the frame. Lower until the knee is about 90°, knee over the toes, push through the whole foot."],
 [/smith machine split squat/i,"Long stance under the bar, back heel up. Lower the back knee straight down until it almost touches the floor, front shin nearly vertical, push up through the front foot."],
 [/barbell reverse lunges/i,"Bar on the upper back. Step back, lower the back knee lightly to the floor, push through the front heel to return. Torso stays tall."],
 [/cable hip adduction/i,"Cuff on the ankle of the leg near the cable, stand sideways. Pull the leg across in front of the standing leg, slowly back. Hips stay level."],
 [/b-stance hip thrust/i,"Shoulders on the bench, front foot flat, back foot on the heel a little forward for balance. The front leg lifts the hips, squeeze the glute at the top."],
 [/^single-leg hip thrust$/i,"Shoulders on a bench, one foot flat, the other leg in the air. Lift the hips until the body is straight from knee to shoulder, squeeze, lower slowly."],
 [/smith machine hip thrust/i,"Shoulders on the bench, Smith bar over the hip crease with a pad. Chin tucked, ribs down, drive the hips up and squeeze 2 s, lower under control."],
 [/single-arm cable curls/i,"One handle low, elbow at your side. Curl and turn the palm up, lower slowly to a full stretch. Train both sides the same."],
 [/cable rope hammer curls/i,"Rope on a low pulley, thumbs up. Curl with the elbows fixed, pull the rope ends apart at the top, lower slowly."],
 [/^cable curls$/i,"Bar or handle on a low pulley, elbows fixed at your sides. Curl up, lower slowly to a full stretch; the cable keeps tension the whole way."],
 [/incline dumbbell curls/i,"Bench at about 45°, arms hang straight behind the body. Curl without moving the elbows forward, lower to a full stretch."],
 [/preacher curls/i,"Upper arms flat on the pad. Curl up, lower slowly until the arms are almost straight; do not drop into the bottom."],
 [/cable overhead triceps extension/i,"Back to the cable, rope behind the head, elbows by the ears. Straighten the arms fully forward and up, bend back to a deep stretch. Elbows stay still."],
 [/farmer's carry/i,"Heavy weight in each hand, stand tall, shoulders down. Walk with short quick steps for the time, do not lean. Set the weights down with a flat back."],
 [/^hollow body hold$/i,"Lie on your back, lower back pressed into the floor. Lift shoulders and legs a little, arms long; hold. Bend the knees if the back lifts."],
 [/^plank$/i,"Forearms under the shoulders, body in one line from head to heels. Glutes and belly tight, breathe calmly; stop when the hips sag."]];
/* A-089: one technique note per form of catalogue part 3; they come first, so older notes (e.g. "barbell bench press") do not catch them. */
var HOW89=[
 [/incline barbell bench press/i,"Bench at 30–45°, eyes under the bar, shoulder blades pulled back. Lower the bar to the upper chest with the elbows about 45°, press up over the shoulders."],
 [/dumbbell chest fly/i,"Lie on a flat bench, dumbbells over the chest, palms facing. Open the arms in a wide arc with soft elbows until the chest stretches, bring them back together over the chest."],
 [/low-to-high cable fly/i,"Pulleys at the lowest setting, one step forward. Sweep the handles up and together to about chin height, soft elbows, lower slowly back down."],
 [/arnold press/i,"Sit or stand tall, dumbbells in front of the shoulders, palms facing you. Press up and turn the palms forward on the way, reverse it on the way down."],
 [/dumbbell front raises/i,"Stand tall, dumbbells in front of the thighs. Lift with almost straight arms to shoulder height, lower slowly. No swinging from the back."],
 [/cable front raises/i,"Back to a low pulley, handle between the legs. Lift with an almost straight arm to shoulder height, lower slowly against the cable."],
 [/rope pushdown/i,"Rope on a high pulley, elbows pinned to your sides. Push down and pull the rope ends apart at the bottom, let it come up slowly to about 90°."],
 [/dumbbell triceps kickbacks/i,"Hinge forward with a flat back, upper arm along the body. Straighten the elbow until the arm is in one line, squeeze 1 s, bend slowly. The upper arm stays still."],
 [/machine high row/i,"Chest against the pad, handles above shoulder height. Pull the elbows down and back towards the hips, squeeze the shoulder blades, let the arms go up slowly."],
 [/^rack pull$/i,"Bar on the rack pins just below the knees. Flat back, hips back, push the floor away and stand tall with the bar along the thighs; lower to the pins under control."],
 [/^upright row$/i,"Bar, dumbbells or cable handle in front of the thighs, grip wider than the shoulders. Lift with the elbows leading up to chest height, lower slowly. Stop lower if the shoulder pinches."],
 [/^barbell curls$/i,"Straight bar, hands shoulder-wide, elbows at your sides. Curl up without swinging the hips, lower slowly to straight arms."],
 [/concentration curls/i,"Sit on a bench, elbow against the inside of the thigh. Curl the dumbbell up to the shoulder, squeeze, lower slowly to a full stretch."],
 [/spider curls/i,"Chest on an incline bench, arms hang straight down with the dumbbells. Curl up without moving the elbows back, lower to straight arms."],
 [/behind-the-body cable curls/i,"Stand with your back to a low pulley, handle in one hand, arm stretched back behind the body. Curl forward and up without moving the elbow forward, return slowly to the stretch."],
 [/smith machine squat/i,"Bar on the upper back, feet a little in front of the bar and shoulder-wide. Sit down between the heels, knees over the toes, stand up through the whole foot."],
 [/barbell sumo deadlift/i,"Wide stance, toes turned out, shins close to the bar, hands inside the knees. Push the knees out, flat back, push the floor away and stand tall."],
 [/seated leg curl/i,"Knee joint in line with the pivot, pad above the heels, thigh pad tight. Pull the heels under the seat, pause, let them up slowly."],
 [/lying leg curl/i,"Lie face down, knees just past the bench, pad above the heels. Curl the heels to the glutes with the hips pressed down, lower slowly."],
 [/glute-ham raise/i,"Knees just behind the pad, feet locked. Lower the straight body forward slowly, then pull yourself back up with the hamstrings, hips stay straight."],
 [/reverse nordic/i,"Kneel tall on a mat, feet anchored or free, hips straight. Lean back from the knees in one line as far as you control, then come back up with the thighs."],
 [/smith machine reverse lunges/i,"Bar on the upper back under the Smith bar. Step back, lower the back knee lightly to the floor, push through the front foot to stand up."],
 [/smith machine calf raises/i,"Bar on the upper back, balls of the feet on a plate or step. Lower the heels to a full stretch, rise as high as you can, pause at the top."],
 [/^crunches$/i,"Lie on your back, knees bent, hands by the head. Curl the ribs towards the pelvis until the shoulder blades leave the floor, lower slowly. Do not pull on the neck."],
 [/machine crunch/i,"Sit in the machine, hold the handles or pads. Round the spine and pull the ribs down towards the hips, pause, let the weight back slowly."],
 [/russian twists/i,"Sit, lean back with a long spine, feet on the floor or up. Turn the shoulders from side to side, the hands follow; move slowly and breathe."],
 [/medicine ball slams/i,"Ball overhead, rise onto the toes, then slam it down hard in front of you with the whole body. Squat with a flat back to pick it up."],
 [/sled push/i,"Hands on the poles, arms long, body leaning in at about 45°. Drive with short powerful steps, push through the balls of the feet, keep the back flat."],
 [/battle ropes/i,"Rope ends in the hands, soft knees, hips back, belly tight. Make fast even waves with the arms from the shoulders for the time; breathe."],
 [/kettlebell clean and press/i,"Swing the bell between the legs, pull it up close to the body into the rack at the shoulder, then press it straight up. Lower to the rack, then down."],
 [/turkish get-up/i,"Lie on your back, bell locked out over the shoulder. Stand up step by step (elbow, hand, bridge, knee, stand) with the eyes on the bell, then reverse it slowly."]];
/* A-120: one note per new skill form, and for the drills no older note fits. They come first. */
var HOW120=[
 [/^band-assisted front lever$/i,"Loop a band over the bar and put the hips or feet in it. Arms straight, press the bar down towards the hips and hold the body level. A lighter band is the next step."],
 [/^band-assisted dips$/i,"Band across the bars, knees or feet in it. Start with straight arms, lower until the shoulders are just below the elbows, press up. Take a lighter band once all sets are clean."],
 [/^ring support hold$/i,"Hold yourself on the rings with locked arms, rings close to the hips. Shoulders down, body still; turn the rings slightly out once you are steady."],
 [/^skin the cat$/i,"Hang from bar or rings, tuck the knees and roll backwards between the arms until you hang behind the body. Come back slowly the same way. Go only as deep as the shoulders feel good."],
 [/^tuck back lever$/i,"From an inverted hang lower the tucked body until the back is level, face down. Arms straight, hips and shoulders at one height, breathe. Come out before the grip opens."],
 [/^back lever$/i,"From an inverted hang lower the straight body until it is level, face down. Arms locked, glutes tight, chest open. Master the tuck hold first."],
 [/^(negative )?dragon flags?$/i,"Lie on a bench, hold it behind the head. Lift the straight body onto the shoulders, lower it slowly as one piece without bending the hips. Stop above the bench."],
 [/^pistol squat$/i,"Stand on one leg, the other straight in front. Sit down slowly with the heel on the floor and the knee over the toes, then stand up without swinging."],
 [/^typewriter pull-ups$/i,"Wide grip, chin over the bar. Shift sideways until one arm is bent and the other almost straight, then across to the other side. Stay high the whole time."],
 [/^tuck human flag$/i,"Grip a pole or wall bars wide: the lower arm pushes, the upper arm pulls. Lift the hips with the knees tucked and hold sideways. Train both sides."],
 [/^straddle human flag$/i,"Same grip as the tuck flag. Open the legs wide with straight knees, hips stacked and level with the shoulders. Arms stay locked."],
 [/^human flag$/i,"Lower arm pushes, upper arm pulls, both locked. The body is straight and level to the side, legs together. Come down under control."],
 [/^band-assisted one-arm pull-ups$/i,"One hand on the bar, the other holds a band looped over it. Shoulder blade down first, pull with the working arm, help only as much as needed."],
 [/^one-arm pull-up negatives$/i,"Start at the top with both hands, let go with one and lower yourself as slowly as you can. Stop the set when you drop instead of lowering."],
 [/^one-arm pull-ups$/i,"Active hang on one arm, shoulder blade down. Pull until the chin is over the hand, turning the body a little is fine. Lower fully under control."],
 [/^one-arm push-ups$/i,"Feet wide, one hand under the chest, the other behind the back. Lower with the elbow close and the hips square, press up without twisting."],
 [/^v-sit hold$/i,"From an L-sit push the hips forward and lift the straight legs high. Arms locked, hands beside or behind the hips, shoulders down."],
 [/^german hang$/i,"Hang behind the body with straight arms after half a skin the cat. Sink slowly into the stretch, feet near the floor so you can step out any time."],
 [/^false grip hang$/i,"Put the heel of the hand over the bar or ring so the wrist is bent, then hang with straight arms. Stop when the wrist slides off."],
 [/^scapula pull-ups$/i,"Hang with straight arms. Pull only the shoulder blades down so the body rises a little, pause, let it sink slowly. The elbows never bend."],
 [/^ring flyes$/i,"Push-up position on the rings, palms facing. Open the arms wide with soft elbows, then squeeze the rings together. Start with the rings high."],
 [/^shrimp squats$/i,"Stand on one leg and hold the other foot behind you. Lower the back knee lightly to the floor, front heel down, stand up through the whole foot."],
 [/^flexed arm hang/i,"Step up so the chin is over the bar, then hold. Shoulder blades down and together, elbows close, breathe."],
 [/^back-to-wall hold/i,"Back to the wall, hands a short step away from it, only the heels touch. Push tall through the shoulders, ribs in. Later turn around: chest to the wall gives the straighter line."],
 [/^frog ?stand/i,"Hands on the floor, knees on the upper arms. Lean forward until the feet lift and balance with the fingers. Look slightly ahead."],
 [/support hold/i,"Shoulders down and away from the ears, chest proud, hold still and breathe calmly."],
 [/heel pulls/i,"Chest to the wall. Pull one heel off the wall and balance with the fingers, then touch back lightly."],
 [/(handstand|pike|barbell) shrugs$/i,"Arms locked. Push the shoulders up to the ears, then let them sink slowly; nothing else moves."],
 [/^(wall|pike)( handstand)? shoulder taps$/i,"Shift the weight onto one hand, tap the other shoulder briefly, switch. The hips stay still."],
 [/^wall kick-ups$/i,"Hands a hand's width from the wall, kick up with a straight leg until the heels touch lightly, come down slowly."]];
/* Short technique notes: first matching pattern wins. Families share one note. */
var HOWTO=HOW120.concat(HOW89,HOW84,[
 /* A-069: gym catalogue forms */
 [/smith machine incline press/i,"Set the bench to about 30°. Lower the bar to the upper chest with the elbows a little in, press up without locking out hard. The shoulder blades stay pulled back."],
 [/machine chest fly/i,"Elbows slightly bent and fixed. Open until you feel a stretch across the chest, then bring the handles together and squeeze for a moment. No bouncing at the back."],
 [/barbell deadlift/i,"Bar over the middle of the foot, shins close to it. Brace, flat back, push the floor away and stand tall; lower the bar along the legs the same way."],
 [/hack squat/i,"Back and hips against the pad, feet shoulder-wide. Lower under control as deep as your back stays on the pad, knees over the toes, then push through the whole foot."],
 [/leg extension/i,"Knee joint in line with the machine's pivot. Straighten the legs, hold 1 s at the top, lower slowly. Stay seated, no swinging."],
 [/diagonal jackknife/i,"Lie on your back, arms overhead. Lift one straight leg and the opposite arm, reach the hand towards the foot so the trunk rolls up diagonally, lower slowly and switch sides."],
 /* A-056 a: handstand stages 4 and 5 */
 [/kick-ups to a free hold/i,"Kick up with a straight push leg, bring the second leg to it, then balance from the fingers and the heels of the hands. Come down calmly, count only the holds of 5 s or more."],
 [/toe pulls/i,"Back to the wall, toes touching it. Lift the toes off by pressing the heels of the hands into the floor, hold the balance, touch back down."],
 [/line hold/i,"Chest to the wall, hands close to it. Ribs in, glutes tight, shoulders pushed up to the ears: one straight line from hands to toes."],
 [/shape changes/i,"In a free handstand open the legs to a straddle and close them again slowly. The hips stay over the shoulders, the fingers keep the balance."],
 /* A-043: how-to for the rotation sets (first match wins, so the specific forms come first) */
 [/calf raises|pogo hops/i,"Full range on the balls of the feet: deep stretch, short pause at the top. Pogo hops: short, springy contacts, knees almost straight."],
 [/clamshell|abduction/i,"Hips level, slow and controlled. Feel the side of the hip, not the lower back."],
 [/step-ups|skater squat/i,"Whole foot on the box or floor, push through the heel, stand tall at the top and lower slowly."],
 [/good mornings|hinge|deadlift|hip extension|donkey kicks|glute bridge/i,"Hinge at the hips with a long back. Drive the hips forward and squeeze the glutes at the top, no arching of the lower back."],
 [/crunch|sit-ups|leg lowers|leg lowering|toe touches|windshield/i,"Low back stays in control, move slowly and breathe out as you curl or lower."],
 [/^(?!side-lying).*(leg raises|knee raises)/i,"No swinging: curl the pelvis up, lower slowly, the lower back stays in control."],
 [/chop/i,"Power comes from the hips and trunk. Arms stay long, the core controls the rotation."],
 [/suitcase|side plank|adductor plank|lateral leg hold/i,"Hold tall and square, do not lean: ribs stacked over the hips, breathe calmly."],
 [/rollouts|body saw|walkouts|bear crawl|plank reaches|bear plank|arm reach|bird dog with/i,"Ribs down, glutes tight: the hips neither sag nor pike. Move only as far as the back stays flat."],
 [/bail|cartwheel/i,"From the handstand, turn one hand and step down sideways like a cartwheel. Practise it near the wall until it is automatic."],
 [/hollow|plank|dead bug|mountain climber|bird dog|superman|swimmer|windshield|russian twist|v-up|sit-up|crunch|leg lower|leg raise|rocks/i,"Brace as if someone is about to poke your belly. Low back stays controlled, move slowly and breathe out on the effort."],
 [/muscle-up/i,"From a dead hang, pull explosively to the hips, lean the chest over the bar and push to straight arms. Control the way down. Only clean reps count."],
 [/transition/i,"Low bar, feet on the floor. Practise rolling the chest over the bar from pull to dip, slowly, with the feet helping."],
 [/explosive.*pull|chest-to-bar/i,"Pull as fast and high as you can, aim the chest or belly at the bar. Stop the set when the height drops."],
 [/negative pull|negative.*chin/i,"Jump or step to the top, chin over the bar, then lower as slowly as you can. Shoulders stay active down to the hang."],
 [/archer pull|commando|wide pull|pull-ups|chin-up|pull-up/i,"Hang with straight arms, pull the shoulder blades down first, then pull until the chin clears the bar. Lower under control, no swinging."],
 [/lat pulldown|straight-arm pulldown|pullover/i,"Chest up, pull the elbows down toward your hips. Shoulders stay away from the ears. Slow on the way up."],
 [/row/i,"Body or torso straight, pull the elbows back until the hands reach the ribs. Squeeze the shoulder blades, lower slowly."],
 [/front lever/i,"Hang with straight arms, press the bar down toward the hips and lift the body to horizontal. Ribs in, shoulder blades down. Tuck the knees as much as you need."],
 [/planche lean|pseudo-planche/i,"Hands turned out slightly, arms straight, lean the shoulders forward past the hands. Push the floor away, upper back round."],
 [/planche/i,"Hands on floor or parallettes, arms locked, lean forward until the feet lift. Push the floor away, round the upper back, knees as tucked as needed."],
 [/hspu|pike push|shoulder press|landmine press/i,"Press overhead: head moves forward through the arms at the top, elbows slightly in front. Lower under control."],
 [/chest-to-wall|handstand|wall walk|pike handstand|pike walk/i,"Hands shoulder-width, fingers spread, push tall through the shoulders. Ribs in, glutes tight, body in one line. Come down by stepping or cartwheeling out."],
 [/l-sit|tuck l-sit|l-rows/i,"Hands next to the hips, arms locked, push the shoulders down hard and lift the legs. Tuck the knees until you can straighten them."],
 [/dips to|ring-dips|dips/i,"Start at the top with straight arms, shoulders down. Lower until the shoulders are just below the elbows, chest slightly forward, then press up."],
 [/archer push|diamond push|deep push|push-ups|push-up|knee push/i,"Hands under the shoulders, body like a plank. Lower the chest to the floor with elbows about 45° from the body, press up. Knees on the floor if needed."],
 [/bench press|chest press/i,"Shoulder blades pulled back, feet planted. Lower to mid-chest, elbows about 45°, press up."],
 [/triceps|french press/i,"Elbows stay in place, only the forearms move. Full stretch at the bottom, lock out at the top."],
 [/curl/i,"Elbows at your sides, curl without swinging. Lower slowly, the way down builds the tendons."],
 [/face pull|reverse fly|pull-apart|y-raise|y-t-w/i,"Light weight. Pull back and slightly up, thumbs out, squeeze between the shoulder blades. No shrugging."],
 [/external rotation/i,"Elbow fixed at your side (or on your hip when lying). Rotate the forearm out slowly, back slowly. Light weight, no pain."],
 [/serratus|scapula push/i,"Arms straight, push the shoulder blades apart at the end, as if pushing the floor or wall away. Small but deliberate."],
 [/squat|lunge|leg press|split/i,"Knee follows the toes, heel stays down, chest up. Go as deep as you can with a neutral back, drive up through the whole foot."],
 [/romanian deadlift|hip thrust|glute bridge|hyperext|swing|nordic|leg curl/i,"Hinge at the hips with a long back. Drive the hips forward and squeeze the glutes at the top. Nordics: lower as slowly as possible."],
 [/calf raise|tibialis/i,"Full range: deep stretch at the bottom, pause at the top. Slow on the way down."],
 [/abductor|adductor|copenhagen|band walk|side-lying leg/i,"Hips level, slow and controlled. Feel the side or inside of the hip, not the lower back."],
 [/pallof|woodchop|rotation|medicine ball|landmine/i,"Power comes from the hips and trunk. Arms stay long, the core controls the rotation."],
 [/box jump|jumping|switching lunges/i,"Land softly with bent knees, step down from the box. Quality over count: stop when jumps get lower."],
 [/horse stance|side kick hold|leg raise/i,"Stand tall, hips square. Hold the position actively without leaning back."],
 [/active hang|hang/i,"Hang from the bar, pull the shoulders down away from the ears, arms straight. Breathe."]
]);
function howto(name){for(var i=0;i<HOWTO.length;i++)if(HOWTO[i][0].test(name))return HOWTO[i][1];return "";}
/* A-015: EMOM and AMRAP stay as terms, but every place that uses them explains them briefly. */
/* A-073: numbers in plain words. A tempo "a-b-c-d" is spelled out where it stands (seconds lowering · pause at the bottom ·
   lifting · pause at the top); TERMS explain the short forms in "How?". */
function tempoTxt(t){return String(t||"").replace(/\b(\d)-(\d)-(\d)-(\d)\b(?! \()/g,function(m,a,b,c,d){
  return m+" ("+"lower "+a+" s · "+(b==="0"?"no pause":"pause "+b+" s")+" · lift "+c+" s · "+(d==="0"?"no hold":"hold "+d+" s")+")";});}
var TERMS=[[/\bEMOM\b/,"EMOM = every minute on the minute: one set at the start of each minute, rest for the remainder."],[/\bAMRAP\b/,"AMRAP = as many reps as possible in the time."],
  [/\b\d-\d-\d-\d\b/,"Tempo a-b-c-d = seconds per rep: lowering, pause at the bottom, lifting, pause at the top."],
  [/(\d+) × (\d+)(?:–(\d+))?(?![\d–\/])(?! s\b)(?! min)(?! breaths?\b)(?! ?→)/,function(m){return m[1]+" × "+m[2]+(m[3]?"–"+m[3]:"")+" = "+m[1]+(m[1]==="1"?" set of ":" sets of ")+(m[3]?m[2]+" to "+m[3]:m[2])+(m[2]==="1"&&!m[3]?" rep":" reps")+(m[3]?"; stop each set with 1–2 good reps left":"")+".";}],
  [/reps? in reserve/,"Reps in reserve = how many more clean reps you could still do when you stop the set."],
  [/\beach side\b|\bper (?:leg|side|arm)\b/,"Each side / per leg = the number counts for one side; do it on both."]];
function termNote(t){t=t||"";return TERMS.filter(function(x){return x[0].test(t);}).map(function(x){return typeof x[1]==="function"?x[1](t.match(x[0])):x[1];}).join(" ");}

