// A-027 doctrine table: movement pattern and replacement group per item key and variant, written down by hand
// (independent of PATK, itPat and kitGroup in the app). Used by t45 pattern-table and t28 minimal-kit.
// Row: [key, variant ('*' = every variant without its own row), pattern ('' = counts for no pattern), group].
// Groups are the Field kit / Never replacement groups: pull, push, knee (legs), hip (hinge), core for patterns;
// pattern-free items keep their muscle group (arms, shoulder, fore, calf, hipab; A-064: adductors hipad).
const ROWS=[
  // pull
  ...'a2_com a2_row a2_wpu a_expu a_lat a_row b2_lr b2_sw b_er b_fr b_neg c_pu ch_row fl_pull gl_pull h_pull mu_neg mu_pro u_row'.split(' ').map(k=>[k,'*','pull','pull']),
  // push (u_tri, b2_tr: triceps work counts as pressing)
  ...'a2_dtp a2_fl a2_ww a_pike a_sbd b2_am b2_dl b2_dp b2_tr b_pk b_pu c_dip ch_push gl_dip gl_push h_dip h_pike h_pu pl_pu u_sh u_tri'.split(' ').map(k=>[k,'*','push','push']),
  // A-069 gym catalogue forms
  ...'y_sip y_fly'.split(' ').map(k=>[k,'*','push','push']),['y_dl','*','hinge','hip'],
  ...'y_hs y_le'.split(' ').map(k=>[k,'*','legs','knee']),['y_jk','*','core','core'],
  // A-084 catalogue gap closure: presses/rows by pattern, triceps push, carry and holds core, adduction its own group (hipad),
  // shrugs, raises, rear-delt fly and curls pattern-free
  ...'y_bp y_cgb y_ohp y_idp y_cfly y_fepu y_cot'.split(' ').map(k=>[k,'*','push','push']),
  ...'y_bor y_smr y_apm y_wch y_chu'.split(' ').map(k=>[k,'*','pull','pull']),
  ...'y_fsq y_slp y_sss y_brl'.split(' ').map(k=>[k,'*','legs','knee']),
  ...'y_tbd y_drd y_bht y_slht y_smht'.split(' ').map(k=>[k,'*','hinge','hip']),
  ...'y_fc y_hb y_pl'.split(' ').map(k=>[k,'*','core','core']),
  ['y_cad','*','','hipad'],['y_shr','*','','shoulder'],['y_mlr','*','','shoulder'],['y_crd','*','','shoulder'],
  ...'y_crh y_sac y_idc y_prc'.split(' ').map(k=>[k,'*','','arms']),
  // A-089 catalogue part 3: presses, flyes, triceps and the kettlebell press push; high row pull; squat, lunge, knee extension
  // and sled legs; rack pull, sumo deadlift and the glute-ham raise hinge; crunches, twists, slams and the get-up core;
  // raises, upright rows, battle ropes pattern-free (shoulder), curls pattern-free (arms), calf raises calf
  ...'z_ibp z_dfl z_lhf z_arn z_tkb z_kcp'.split(' ').map(k=>[k,'*','push','push']),['z_mhr','*','pull','pull'],
  ...'z_smq z_rnd z_srl z_sld'.split(' ').map(k=>[k,'*','legs','knee']),
  ...'z_rkp z_ssd z_ghr'.split(' ').map(k=>[k,'*','hinge','hip']),
  ...'z_cru z_mcr z_rtw z_mbs z_tgu'.split(' ').map(k=>[k,'*','core','core']),
  ...'z_frr z_upr z_btr'.split(' ').map(k=>[k,'*','','shoulder']),
  ...'z_bcu z_ccu z_spc z_bbc'.split(' ').map(k=>[k,'*','','arms']),['z_scr','*','','calf'],
  // A-120 skill forms: pulls, presses, single-leg squats and the dragon flag count for their pattern; holds and balance drills
  // for none (like the plan's skill holds), with the group of the muscles that do the work
  ...'o_mu o_skc o_tw o_oap'.split(' ').map(k=>[k,'*','pull','pull']),...'o_bdp o_oapu o_rfl'.split(' ').map(k=>[k,'*','push','push']),
  ...'o_pis o_shr'.split(' ').map(k=>[k,'*','legs','knee']),['o_drf','*','core','core'],
  ...'o_fah o_bfl o_fgh o_bl'.split(' ').map(k=>[k,'*','','pull']),...'o_plp o_hsw o_hsf o_crow o_pwi o_sup'.split(' ').map(k=>[k,'*','','push']),
  ...'o_hba o_ls o_tls o_vs o_hf'.split(' ').map(k=>[k,'*','','core']),
  ...'o_hss o_tap o_bal o_kup o_shc o_bail o_gh o_spu o_spp'.split(' ').map(k=>[k,'*','','shoulder']),
  // legs (knee-dominant)
  ...'l_sq c_lu g_bss g_su gl_sq h_sq'.split(' ').map(k=>[k,'*','legs','knee']),
  // hinge = hip extension (x_be bench and a_hyp included)
  ...'g_ht g_kb g_rdl g_fp g_45 b_gl a_hyp gl_ht gl_rdl'.split(' ').map(k=>[k,'*','hinge','hip']),
  // A-064 (doctrine of the Captain): knee flexion trains the hamstrings and counts to the posterior chain (hinge, group hip)
  ['c_rdl','Romanian deadlift','hinge','hip'],['c_rdl','Leg curl machine','hinge','hip'],['c_rdl','Nordic Curls','hinge','hip'],['c_rdl','Seated leg curl','hinge','hip'],['c_rdl','Lying leg curl','hinge','hip'],
  ['h_ham','Single-leg glute bridge','hinge','hip'],['h_ham','Romanian deadlift','hinge','hip'],['h_ham','Nordic curls, feet under the sofa','hinge','hip'],
  ['b_jump','Kettlebell Swings','hinge','hip'],['b_jump','Box Jumps','legs','hip'],['b_jump','Jumping Squats','legs','hip'],
  ['x_be','Back extension bench','hinge','hip'],['x_be','Superman holds','core','hip'],['x_be','Bird dog','core','hip'],
  // A-043 rotation sets: legs, hinge, pull, core, pattern-free calf and abduction work
  ...'r_lu1 r_lu2 r_bs1 r_bs2 r_su1 r_su2'.split(' ').map(k=>[k,'*','legs','knee']),
  ...'r_rd1 r_rd2 r_kb1 r_kb2 r_fp1 r_fp2 r_45a r_45b'.split(' ').map(k=>[k,'*','hinge','hip']),
  ...'r_ur1 r_ur2'.split(' ').map(k=>[k,'*','pull','pull']),
  ...'r_db1 r_db2 r_pa1 r_pa2 r_sp1 r_sp2 r_lr1 r_lr2 r_aw1 r_aw2'.split(' ').map(k=>[k,'*','core','core']),
  ['r_sp2','Short-lever adductor plank','','core'],  // A-064: an adductor form counts for no pattern (its own group by variant, see ADDF)
  ['r_ca1','*','','calf'],['r_ca2','*','','calf'],['r_gm1','*','','hipab'],['r_gm2','*','','hipab'],
  // core
  ...'x_aw x_db x_lr x_pal x_sp kp_pal kp_rot'.split(' ').map(k=>[k,'*','core','core']),
  // variant-dependent arms: only chin-up negatives pull
  ['u_cur','EZ-bar curls','','arms'],['u_cur','Dumbbell curls','','arms'],['u_cur','Band curls','','arms'],['u_cur','Chin-up negatives','pull','arms'],['u_cur','Cable curls','','arms'],
  // pattern-free accessory (leg accessory: calf raises and abduction never count for legs)
  ['c_calf','*','','calf'],['c_tib','*','','calf'],['g_ab','*','','hipab'],['c_gm','*','','hipab'],['kp_cop','*','','hipad'],
  ['b2_cu','*','','arms'],['fa_rc','*','','fore'],['fa_wc','*','','fore'],
  ...'c_rf s_er sh_fp sh_sa sh_y u_lat u_rd h_fp'.split(' ').map(k=>[k,'*','','shoulder']),
  ['fl_h','*','','pull'],['km_front','*','','core'],['km_horse','*','','core'],['km_side','*','','core'],['s_hang','*','','pull'],['pl_h','*','','push'],['hk_pl','*','','push']];
