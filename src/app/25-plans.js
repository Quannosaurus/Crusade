function S0(id,c){
  var ph=c.phase,L=lvl(),lf=c.legB!=null?!!c.legB:(c.lowFreq&&c.kcGap>=10),pr=D.profile,b;
  switch(id){
  case "KA":
    if(ph===1) b=[WARM(),HSB(),MUB(),
      {name:L===0?"Base strength":"Explosive strength",info:L===0?"Exercises back to back · 2 min rest after the round · 1–2 reps in reserve":"Exercises back to back · 2–3 min rest after the round · stop as soon as it slows down",p:1,rest:L===0?120:150,rounds:[3,4],items:[
        P("a_expu",3,6,"reps","Goal: chest over the bar",["Explosive pull-ups","Weighted vest explosive pull-ups||w","Explosive lat pulldown||w","Band-assisted pull-ups|b"],"vest or pull higher","",[3,1]),
        P("a_sbd",4,8,"reps","Lock out fully at the top",["Straight bar dips on a Smith machine","Weighted dips||w","Parallel bar dips|p","Ring-Dips|r","Negative parallel bar dips|p"],"add weight or go more explosive","",[4,1]),
        LSIT()]},
      {name:"Strength",info:"Exercises back to back · 90 s rest after the round",p:2,rest:90,rounds:[3,4],items:[
        P("a_pike",6,8,"reps","Head in front of the hands, feet elevated",["Deep Pike Push-Ups","Wall HSPU|w","Dumbbell shoulder press||w","Shoulder press machine||w","Pike push-ups, feet on the floor"],"feet higher or add weight","",[4,1]),
        P("a_row",6,12,"reps","Chest to the bar, body straight",["Underhand rows on bar/rings","Single-arm dumbbell row||w","Cable row||w"],"lower angle or more weight"),
        P("a_lat",10,12,"reps","Arms stay straight",["Cable straight-arm pulldown||w","Dumbbell pullover||w"],"more weight"),
        P("a_hyp",8,12,"reps","Tempo 2-0-1-2",["Hyperextension bench","Romanian deadlift||w","Reverse hyperextension"],"add weight"),
        F("1 × 10/10/10 s","10 s down, 10 s hold, 10 s up",["Slow Push-Up"])]},
      SHOULDER(3,true)];
    else b=[WARM(),HSB(),MUB(),
      {name:"Strength",info:"Exercises back to back · 90 s rest after the round",p:1,rest:90,rounds:[3,4],items:[
        P("a2_dtp",6,12,"reps","Briefly lift the feet at the top",["Dips to tuck planche","Weighted dips||w","Parallel bar dips|p","Negative parallel bar dips|p"],"hold longer or more weight","",[3,1]),
        P("a2_wpu",6,12,"reps","",["Wide pull-ups","Weighted pull-ups||w","Wide lat pulldown||w","Band-assisted pull-ups|b"],"add weight","",[3,1]),
        P("a2_fl",8,15,"reps","Shoulders in front of the bar",["Straight bar dips on a Smith machine, leaning forward","Ring-Dips|r","Parallel bar dips, leaning forward|p"],"lean further forward"),
        P("a2_row",8,15,"reps","Tempo 2-0-1-2",["Bodyweight Rows","Cable row||w","T-bar row||w"],"lower angle or more weight")]},
      {name:"Transitions",info:"Exercises back to back · 90 s rest",p:2,rest:90,rounds:[3,4],items:[
        F(L===0?"3/2/1, hands elevated":"3/2/1 → 6/5/4/3/2/1","From L-sit into a push-up and back",["L-sit to push-up"]),
        P("a2_com",6,12,"reps","",["Commando Pull-Ups","Archer Pull-Ups","Single-arm cable lat pulldown||w","Band-assisted pull-ups|b"],"add weight","",[3,1]),
        P("a2_ww",pr.pike>=15?2:4,pr.pike>=15?8:6,"reps","Pause briefly at the top",pr.pike>=15?["Wall HSPU|w","Wall Walks|w"]:["Wall Walks|w","Negative wall HSPU|w","Pike Walk-Ins"],"hold longer at the top"),
        P("a_hyp",8,12,"reps","Back extensors, tempo 2-0-1-2",["Hyperextension bench","Romanian deadlift||w","Reverse hyperextension"],"add weight")]},
      SHOULDER(3,true)];
    if(lf) b.splice(b.length-1,0,LEGMINI(c.legWhy));
    return {goal:L===0?"Build pulling and support strength so pull-ups, dips and later muscle-ups are solid.":(L===2?"Consolidate muscle-ups and add weight, plus overhead pressing strength.":(ph===1?"Explosiveness and transition for the first clean muscle-up, plus overhead pressing strength.":"Transitions and support strength: dip to tuck planche, L-sit to push-up.")),blocks:b};
  case "KB":
    if(ph===1) b=[WARM(),HSB(false,2),
      {name:"Muscle-up transition",info:"2 min rest",p:1,rest:120,items:[
        P("b_neg",4,8,"reps","Support at the top, lower as slowly as possible",["Transition negatives on a Smith machine, feet assist","5 s negative pull-ups alternating with straight bar dips","Negative Ring-Muscle-Ups|r","Negative pull-ups|k"],"less foot assist","3",[3,0])]},
      {name:"Circuit",info:"Exercises back to back · 90 s rest after the round",p:1,rest:90,rounds:[3,5],items:[
        P("b_fr",2,5,"reps","Pauses at the top, 90° and 120°, 5 s each",["Frenchie Chin-Ups","Underhand lat pulldown with pauses||w","Band-assisted chin-ups, hold at the top|b"],"longer pauses","",[1,0]),
        P("b_pu",8,15,"reps","",["Dumbbell bench press||w","Chest press machine||w","Ring-Push-Ups|r","Diamond push-ups"],"more weight"),
        P("b_jump",10,15,"reps","",["Kettlebell Swings||w","Box Jumps","Jumping Squats"],"heavier or higher"),
        P("b_er",10,15,"reps","",["Explosive cable row||w","Explosive Rows","Explosive band row|b"],"more weight"),
        P("b_pk",8,15,"reps","",["Landmine Press||w","Shoulder press machine||w","Pike push-ups"],"more weight"),
        P("b_gl",8,15,"reps","Tempo 4-0-2-2",["Barbell hip thrust||w","Hip thrust machine||w","Single-leg glute bridge"],"more weight")]},
      SHOULDER(2,false),FOREARM()];
    else b=[WARM(),HSB(false,2),
      {name:"Pull",info:"Exercises back to back · 90 s rest",p:1,rest:90,rounds:[3,4],items:[
        P("b2_sw",6,12,"reps","",["Pull-ups with grip changes","Weighted pull-ups||w","Close-grip lat pulldown||w","Band-assisted pull-ups|b"],"add weight","",[3,1]),
        P("b2_lr",6,12,"reps","Chest to the bar",["Cable row||w","L-Rows","T-bar row||w"],"more weight"),
        P("b2_cu",8,15,"reps","",["Dumbbell curls||w","Hammer Curls||w","Bodyweight Bar Curls","Cable curls|g|w"],"more weight"),
        F("1 × 5/5/5 → 30/30/30 s","Down, hold, up",["Slow Pull-Up","Slow lat pulldown"])]},
      {name:"Push",info:"Exercises back to back · 90 s rest",p:1,rest:90,rounds:[3,4],items:[
        P("b2_dl",6,10,"reps","",["Weighted dips||w","Dips to L-sit","Parallel bar dips|p","Negative parallel bar dips|p"],"more weight","",[3,0]),
        P("b2_dp",8,15,"reps","",["Dumbbell bench press||w","Chest press machine||w","Deep Push-Ups"],"more weight"),
        P("b2_tr",8,15,"reps","",["Cable triceps pushdown||w","SZ French Press||w","Bodyweight triceps extensions"],"more weight"),
        P("b2_am",20,60,"reps total","As many clean reps as possible in 10 min",["Push-Ups AMRAP 10 min","Ring-Push-Ups AMRAP 10 min|r"],"rings or feet elevated","1")]},
      SHOULDER(2,false),FOREARM(),KPOW()];
    if(lf) b.splice(b.length-1,0,LEGMINI(c.legWhy));
    return {goal:ph===1?"Learn the muscle-up transition from the top down and build strength endurance in a circuit.":"Lots of clean pulling and pushing volume as the base for multiple muscle-ups.",blocks:b};
  case "KC": return {goal:D.kickDays.length?"Legs for running and kicks, plus slow upper-body strength endurance and kickboxing power.":"Legs and full body, plus slow upper-body strength endurance and power.",blocks:[WARM(),HSB(true),
    {name:"Legs",info:"Exercises back to back · 90 s rest",p:1,rest:90,rounds:[3,4],items:[
      P("l_sq",6,10,"reps","",["Barbell back squat||w","Dumbbell Bulgarian split squat||w","Leg press||w","Assisted pistol squat"],"more weight","",[2,0]),
      P("c_rdl",8,12,"reps","Hips back, back straight",["Romanian deadlift||w","Leg curl machine||w","Nordic Curls"],"more weight"),
      P("c_lu",8,12,"each side",D.kickDays.length?"Explosive for kicks":"Explosive, land softly",["Dumbbell walking lunges||w","Box Jumps","Switching Lunges"],"more weight"),
      P("c_calf",12,15,"reps","",["Standing calf raises||w","Single-leg calf raises on a step"],"more weight")]},
    {name:"Running prehab",info:"2 sets · 45 s rest",p:2,rest:45,items:[
      P("c_gm",12,20,"each side","Hip abductors: stabilise the knee when running",["Abductor machine||w","Lateral band walks|b","Side-lying leg raises"],"stronger band or add weight","2"),
      P("c_tib",15,25,"reps","Shin muscle: back against a wall, pull the toes up",["Wall tibialis raises","Weighted tibialis raises||w"],"heels further from the wall","2")]},
    {name:"Upper body, slow",info:"Tempo 4-1-2-1 · 90 s rest",p:2,rest:90,rounds:[3,3],items:[
      P("c_pu",8,12,"reps","Hold 5 s at the top",["Pull-ups + hold at the top","Weighted pull-ups||w","Lat pulldown with holds||w","Band-assisted pull-ups|b"],"add weight","",[3,1]),
      P("c_dip",8,15,"reps","",["Dips","Weighted dips||w","Negative parallel bar dips|p"],"add weight","",[2,1]),
      P("c_rf",8,12,"reps","Anti-hunchback",["Reverse fly machine||w","Dumbbell reverse flyes||w","Ring reverse flyes|r"],"more weight")]},
    KPOW()]};
  case "CH": b={goal:"A check-in every two weeks: test what you train for, then practise. Values you enter become your new status.",blocks:[WARM(),
    {name:"Trial",info:"2–3 min rest between tests · only clean reps count",p:1,rest:150,trial:1,items:trialItems()},
    {name:"Muscle-Up EMOM",info:"2 attempts every minute for 10 minutes",p:1,rest:0,items:[FL(F("10 × 2",L===0?"Basic: 2 negative pull-ups each":"Sloppy? Switch to transitions",L===0?["Negative pull-ups"]:["Explosive chest-to-bar pull-ups","Transition on a Smith machine","Strict muscle-ups (high bar)","Ring muscle-up with foot assist"]),"pull",2)]},
    ].concat(trialBlocks(L))};
    if(!D.skills.mu)b.blocks.splice(2,0,{name:"Pull & push",info:"Exercises back to back · 60 s rest after the round",p:1,rest:60,rounds:[3,3],items:[
      P("ch_row",8,12,"reps","Chest to the bar, shoulders down",["Bodyweight Rows","Cable row||w","Band rows|b","Inverted rows under a table|s"],"feet higher or more weight","",[0,0]),
      P("ch_push",6,15,"reps","Body in one line",["Push-ups","Knee push-ups","Incline push-ups on a chair|s"],"harder variation","",[1,0])]});
    if(D.skills.fl)b.blocks.splice(2,0,FLB(false,1));
    /* A-024: the trial takes a Pull & push / Volume day (KA/KB) slot, so without a lower/glute emphasis it always brings the compact leg block
       (it keeps the leg contact that slot would have had). */
    var lowT=emph()==="lower"||emph()==="glutes";
    if((lf||!lowT)&&!painU("leg")) b.blocks.push(LEGMINI(lf?c.legWhy:"ch"));
    return b;
  /* A-054 (N-11): Skill session and Home skills come in 3 versions in turn (by the number of earlier sessions of the kind);
     the skill ladder anchors (handstand block, L-sit, progressions) stay, the supporting drills change. */
  case "SK": var skv=skVer("SK");return {goal:"Calm technique session. Everything clean, nothing to failure.",skv:skv,blocks:[WARM(),HSB(true),
    [{name:"L-sit & grip",info:"10 min",p:1,rest:60,items:[LSIT(),F("3 × 20–30 s","",["False grip hang","Active Hang"]),P("s_hang",30,60,"s","Shoulders active",["Active Hang"],"start single-arm","2")]},
     {name:"L-sit & scapula",info:"10 min",p:1,rest:60,items:[LSIT(),F("3 × 6","Slow, shoulders move without bending the arms",["Scapula pull-ups","Scapula push-ups"]),P("s_hang",30,60,"s","Shoulders active",["Active Hang"],"start single-arm","2")]},
     {name:"L-sit & body line",info:"10 min",p:1,rest:60,items:[LSIT(),F("3 × 20 s","Lower back on the floor",["Hollow body hold","Tuck hollow hold"]),P("s_hang",30,60,"s","Shoulders active",["Active Hang"],"start single-arm","2")]}][skv],
    SHOULDER(2,true)]};
  case "RS": return {goal:D.kickDays.length?"Active recovery. Costs little energy and gives higher kicks.":"Active recovery. Costs little energy and keeps hips and legs mobile.",blocks:[KM_ACT()]};
  case "HO": return {goal:"Strength at home. Exercises match what you have at home.",blocks:[WARM(),
    {name:"Handstand foundations",info:"10 min",p:1,rest:60,items:[
      I("hsw","Hips over the shoulders",["Chest-to-wall hold|w","Pike handstand, feet on a chair|s","Pike handstand, feet on the floor"]),
      F("3 × 20 s","Balance on your hands",["Frogstand / Crow"]),
      P("h_pike",6,12,"reps","Head in front of the hands",["Pike push-ups, feet on a chair|s","Pike push-ups","Dumbbell shoulder press|d|w"],"feet higher","3")]},
    {name:"Circuit",info:"Exercises back to back · 60 s rest after the round",p:1,rest:60,rounds:[3,4],items:[
      P("h_pull",4,10,"reps","",["Pull-ups|k","Band rows|b","Table rows","Dumbbell row|d|w"],"slower or a vest"),
      P("h_pu",8,20,"reps","",["Archer Push-Ups","Diamond push-ups","Pseudo-Planche Push-Ups","Push-ups on parallettes|p","Knee push-ups"],"harder variation","",[4,2]),
      P("h_sq",6,12,"each side","",["Bulgarian split squat, foot on a chair|s","Goblet Split Squat|d|w","Cossack Squats","Pistol squat holding a door"],"slower or add weight"),
      P("h_dip",6,15,"reps","",["Dips between two chairs|s","Dips on parallettes|p","Close-grip triceps push-ups"],"feet elevated"),
      P("h_ham",8,15,"reps","",["Single-leg glute bridge","Romanian deadlift|d|w","Nordic curls, feet under the sofa"],"slower")]},
    {name:"Shoulder stability",info:"2 sets",p:2,rest:45,items:[P("h_fp",10,20,"reps","",["Band pull-aparts|b","Prone Y-T-W"],"stronger band","2"),P("s_er",10,15,"each side","Elbow at your side",["Band external rotation|b","Side-lying dumbbell external rotation|d|w","Side-lying external rotation, no weight","Cable external rotation|g|w"],"stronger band","2"),P("sh_sa",8,12,"reps","Shoulders far forward at the top",["Scapula Push-Ups Plus"],"slower","2")]}]};
  case "HK": var hkv=skVer("HK"),hkA=[[F("3 × 3","",["Wall Walks|w","Pike Walk-Ins"]),F("3 × 8","",["Wall handstand shrugs|w","Pike shrugs"])],
      [F("3 × 20 s","Hips over the shoulders",["Back-to-wall handstand|w","Pike handstand hold"]),F("3 × 6 each side","Hips still",["Wall handstand shoulder taps|w","Pike shoulder taps"])],
      [F("3 × 5","Slow, kick only as high as you control",["Wall kick-ups|w","Pike walk-ins, slow"]),F("3 × 20 s","Lower back on the floor",["Hollow body hold","Tuck hollow hold"])]][hkv],
      hkB=[F("3 × 20 s","Lower back on the floor",["Hollow body hold","Tuck hollow hold"]),F("3 × 6","Slow, arms stay straight",["Scapula push-ups"]),F("3 × 10 s","Hands under the shoulders, hips up",["Bent-arm support hold on two chairs|s","Support hold on the floor, knees bent"])][hkv];
    return {goal:"Technique at home: your skills, support and shoulders.",skv:hkv,blocks:[WARM(),
    {name:"Handstand",info:"15 min",p:1,rest:60,items:[
      hkA[0],
      I("hsw","Shoulders to the ears",["Chest-to-wall hold|w","Pike handstand, feet on a chair|s","Pike handstand, feet on the floor"]),
      hkA[1],
      F("5 × 15 s","",["Frogstand / Crow"])]},
    {name:"L-sit & support",info:"10 min",p:1,rest:60,items:[LSIT(),P("hk_pl",15,40,"s","Lean the shoulders in front of the hands",["Planche Lean"],"lean further forward","3"),P("sh_sa",8,12,"reps","",["Scapula Push-Ups Plus"],"slower","2"),hkB]}]};
  /* A-043: deload and test come in 3 versions in turn (blkNo % 3), same dose and purpose */
  case "DL": var dv=c.blk?(c.blk-1)%3:rotSet();return {goal:"Deload week: train light so the test is honest. Nothing to the limit.",dv:dv,blocks:[WARM()].concat([
    [{name:"Resistance Deload",info:"3 rounds, all easy · 60–90 s rest",p:1,rest:75,items:[F("6–10","",["Chin-ups","Underhand lat pulldown","Band-assisted pull-ups"]),F("8–15","",["Dips","Straight bar dips on a Smith machine","Band-assisted dips"]),F("5–10","",["Bodyweight Rows","Cable row"]),F("5 each side","",["Bulgarian Split Squat"]),F("15/15/15 s","",["Slow Push-Up"]),F("15 s","",["L-Sit","Tuck L-Sit"])]},
     {name:"Easy handstand",info:"",p:2,rest:60,items:[F("3 × 15 s","",["Chest-to-wall hold","Pike handstand"])]}],
    [{name:"Easy full body",info:"3 rounds, all easy · 60–90 s rest",p:1,rest:75,items:[F("6–10","",["Neutral-grip pull-ups","Neutral-grip lat pulldown","Band-assisted pull-ups"]),F("8–12","",["Push-ups, slow","Knee push-ups"]),F("8–12","",["Chest-supported dumbbell row","Bodyweight Rows"]),F("6 each side","",["Reverse lunges, slow lowering"]),F("12","",["Glute bridge, 1 s squeeze"]),F("20 s","",["Hollow body hold","Dead bug"])]},
     {name:"Easy mobility",info:"",p:2,rest:30,items:[F("2 × 30 s","",["Deep squat hold"]),F("5 each side","",["World's greatest stretch"])]}],
    [{name:"Light circuit",info:"3 rounds, all easy · 60–90 s rest",p:1,rest:75,items:[F("5–8","",["Scapula pull-ups","Band lat pulldown"]),F("6–10","",["Bench dips, feet on the floor","Band-assisted dips"]),F("8–12","",["Inverted rows under a table","Cable row"]),F("6 each side","",["Step-ups, slow"]),F("8 each side","",["Bird dog with a 3 s hold"]),F("20 s each side","",["Side plank on the forearm, feet staggered"])]},
     {name:"Easy balance",info:"",p:2,rest:30,items:[F("3 × 20 s","",["Single-leg stand, eyes closed"])]}]][dv])};
  case "TE": var tv=c.blk?(c.blk-1)%3:rotSet(),TT={pull:T("pull","reps",["Clean pull-ups"]),dips:T("dips","reps",["Dips"]),expl:T("expl","reps",["Explosive chest-to-bar pull-ups"]),mu:T("mu","reps",["Clean muscle-ups"]),
      tuck:T("tuck","s",["Tuck L-sit hold"]),lsit:T("lsit","s",["Straight-leg L-sit hold"]),hsw:T("hsw","s",["Chest-to-wall handstand"]),hsf:T("hsf","s",["Freestanding handstand"]),pike:T("pike","reps",["Pike push-ups"]),hang:T("hang","s",["Active Hang"])},
      TO=[["pull","dips","expl","mu","tuck","lsit","hsw","hsf","pike","hang"],["hsw","hsf","tuck","lsit","pull","expl","mu","dips","pike","hang"],["dips","pike","pull","expl","mu","tuck","lsit","hsw","hsf","hang"]][tv],
      TF=[null,{name:"Flush",info:"Easy, nose breathing",p:2,rest:0,items:[F("5 min","",["Easy cycling","Easy rowing"])]},{name:"Flush",info:"Easy, nose breathing",p:2,rest:0,items:[F("5 min","",["Easy walk"])]}][tv];
    return {goal:"Test all values. What you enter becomes your new status right away.",tv:tv,blocks:[WARM(),
    {name:"Test",info:["2–3 min rest between tests · only clean reps count","Skills first while fresh · 2–3 min rest between tests · only clean reps count","Pushing first · 2–3 min rest between tests · only clean reps count"][tv],p:1,rest:150,items:TO.map(function(q){return TT[q];})}].concat(TF?[TF]:[])};
  }
}
var ABS=[
 {n:"Anti-Extension",items:[F("20 s","Low back stays on the floor",["Hollow Rocks","Hollow body hold","Fast dead bugs"]),F("20 s","Glutes tight, do not sag",["Plank with shoulder taps","Body Saw","Slow mountain climbers","Ab Wheel Rollouts|g"])]},
 {n:"Compression",items:[F("20 s","Raise the straight legs, hands next to the knees",["Seated Pike Compressions","Tuck-Ups"]),F("20 s","No swinging",["Lying leg raises","V-Ups","Hanging Knee Raises|k"])]},
 {n:"Rotation (kickboxing)",items:[F("20 s","The ribcage rotates, not just the arms",["Russian Twists","Weighted Russian twists|d"]),F("20 s","Elbow to opposite knee, extend fully",["Bicycle Crunches","Windshield wipers, knees bent","Side plank dips, switch sides each round"])]},
 {n:"Posterior chain",items:[F("20 s","Arms and legs long, eyes to the floor",["Arch Body Rocks","Superman pulses","Swimmers"]),F("20 s","Hips up, pelvis still",["Glute bridge march","Fast bird dogs","Reverse hyperextension|g"])]}
];