// Home view: the group follows the shown variant's pattern (x_be at home: superman holds → core).
const HOME_GROUP={x_be:'core'};
// Fixed items with real load: [block, first option ('*' any), pattern, counted sets (null = by level)]; deload/warm-up
// fixed items carry no load. One set per started 10 reps of the dose (EMOM 10 × 2 → 2, "30" → 3). Core Blitz: rounds / 2.
const FIXED=[['Muscle-Up EMOM','*','pull',2],['Muscle-Up-Skill','*','pull',null],['Block 2','Push-ups','push',3],['Block 3','Bodyweight Rows','pull',3],['Block 4','Jumping Squats','legs',3]];
const BLITZ={full:4,mini:2};
// A-052 pain doctrine for the rotation sets B/C: one row per exercise name with the pain regions that filter it
// (w wrist, s shoulder, e elbow, k knee, b lower back, a ankle, h hip; '' = none), written down by hand. A new
// rotation name needs a row here (t44 checks it), and a B/C form never escapes a region that filters every set-A form.
const PAIN=[
  ["r_lu1","Dumbbell reverse lunges","kah"],
  ["r_lu1","Reverse lunges, slow lowering","kah"],
  ["r_lu1","Deficit reverse lunges on a step","kah"],
  ["r_lu2","Dumbbell lateral lunges","kah"],
  ["r_lu2","Lateral lunges","kah"],
  ["r_lu2","Slider lateral lunges","kah"],
  ["r_bs1","Dumbbell front-foot elevated split squat","kh"],
  ["r_bs1","Split squat","kh"],
  ["r_bs1","Front-foot elevated split squat","kh"],
  ["r_bs2","Dumbbell curtsy lunges","kah"],
  ["r_bs2","Curtsy lunges","kah"],
  ["r_bs2","Goblet curtsy lunges","kah"],
  ["r_su1","Dumbbell lateral step-ups","ka"],
  ["r_su1","Lateral step-ups on a chair","ka"],
  ["r_su1","Skater squats","k"],
  ["r_su2","Goblet box squat","k"],
  ["r_su2","Box squat to a chair","k"],
  ["r_su2","Heels-elevated squats","k"],
  ["r_rd1","Dumbbell B-stance Romanian deadlift","b"],
  ["r_rd1","B-stance hip hinge, hands on hips","b"],
  ["r_rd1","Single-leg reaching hinge","b"],
  ["r_rd2","Kettlebell deadlift","b"],
  ["r_rd2","Dumbbell deadlift","b"],
  ["r_rd2","Hip hinge with a long reach","b"],
  ["r_kb1","Cable standing hip extension","h"],
  ["r_kb1","Band standing hip extension","h"],
  ["r_kb1","Quadruped hip extension","h"],
  ["r_kb2","Machine hip extension","h"],
  ["r_kb2","Banded donkey kicks","h"],
  ["r_kb2","Prone bent-knee hip extension","h"],
  ["r_fp1","Dumbbell glute bridge","h"],
  ["r_fp1","Glute bridge, 1 s squeeze","h"],
  ["r_fp1","Glute bridge, feet elevated","h"],
  ["r_fp2","Barbell glute bridge","h"],
  ["r_fp2","Glute bridge with a 3 s hold","h"],
  ["r_fp2","Single-leg glute bridge, short lever","h"],
  ["r_45a","Kettlebell sumo deadlift","kbh"],
  ["r_45a","Sumo good mornings","kbh"],
  ["r_45a","Sumo good mornings, slow lowering","kbh"],
  ["r_45b","Seated good mornings","b"],
  ["r_45b","Prone hip extension off a bed","bh"],
  ["r_45b","Kneeling hip hinge","b"],
  ["r_ca1","Seated calf raises","a"],
  ["r_ca1","Bent-knee calf raises on a step","a"],
  ["r_ca1","Bent-knee calf raises","a"],
  ["r_ca2","Leg press calf raises","ka"],
  ["r_ca2","Pogo hops","ka"],
  ["r_ca2","Single-leg pogo hops","ka"],
  ["r_gm1","Cable hip abduction","h"],
  ["r_gm1","Banded clamshells","h"],
  ["r_gm1","Clamshells with a pause","h"],
  ["r_gm2","Seated band abduction","h"],
  ["r_gm2","Side plank clamshells","h"],
  ["r_gm2","Standing hip abduction","h"],
  ["r_db1","Cable crunch",""],
  ["r_db1","Reverse crunches",""],
  ["r_db1","Reverse crunches, slow lowering",""],
  ["r_db2","Decline sit-ups",""],
  ["r_db2","Dead bug with leg lowering",""],
  ["r_db2","Hollow leg lowers",""],
  ["r_pa1","Cable half-kneeling chop","b"],
  ["r_pa1","Band half-kneeling chop","b"],
  ["r_pa1","Plank with arm reach",""],
  ["r_pa2","Suitcase march",""],
  ["r_pa2","Bird dog with a 3 s hold",""],
  ["r_pa2","Bear plank shoulder taps","ws"],
  ["r_sp1","Side plank, feet on a bench",""],
  ["r_sp1","Side plank on the forearm, feet staggered",""],
  ["r_sp1","Side plank with a reach-through hold",""],
  ["r_sp2","Suitcase hold",""],
  ["r_sp2","Side-lying lateral leg hold",""],
  ["r_sp2","Short-lever adductor plank","h"],
  ["r_lr1","Hanging oblique knee raises","b"],
  ["r_lr1","Hanging oblique knee raises at the bar","b"],
  ["r_lr1","Lying windshield wipers","b"],
  ["r_lr2","Dip-station leg raises","bh"],
  ["r_lr2","Lying toe touches","b"],
  ["r_lr2","Lying leg raises with a hip lift","bh"],
  ["r_aw1","Barbell rollouts",""],
  ["r_aw1","Long-lever plank walkouts",""],
  ["r_aw1","Bear crawl",""],
  ["r_aw2","Body saw on a cable machine",""],
  ["r_aw2","Plank reaches",""],
  ["r_aw2","Body saw on the floor",""],
  ["r_ur1","Seal row",""],
  ["r_ur1","Prone dumbbell row on a chair",""],
  ["r_ur1","Towel rows on a door",""],
  ["r_ur2","Landmine row",""],
  ["r_ur2","Single-arm band row",""],
  ["r_ur2","Table rows, feet elevated",""],
];
// A-064: every knee-flexion form (pattern hinge, never legs) and every adductor form (group hipad, no pattern), by name.
const KNEEF=['Leg curl machine','Nordic Curls','Nordic curls, feet under the sofa','Seated leg curl','Lying leg curl','Glute-ham raise'];  // A-089: seated / lying leg curl, glute-ham raise
const ADDF=['Copenhagen Plank','Adductor machine','Short-lever adductor plank','Side-lying adductor raises','Cable hip adduction'];
const pk=k=>String(k||'').replace(/^(mx_|fav_)+/,'');
function row(key,name){const k=pk(key);return ROWS.find(r=>r[0]===k&&r[1]===name)||ROWS.find(r=>r[0]===k&&r[1]==='*')||null;}
function pattern(key,name){const r=row(key,name);return r?r[2]:undefined;}
function group(key,name,home){const k=pk(key);if(home&&HOME_GROUP[k])return HOME_GROUP[k];const r=ROWS.find(x=>x[0]===k);return r?r[3]:undefined;}
module.exports={ROWS,FIXED,BLITZ,HOME_GROUP,PAIN,KNEEF,ADDF,row,pattern,group,pk};
