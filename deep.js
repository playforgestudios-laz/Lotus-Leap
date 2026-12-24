/* Deep water: 5 unique bosses (sequential progression), high-detail menacing art, distinct mechanics, mini scouts, exit portals, shield bubbles, exclusive boss loot & PvZ-style Codex */
(()=>{
const start0=startDive,update0=updateDive,draw0=drawDive;
const rnd=(a,b)=>a+Math.random()*(b-a);
const frogX=()=>Math.max(120,W*.26);
const midY=()=>rnd(130,Math.max(180,H-130));
const near=(x,y,r)=>!!dive&&Math.hypot(frogX()-x,dive.y-y)<r;
const pop=(t,x,y)=>dive&&dive.pops.push({x,y:y-24,l:1.5,t});
const score=n=>{sc+=n,updBest(),hud()};
const coins=(n,x,y,label="")=>{if(S.zen)return;const got=n*PX();diveCoins+=got,earnRunCoins(n),pop(label+"+"+got+" ₹",x,y),save(),hud()};
const leave=()=>{dive.exit=1,dive.exitP=0,diveHold=!1,tone(480,.28,"sine",.2,1080)};

/* ===== Codex Discovery Helpers ===== */
const seeCodex=id=>{
  if(!id)return;
  Array.isArray(S.codexSeen)||(S.codexSeen=[]);
  if(!S.codexSeen.includes(id)){S.codexSeen.push(id),save(),updateCodexBadge()}
};
const updateCodexBadge=()=>{
  const el=$("codex-cnt");
  if(!el)return;
  const n=(Array.isArray(S.codexSeen)?S.codexSeen.length:0);
  el.textContent=n+"/"+CODEX_LIST.length;
};
window.updateCodexBadge=updateCodexBadge;

/* ===== 5 Boss Definitions ===== */
const BOSS_DEFS={
  octo:{
    id:"octo",name:"ABYSSAL OCTOPUS",hp:20,hHp:30,accent:"#ff6fa5",
    tip:"dodge tentacle lash • grab pearls",
    loot:"🐙 Octopus Crown (Hat)",
    role:"Tentacle Guardian",
    habitat:"Sunken Cenote Core",
    threat:4,
    desc:"An ancient crimson-violet cephalopod that guards the deep exit gate. Its glowing eyes narrow in rage as it whips across the entire cavern.",
    attacks:"Sweeping tentacle whip lash with red telegraph lane; homing ink blasts below 12 HP; accelerated rage speed.",
    weak:"Collect floating golden pearls to fire homing shots straight into its mantle."
  },
  crab:{
    id:"crab",name:"KING REEF CRAB",hp:22,hHp:32,accent:"#ff8b4a",
    tip:"wait for claw slam • hit exposed core (2×)",
    loot:"🦀 Crab Shell Armor (Outfit)",
    role:"Armored Floor Sovereign",
    habitat:"Coral Reef Trench",
    threat:4,
    desc:"A colossal royal reef crab clad in scarred volcanic chitin and barnacle armor. Pearl shots ricochet off its closed claws until it slams the seabed wide open.",
    attacks:"Armored carapace deflects shots while closed; ground-slam dual shockwaves; raining spiny reef boulders from above.",
    weak:"Survive the slam to expose its glowing golden chest core — pearls deal 2× damage while open!"
  },
  serpent:{
    id:"serpent",name:"ELECTRIC SERPENT",hp:20,hHp:30,accent:"#5ef5ff",
    tip:"thread dual beams & arc gates • grab pearls",
    loot:"⚡ Volt Lightning (Trail)",
    role:"High-Voltage Wyrm",
    habitat:"Bioluminescent Cavern",
    threat:5,
    desc:"A nightmarish armored sea wyrm crackling with arcs of plasma along serrated spine fins. It cages prey inside polarized lightning corridors.",
    attacks:"Targeted lightning beams; dual high/low Tesla corridor beams; sweeping vertical electric arc gates; homing static orbs in rage.",
    weak:"Watch the thin cyan aiming wire and thread the glowing dark gap inside dual beams and arc gates."
  },
  empress:{
    id:"empress",name:"JELLY EMPRESS",hp:24,hHp:34,accent:"#d48aff",
    tip:"find the crowned real one • weave pulse rings",
    loot:"🌌 Aurora Nebula (Trail)",
    role:"Bioluminescent Sovereign",
    habitat:"Deep Aurora Abyss",
    threat:5,
    desc:"A haunting translucent eldritch medusa whose beating internal core glows through veined glass. She splits into ghostly mirages and shifts the abyssal tide.",
    attacks:"Expanding bioluminescent rings with safe gaps; phase mirage clones; pulsing vertical tidal current; drifting spore minions.",
    weak:"Spot the magenta Empress wearing the solid golden crown — and ride the tidal bubbles through each ring's gap."
  },
  angler:{
    id:"angler",name:"OBSIDIAN ANGLER",hp:26,hHp:36,accent:"#ffd452",
    tip:"resist lure pull • dodge jaw dash in the dark",
    loot:"🏮 Angler Lure (Hat)",
    role:"Abyssal Apex Predator",
    habitat:"Trench of Shadows",
    threat:5,
    desc:"A scarred deep-sea leviathan crowned by a hypnotic glowing lantern. It plunges the cavern into pitch-black abyssal darkness to ambush prey with its gaping fang-lined maw.",
    attacks:"Abyssal blackout darkness; hypnotic lure suction vortex; blistering horizontal jaw-snap dashes (double feint in rage); drifting lantern mines.",
    weak:"Follow the warm glow around your frog and the Angler's lure. Swim against its suction pull and dodge off the golden sightline."
  }
};
const BOSS_ORDER=["octo","crab","serpent","empress","angler"];

const OVERWORLD_LIST=[
  {world:"overworld",cat:"pond",id:"o_koi",name:"Koi Fish",role:"Peaceful Swimmer",habitat:"Sunlit Pond",threat:0,badge:"Ambient",
    desc:"Classic vermilion-and-ivory pond carp gliding gracefully beneath floating lily pads. They dart away playfully whenever the frog splashes nearby.",
    attacks:"Harmless — brings the sunlit pond to life!",weak:"None — enjoy watching them weave between pads."},
  {world:"overworld",cat:"pond",id:"o_goldkoi",name:"Golden Koi",role:"Fortune Swimmer",habitat:"Golden Lily Zone",threat:0,badge:"Rare",
    desc:"A shimmering metallic-gold koi said to bless ponds with golden lilies and lucky leaps. Its bright tail glints vividly through clear ripples.",
    attacks:"Harmless — a sign of rich bonus pads nearby.",weak:"Spot golden lilies to earn big bonus leaps and coins."},
  {world:"overworld",cat:"pond",id:"o_snap",name:"Snapping Fish",role:"Pond Ambusher",habitat:"Deep Pond Surface",threat:3,badge:"Hazard",
    desc:"A fierce teal-backed predator with jagged ivory teeth that bursts out of the water in a silver arc near open lanes.",
    attacks:"Sudden arcing leaps out of the pond surface.",weak:"Time your jumps cleanly between leaps and never linger near splashes."},
  {world:"overworld",cat:"pond",id:"o_dolphin",name:"Pond Dolphin",role:"Acrobatic Jumper",habitat:"Open Pond Lanes",threat:0,badge:"Friend",
    desc:"A playful sapphire dolphin that breaches in joyful backflips when the frog zooms close across the pond.",
    attacks:"Harmless — triggers celebratory flips as you pass!",weak:"Leap nearby to rack up dolphin flip counts."},
  {world:"overworld",cat:"pond",id:"o_turtle",name:"Pond Turtle",role:"Gentle Cruiser",habitat:"Calm Shoreline",threat:0,badge:"Ambient",
    desc:"A mossy-shelled river turtle paddling serenely near the edge of the pond while tiny bubbles trail behind its flippers.",
    attacks:"Harmless — a peaceful guardian of the banks.",weak:"None — keeps the shore cozy."},
  {world:"overworld",cat:"pond",id:"o_duck",name:"Duck & Ducklings",role:"Surface Family",habitat:"Upper Pond",threat:0,badge:"Ambient",
    desc:"An emerald-headed mallard leading a line of fluffy golden ducklings across the tranquil top edge of the pond.",
    attacks:"Harmless — paddlers of the upper current.",weak:"None — pure pond charm."},
  {world:"overworld",cat:"pond",id:"o_dragonfly",name:"Dragonfly",role:"Zipping Bonus Bug",habitat:"Above Lily Pads",threat:0,badge:"+3 Coins",
    desc:"An iridescent turquoise dragonfly darting swiftly above the pads with translucent twin wings shimmering in the sun.",
    attacks:"Harmless — zips across jump arcs.",weak:"Jump close to snag it with the frog's tongue for +3 coins!"},
  {world:"overworld",cat:"pond",id:"o_butterfly",name:"Butterfly",role:"Blossom Flitter",habitat:"Daytime Breeze",threat:0,badge:"+3 Coins",
    desc:"A vibrant pastel butterfly drifting lazily on warm pond breezes, painted with symmetrical meadow wing spots.",
    attacks:"Harmless — floats gently across your path.",weak:"Arc straight through it during a jump for +3 coins!"},
  {world:"overworld",cat:"pond",id:"o_firefly",name:"Firefly",role:"Night Lantern Bug",habitat:"Twilight Pond",threat:0,badge:"+3 Coins",
    desc:"A glowing amber firefly that emerges in Twilight skies, pulsing softly like a tiny floating lantern above dark water.",
    attacks:"Harmless — illuminates the twilight air.",weak:"Catch it in mid-air at night for +3 coins!"},
  {world:"overworld",cat:"pond",id:"o_strider",name:"Water Strider",role:"Ripple Skimmer",habitat:"Calm Shallows",threat:0,badge:"Ambient",
    desc:"A delicate long-legged pond skater balancing effortlessly on surface tension, leaving tiny twin ring ripples with every stroke.",
    attacks:"Harmless — skims smoothly along the edges.",weak:"None — a master of balance."},

  {world:"overworld",cat:"biome",id:"o_fox",scId:1,name:"Sunset Fox",role:"Shoreline Companion",habitat:"Sunset Pond",threat:0,badge:"Biome 1",
    desc:"A warm russet fox with a fluffy white-tipped tail and twitching whiskers watching the glowing dusk shimmer across the water.",
    attacks:"Friendly bankside spectator.",weak:"Visit the Sunset biome to meet it!"},
  {world:"overworld",cat:"biome",id:"o_owl",scId:2,name:"Twilight Owl",role:"Night Watcher",habitat:"Twilight Pond",threat:0,badge:"Biome 2",
    desc:"A round indigo-feathered owl perched quietly beneath starry skies, blinking luminous golden eyes at every firefly that passes.",
    attacks:"Friendly night spectator.",weak:"Visit the Twilight biome to spot it!"},
  {world:"overworld",cat:"biome",id:"o_lamb",scId:3,name:"Candy Dream Lamb",role:"Pastel Companion",habitat:"Candy Dream",threat:0,badge:"Biome 3",
    desc:"A cloud-soft pink wool lamb wearing a crisp teal bow. It bounces cheerfully along cotton-candy hills as you leap.",
    attacks:"Friendly dreamland spectator.",weak:"Visit the Candy Dream biome to meet it!"},
  {world:"overworld",cat:"biome",id:"o_sakura_fox",scId:4,name:"Sakura Kitsune",role:"Blossom Spirit",habitat:"Cherry Blossom",threat:0,badge:"Biome 4",
    desc:"A bright apricot fox pup adorned with a blooming five-petal sakura flower beside its ear, wagging excitedly through drifting petals.",
    attacks:"Friendly blossom spectator.",weak:"Visit the Cherry Blossom biome to meet it!"},
  {world:"overworld",cat:"biome",id:"o_panda",scId:5,name:"Bamboo Panda",role:"Grove Companion",habitat:"Misty Bamboo",threat:0,badge:"Biome 5",
    desc:"A cozy black-and-white giant panda serenely munching crisp bamboo shoots along the misty emerald riverbank.",
    attacks:"Friendly bamboo spectator.",weak:"Visit the Misty Bamboo biome to meet it!"},
  {world:"overworld",cat:"biome",id:"o_squirrel",scId:6,name:"Maple Squirrel",role:"Autumn Gatherer",habitat:"Autumn Maple",threat:0,badge:"Biome 6",
    desc:"An energetic russet squirrel with a bushy flame-orange tail perched among falling crimson maple leaves along the bank.",
    attacks:"Friendly autumn spectator.",weak:"Visit the Autumn Maple biome to meet it!"},
  {world:"overworld",cat:"biome",id:"o_penguin",scId:7,name:"Glacier Penguin",role:"Frosty Waddler",habitat:"Crystal Glacier",threat:0,badge:"Biome 7",
    desc:"A plump slate-blue penguin wrapped in a cozy red scarf, happily waddling across sparkling ice banks beside the chilly pond.",
    attacks:"Friendly glacier spectator.",weak:"Visit the Crystal Glacier biome to meet it!"},
  {world:"overworld",cat:"biome",id:"o_monkey",scId:8,name:"Jungle Monkey",role:"Canopy Hopper",habitat:"Deep Jungle",threat:0,badge:"Biome 8",
    desc:"A mischievous cinnamon-brown monkey curling its springy tail and hopping playfully along lush mossy jungle shores.",
    attacks:"Friendly jungle spectator.",weak:"Visit the Deep Jungle biome to meet it!"},

  {world:"overworld",cat:"hazard",id:"o_log",name:"Drifting Log",role:"River Obstacle",habitat:"Pond Surface",threat:2,badge:"Obstacle",
    desc:"A weathered cedar timber carried slowly across the water with wet bark grain and mossy edges. Steady feet are needed to cross it.",
    attacks:"Shifts position in the current — poor landings risk a splash.",weak:"Aim for the center of the log or leap smoothly to the next pad."},
  {world:"overworld",cat:"hazard",id:"o_whirl",name:"Whirlpool",role:"Abyssal Portal",habitat:"Deep Surface Vortex",threat:4,badge:"Portal",
    desc:"A swirling cyan-to-midnight vortex spinning open on the pond surface. Leaping inside plunges the frog straight down into the Underwater World!",
    attacks:"Leads directly into deep-sea stages and sequential Boss battles.",weak:"Land cleanly inside the vortex when you're ready to dive for treasures and bosses."}
];
const UNDERWATER_LIST=[
  ...BOSS_ORDER.map(id=>Object.assign({world:"underwater",cat:"boss"},BOSS_DEFS[id])),
  {world:"underwater",cat:"npc",id:"c_crab",name:"Reef Crab",role:"Seabed Scuttler",habitat:"Sandy Reef Floor",threat:2,
    desc:"Jointed crimson reef crabs patrolling the sandy dunes beneath kelp forests. They snip playfully with ivory-tipped pincers.",
    attacks:"Side-to-side patrol along the bottom floor.",weak:"Stay slightly above the sand bed when passing over them."},
  {world:"underwater",cat:"npc",id:"c_viper",name:"Deep Viperfish",role:"Cavern Hunter",habitat:"Mid-Depth Currents",threat:3,
    desc:"Sleek armored ambush predators sporting iridescent silver-slate scales and razor-sharp fangs.",
    attacks:"Fast horizontal swim straight through the mid-water.",weak:"Shift vertically early to glide cleanly over or under."},
  {world:"underwater",cat:"npc",id:"c_jelly",name:"Moon Jellyfish",role:"Glowing Drifter",habitat:"Sunlit Cavern",threat:2,
    desc:"Translucent pulsing bells trailing silky bioluminescent tentacles that gently bob up and down.",
    attacks:"Vertical bobbing drift; stinging tentacles on contact.",weak:"Time your swim stroke past the top or bottom of its bob cycle."},
  {world:"underwater",cat:"npc",id:"c_clown",name:"Clownfish",role:"Peaceful Swimmer",habitat:"Shallow Reef",threat:0,
    desc:"Cheerful tangerine reef fish banded in crisp white stripes. They school peacefully through swaying god-rays.",
    attacks:"Harmless — brings the reef cavern to life!",weak:"None — enjoy the scenery."},
  {world:"underwater",cat:"npc",id:"c_tang",name:"Royal Blue Tang",role:"Peaceful Swimmer",habitat:"Coral Arches",threat:0,
    desc:"Vibrant sapphire swimmers with canary-yellow tails darting between glowing cenote crystals.",
    attacks:"Harmless — swims in graceful schools.",weak:"None — enjoy the scenery."},
  {world:"underwater",cat:"npc",id:"c_mini_octo",name:"Juvenile Octopus",role:"Seeking Scout",habitat:"Deeper Currents",threat:3,
    desc:"Agile crimson-orange octopuses that subtly track the frog's depth as they drift across deeper stages.",
    attacks:"Gentle vertical homing drift toward the frog.",weak:"Bait it high, then dip cleanly underneath."},
  {world:"underwater",cat:"npc",id:"c_mini_serpent",name:"Spark Eel",role:"Voltage Scout",habitat:"Charged Cavern",threat:4,
    desc:"Sinuous miniature offshoots of the Electric Serpent. Their crackling spines flash bright cyan before surging forward.",
    attacks:"Sinusoidal swim with periodic high-voltage speed surges.",weak:"Watch for the bright cyan spark flare and shift out of its lane."},
  {world:"underwater",cat:"npc",id:"c_mini_angler",name:"Lantern Anglerling",role:"Shadow Ambusher",habitat:"Deep Abyss",threat:4,
    desc:"Palm-sized obsidian offspring of the Angler Titan. Their dangling golden lure flares fiery orange right before a snapping lunge.",
    attacks:"Slow stalking drift followed by a rapid forward lunge when aligned horizontally.",weak:"Stay above or below its glowing golden lure to avoid triggering the lunge."}
];
const CODEX_LIST=[...OVERWORLD_LIST,...UNDERWATER_LIST];
const BIOME_ANIMAL_IDS={1:"o_fox",2:"o_owl",3:"o_lamb",4:"o_sakura_fox",5:"o_panda",6:"o_squirrel",7:"o_penguin",8:"o_monkey"};
const syncOverworldCodex=()=>{
  if(typeof S!=="object"||!S)return;
  Array.isArray(S.codexSeen)||(S.codexSeen=[]);
  const add=id=>{if(id&&!S.codexSeen.includes(id))S.codexSeen.push(id),changed=1};
  let changed=0;
  // Starting Sunny Day pond wildlife always visible on first launch
  add("o_koi"),add("o_duck"),add("o_strider"),add("o_turtle"),add("o_log");
  if(S.triedWhirl||(S.diveCnt||0)>0)add("o_whirl");
  if((S.bugs||0)>0)add("o_dragonfly"),add("o_butterfly");
  if((S.maxNight||0)>0||S.scene===2)add("o_firefly");
  if((S.dflips||0)>0)add("o_dolphin");
  if((S.lotusCnt||0)>0||(S.best||0)>=25)add("o_goldkoi");
  if((S.best||0)>=10)add("o_snap");
  if(BIOME_ANIMAL_IDS[S.scene])add(BIOME_ANIMAL_IDS[S.scene]);
  // Ensure any previously defeated boss (e.g. legacy S.octoKills saves) is always revealed in Codex
  if(typeof BOSS_ORDER!=="undefined"){for(const id of BOSS_ORDER){if(bossKillsOf(id)>0)add(id)}}
  if(changed){save(),updateCodexBadge()}
};
// Hook FT.sight if present so live pond catches/sightings unlock Overworld entries immediately
if(typeof FT==="object"&&FT&&typeof FT.sight==="function"&&!FT._cxHooked){
  const _origSight=FT.sight.bind(FT);
  FT.sight=k=>{
    _origSight(k);
    if(k==="dolphin")seeCodex("o_dolphin");
    else if(k==="dragonfly")seeCodex("o_dragonfly");
    else if(k==="butterfly")seeCodex("o_butterfly");
    else if(k==="firefly")seeCodex("o_firefly");
    else if(k==="goldkoi")seeCodex("o_goldkoi");
    else if(k==="snap")seeCodex("o_snap");
    else if(k==="turtle")seeCodex("o_turtle");
    else if(k==="koi")seeCodex("o_koi");
  };
  FT._cxHooked=1;
}

/* ===== Strict Sequential Boss Progression ===== */
const bossKillsOf=id=>{
  const k=(S.bossKills&&typeof S.bossKills==="object"?S.bossKills[id]:0)||0;
  return id==="octo"?Math.max(k,S.octoKills||0):k;
};
const bossUnlocked=id=>{
  const idx=BOSS_ORDER.indexOf(id);
  if(idx<=0)return true;
  return bossKillsOf(BOSS_ORDER[idx-1])>0;
};
const pickNextBoss=()=>{
  for(const id of BOSS_ORDER)if(bossKillsOf(id)<=0)return id;
  let best=BOSS_ORDER[0],min=bossKillsOf(best);
  for(const id of BOSS_ORDER){const c=bossKillsOf(id);if(c<min){min=c;best=id}}
  return best;
};

/* ===== Core Dive Hooks ===== */
startDive=wx=>{
  start0(wx);
  dive&&!dive.foes&&Object.assign(dive,{el:1.5,sh:0,chest:1,foes:[],pearls:[],shots:[],rings:[],waves:[],mines:[],arcs:[],clones:[],dark:0,tide:0,pull:0,gate:null,boss:null,stage:0,chests:0,foeT:3,airT:7,ptT:2});
  seeCodex("c_clown"),seeCodex("c_tang"),seeCodex("c_crab"),seeCodex("c_jelly");
};

const hit=()=>{
  if(!dive||dive.inv>0)return;
  dive.inv=1.5;
  if(dive.sh){dive.sh=0,tone(900,.18,"sine",.2,300),pop("Bubble popped!",frogX(),dive.y);return}
  dive.hurt=.7,S.zen||hearts--,tone(190,.22,"triangle",.2,90),hud();
  if(hearts<=0){window._savedDive=dive,dive.enterP=1,dive.intro=Math.max(1.5,dive.intro||0),hearts=0,diveFade=1,diveHold=!1,window.silenceSurf&&window.silenceSurf(),over()}
};

const defeatBoss=(d,b,x)=>{
  b.dead=.01,b.lash=null,b.beam=null,b.beam2=null,b.dash=null,b.slam=null,b.suck=0;
  d.foes=[],d.pearls=[],d.shots=[],d.rings=[],d.waves=[],d.mines=[],d.arcs=[],d.clones=[];
  d.dark=0,d.tide=0,d.pull=0;
  d.gate={x:Math.min(W-120,Math.max(W*.6,b.x)),y:H*.5};
  coins(S.hard?1250:1000,x+80,d.y,"Final treasure! "),score(10),treasureSnd();
  if(!S.zen&&!MP.active){
    S.bossKills&&typeof S.bossKills=="object"||(S.bossKills={});
    S.bossKills[b.id]=(S.bossKills[b.id]||0)+1;
    if(b.id==="octo"){S.octoKills=(S.octoKills||0)+1;S.hard&&(S.octoHardKills=(S.octoHardKills||0)+1)}
    window.unlockBossLoot&&window.unlockBossLoot(b.id);window.CG&&window.CG.happy&&window.CG.happy();window.Y8Bridge&&window.Y8Bridge.awardAchievement(b.id,BOSS_DEFS[b.id].name);
    const nextIdx=BOSS_ORDER.indexOf(b.id)+1;
    if(nextIdx<BOSS_ORDER.length&&bossKillsOf(BOSS_ORDER[nextIdx])===0){
      pop("Unlocked: "+BOSS_DEFS[BOSS_ORDER[nextIdx]].name+"!",W*.5,112);
    }
    save(),checkAch(),updateCodexBadge();
  }
};

updateDive=dt=>{
  if(!dive)return;
  window.silenceSurf&&window.silenceSurf();
  if(dive.intro<1.5||dive.exit)return update0(dt);
  if(away)return;
  const d=dive,x=frogX(),lv=Math.min(4,1+Math.floor(d.el/45)),spd=d.spd*(1+.1*(lv-1));
  d.el+=dt,d.sc+=spd*dt,d.t=d.el<4?d.maxT:5,d.enterP=Math.min(1,d.enterP+dt*1.6),diveFade=Math.min(1,diveFade+dt*3.4);
  for(const k of["kick","inv","hurt"])d[k]=Math.max(0,d[k]-dt*(k=="kick"?4.5:1));
  d.pops.forEach(p=>{p.l-=dt,p.y-=34*dt});
  window.compactArr?compactArr(d.pops,p=>p.l>0):d.pops=d.pops.filter(p=>p.l>0);
  diveHold?(d.vy-=1050*dt,d.kick=Math.max(d.kick,.35)):d.vy+=615*dt;
  /* Empress gentle tidal drift */
  if(d.tide)d.vy+=d.tide*dt;
  d.vy=Math.max(-465,Math.min(428,d.vy*Math.pow(.94,dt*60))),d.y+=d.vy*dt;
  d.y<74&&(d.y=74,d.vy=Math.max(0,d.vy*.2)),d.y>H-72&&(d.y=H-72,d.vy=Math.min(0,d.vy*.2));
  Math.random()<dt*12&&d.bubbles.push({x:x-18,y:d.y,vx:-rnd(30,65),vy:-rnd(45,100),r:rnd(2,6),l:1.1});
  d.bubbles.forEach(b=>{b.x+=b.vx*dt,b.y+=b.vy*dt,b.l-=dt});
  window.compactArr?compactArr(d.bubbles,b=>b.l>0):d.bubbles=d.bubbles.filter(b=>b.l>0);
  diveKelp.forEach(k=>{k.x-=spd*.42*dt,k.x<-40&&(k.x+=W+160)});
  diveFish.forEach(f=>{f.x+=(f.dir*f.spd-spd*.25)*dt,f.x<-80&&(f.x=W+90),f.x>W+120&&(f.x=-60)});
  diveItems.forEach(it=>{
    it.x-=spd*dt;if(it.got||!near(it.x,it.y,44))return;it.got=1;
    if(it.kind=="air")d.sh=1,pop("Bubble shield!",it.x,it.y),tone(760,.15,"sine",.16,1180);
    else if(it.kind=="chest")coins(120,it.x,it.y,"Treasure! "),treasureSnd(),!S.zen&&!MP.active&&(S.chestCnt=(S.chestCnt||0)+1,save(),checkAch());
    else coins(it.kind=="pearl"?8:it.kind=="star"?5:4,it.x,it.y),score(1),tone(880,.15,"sine",.16,1240);
  });
  window.compactArr?compactArr(diveItems,it=>!it.got&&it.x>-60):diveItems=diveItems.filter(it=>!it.got&&it.x>-60);
  while(diveItems.length<10)spawnDiveObj();
  (d.ptT-=dt)<0&&(d.ptT=2,score(1));
  (d.airT-=dt)<0&&(d.airT=9,diveItems.push({x:W+60,y:midY(),kind:"air",ph:0,got:0}));
  while(diveJellies.length<1+lv)diveJellies.push({x:W+rnd(80,600),y:midY(),ph:rnd(0,6),bob:rnd(25,55),spd:rnd(45,75)});
  diveJellies.forEach(j=>{j.x-=(spd*.78+j.spd*.25*lv)*dt,near(j.x,j.y+Math.sin(T*1.9+j.ph)*j.bob,38)&&hit()});
  if(!dive)return;
  window.compactArr?compactArr(diveJellies,j=>j.x>-90):diveJellies=diveJellies.filter(j=>j.x>-90);
  {const sp=85,first=Math.floor(d.sc/sp)-1;for(let n=first;n<first+W/sp+4;n++){if(Math.floor(hsh(n+.3)*5)!=3||hsh(n+1.9)>=.5)continue;const cx=n*sp-d.sc+hsh(n)*40+Math.sin(T*.9+n)*20;if(diveItems.some(it=>it.kind=="chest"&&!it.got&&Math.abs(it.x-cx)<160))continue;if(Math.abs(x-cx)<38&&d.y>H-92){hit();break}}}
  if(!dive)return;

  /* Spawn dive scouts: Viperfish, Juvenile Octopus, Spark Eel, Lantern Anglerling */
  if(!d.boss&&(d.foeT-=dt)<0){
    d.foeT=Math.max(.85,3.2-lv*.58);
    const roll=Math.random();
    if(lv>=3&&roll<.2){
      d.foes.push({x:W+60,y:midY(),v:150+lv*45,ang:1,lunge:0,baseY:0});
      seeCodex("c_mini_angler");
    }else if(lv>=2&&roll<.42){
      const by=midY();
      d.foes.push({x:W+60,y:by,baseY:by,v:155+lv*52,eel:1,ph:rnd(0,6.28),surge:0});
      seeCodex("c_mini_serpent");
    }else if(lv>=3&&roll<.66){
      d.foes.push({x:W+60,y:midY(),v:150+lv*55,oct:1});
      seeCodex("c_mini_octo");
    }else{
      d.foes.push({x:W+60,y:midY(),v:150+lv*55});
      seeCodex("c_viper");
    }
  }
  d.foes.forEach(f=>{
    if(f.eel){
      f.ph+=dt*4.2;
      const surge=Math.sin(f.ph*.65)>.72;
      f.surge=surge?1:0;
      f.x-=f.v*(surge?1.52:.86)*dt;
      f.y=f.baseY+Math.sin(f.ph)*44;
      near(f.x,f.y,36)&&hit();
    }else if(f.ang){
      const aligned=Math.abs(f.y-d.y)<52&&f.x>x&&f.x<W-20;
      f.lunge=Math.max(0,Math.min(1,f.lunge+(aligned?dt*2.4:-dt*1.5)));
      if(f.lunge>.55){f.x-=f.v*1.75*dt}
      else{f.x-=f.v*.68*dt;f.y+=(d.y-f.y)*dt*.55}
      near(f.x,f.y,35)&&hit();
    }else{
      f.x-=f.v*(f.oct?.7:1)*dt,f.y+=(f.vy||0)*dt,f.oct&&(f.y+=(d.y-f.y)*dt*.6);
      near(f.x,f.y,f.oct?44:f.rock?26:f.orb?26:f.spore?26:34)&&hit();
    }
  });
  if(!dive)return;
  window.compactArr?compactArr(d.foes,f=>f.x>-100&&f.y<H+80):d.foes=d.foes.filter(f=>f.x>-100&&f.y<H+80);
  if(d.chests<3&&d.el>=45*(d.chests+1)-4)d.chests++,diveItems.push({x:W+90,y:H-50,kind:"chest",ph:0,got:0});
  if(d.stage<3&&d.el>=45*(d.stage+1))d.stage++,d.gate={x:W+90,y:midY()},pop("Exit portal! Skip it to go deeper",W*.5,150);
  if(d.gate&&!d.boss){d.gate.x-=120*dt;if(near(d.gate.x,d.gate.y,55))return leave();d.gate.x<-90&&(d.gate=null)}

  /* Spawn the next boss in strict defeat sequence at 150s */
  if(!d.boss&&d.el>=150){
    const bid=pickNextBoss(),def=BOSS_DEFS[bid];
    const maxHp=S.hard?def.hHp:def.hp;
    d.boss={
      id:bid,name:def.name,accent:def.accent,tip:def.tip,hp:maxHp,maxHp,
      x:W+160,y:bid=="crab"?H-98:H*.5,t:0,atk:2.4,atkCount:0,
      lash:null,beam:null,beam2:null,slam:null,dash:null,dashLeft:0,
      pearlT:1.4,hurt:0,dead:0,open:0,suck:0,mirageT:0,charge:0,bite:0
    };
    d.gate=null,d.foes=[],d.rings=[],d.waves=[],d.mines=[],d.arcs=[],d.clones=[];
    d.dark=0,d.tide=0,d.pull=0;
    seeCodex(bid);
    pop(def.name+" guards the gate!",W*.5,150);
  }
  const b=d.boss;if(!b)return;
  if(b.dead){
    d.dark=Math.max(0,d.dark-dt*1.2);
    d.tide=0;
    b.dead+=dt,b.y+=110*dt;
    if(b.dead>2){const q=d.gate;q.x+=(x-q.x)*dt*2,q.y+=(d.y-q.y)*dt*2,near(q.x,q.y,55)&&leave()}
    return;
  }
  const rage=b.hp<=Math.ceil(b.maxHp*.4),bk=S.hard?(rage?1.75:1.35):rage?1.24:1,bdt=dt*bk;
  b.t+=bdt,b.hurt=Math.max(0,b.hurt-dt),b.open=Math.max(0,b.open-dt);
  d.tide=0;

  /* ===== Boss-Specific AI & Unique Mechanics ===== */
  const homeX=W-Math.min(165,W*.22);
  if(b.id==="octo"){
    d.dark=Math.max(0,d.dark-dt*1.5);
    b.x+=(homeX-b.x)*bdt*1.5,b.y+=(H*.5+Math.sin(b.t*1.1)*H*.18-b.y)*bdt*2;
    if((b.atk-=bdt)<=0)b.atk=rage?2.2:3.3,b.lash={y:d.y,t:0},b.hp<=12&&d.foes.push({x:b.x-60,y:b.y,v:260*bk,vy:(d.y-b.y)*260*bk/Math.max(100,b.x-x),ink:1});
    if(b.lash){const l=b.lash;l.t+=bdt,l.t>.9&&!l.s&&(l.s=1,tone(130,.3,"triangle",.25,60)),l.t>.98&&l.t<1.33&&Math.abs(d.y-l.y)<34&&hit(),l.t>1.65&&(b.lash=null)}
  }else if(b.id==="crab"){
    /* Unique Mechanic: Armored Carapace (deflects while closed) + Slam Expose Window (2× crit) + Dual Waves + Boulder Rain */
    d.dark=Math.max(0,d.dark-dt*1.5);
    const floorY=H-98;
    b.x+=(W*.64+Math.sin(b.t*.92)*Math.min(165,W*.21)-b.x)*bdt*2.4;
    b.y+=(floorY-b.y)*bdt*4;
    if((b.atk-=bdt)<=0){
      b.atk=rage?5.2:6.2;
      b.slam={t:0};
      tone(150,.18,"triangle",.2,85);
    }
    if(b.slam){
      b.slam.t+=bdt;
      if(b.slam.t>.62&&!b.slam.s){
        b.slam.s=1;
        b.open=3.6; /* Generous vulnerable core window after slam */
        tone(100,.42,"sawtooth",.26,42);
        d.waves.push({x:b.x-10,y:H-62,vx:-235*bk,w:44,h:84,kind:"sand",life:3.4});
        d.waves.push({x:b.x-42,y:H-62,vx:-300*bk,w:38,h:122,kind:"claw",life:3.4});
        const rockCnt=rage?3:2;
        for(let i=0;i<rockCnt;i++){
          d.foes.push({x:x+rnd(70,W*.45),y:-30-i*48,v:rnd(35,95)*bk,vy:rnd(40,95),rock:1,g:185});
        }
        pop("CORE EXPOSED! 2× DMG!",b.x,b.y-90);
      }
      if(b.slam.t>1.25)b.slam=null;
    }
  }else if(b.id==="serpent"){
    /* Unique Mechanic: Targeted Lightning Beam + Dual Tesla Corridor + Sweeping Vertical Electric Arc Gate */
    d.dark=Math.max(0,d.dark-dt*1.5);
    b.x+=(homeX+Math.sin(b.t*.85)*24-b.x)*bdt*1.9;
    b.y+=(H*.5+Math.sin(b.t*1.65)*H*.23-b.y)*bdt*2.5;
    b.charge=b.beam||b.beam2?1:Math.max(0,b.charge-dt*2.5);
    if((b.atk-=bdt)<=0){
      b.atkCount++;
      const mod=b.atkCount%3;
      if(mod===2){
        /* Dual Tesla Corridor — two horizontal lightning beams bracketing a safe gap! */
        b.atk=rage?2.5:3.5;
        const gy=Math.max(150,Math.min(H-150,d.y+rnd(-40,40)));
        b.beam2={gapY:gy,half:86,t:0};
      }else{
        /* Targeted Lightning Beam */
        b.atk=rage?2.1:3.1;
        b.beam={y:d.y,t:0};
      }
      /* Sweeping Vertical Electric Arc Gate every 3rd attack (or in rage) */
      if(mod===0||rage){
        d.arcs.push({x:W+40,vx:-195*bk,gapY:rnd(140,H-140),gapH:rage?132:154,life:6.5});
        tone(680,.22,"square",.1,420);
      }
      if(rage&&Math.random()<.7){
        d.foes.push({x:b.x-55,y:b.y,v:255*bk,vy:(d.y-b.y)*220*bk/Math.max(120,b.x-x),orb:1});
      }
    }
    if(b.beam){
      const l=b.beam;l.t+=bdt;
      if(l.t>.86&&!l.s){l.s=1,tone(520,.26,"sawtooth",.22,185)}
      if(l.t>.9&&l.t<1.36&&Math.abs(d.y-l.y)<26)hit();
      if(l.t>1.55)b.beam=null;
    }
    if(b.beam2){
      const l=b.beam2;l.t+=bdt;
      if(l.t>.95&&!l.s){l.s=1,tone(460,.32,"sawtooth",.22,150)}
      if(l.t>1.0&&l.t<1.55){
        if(Math.abs(d.y-l.gapY)>l.half-14)hit();
      }
      if(l.t>1.75)b.beam2=null;
    }
  }else if(b.id==="empress"){
    /* Unique Mechanic: Expanding Pulse Rings + Phase Mirage Clones + Gentle Tidal Current */
    d.dark=Math.max(0,d.dark-dt*1.5);
    d.tide=Math.sin(b.t*1.15)*(rage?215:140);
    b.x+=(homeX-10-b.x)*bdt*1.5;
    b.y+=(H*.46+Math.sin(b.t*.95)*H*.2-b.y)*bdt*2.0;

    /* Activate & shuffle Mirage Clones below 78% HP */
    if(b.hp<=Math.ceil(b.maxHp*.78)){
      b.mirageT-=dt;
      if(b.mirageT<=0||d.clones.length===0){
        b.mirageT=rage?4.6:6.2;
        const cnt=rage?2:1;
        d.clones=[];
        const slots=[H*.24,H*.5,H*.76].sort(()=>Math.random()-.5);
        for(let i=0;i<cnt;i++){
          d.clones.push({x:homeX-10+rnd(-48,30),y:slots[i+1]||midY(),ph:rnd(0,6.28)});
        }
        pop("MIRAGE!",b.x,b.y-88);
        tone(760,.25,"sine",.14,1120);
      }
      d.clones.forEach((c,i)=>{c.y+=Math.sin(b.t*1.4+c.ph+i*2.1)*38*dt;c.y=Math.max(100,Math.min(H-100,c.y))});
    }

    if((b.atk-=bdt)<=0){
      b.atk=rage?2.1:3.0;
      const gap=Math.sin(b.atkCount*1.9)*.58;
      b.atkCount++;
      d.rings.push({x:b.x,y:b.y,r:28,spd:175*bk,thick:18,maxR:W*1.1,gap});
      tone(660,.28,"sine",.18,320);
      if(rage||Math.random()<.6)d.foes.push({x:b.x-50,y:b.y+rnd(-70,70),v:170*bk,vy:rnd(-35,35),spore:1});
    }
  }else if(b.id==="angler"){
    /* Unique Mechanic: Abyssal Blackout Darkness + Hypnotic Lure Suction + Jaw Snap Dash (Double Feint in Rage) + Lantern Mines */
    const targetDark=rage?.9:.83;
    d.dark=Math.min(targetDark,d.dark+dt*.75);
    b.bite=Math.max(0,b.bite-dt*2.4);

    if(b.suck>0){
      b.suck-=dt;
      b.bite=.95;
      b.x+=(homeX-b.x)*dt*2.2;
      b.y+=(Math.max(110,Math.min(H-110,d.y))-b.y)*dt*1.2;
      /* Hypnotic suction pull toward the gaping lantern mouth */
      const pullForce=rage?260:185;
      d.pull=pullForce;
      const dy2=b.y-d.y;
      d.vy+=Math.sign(dy2)*pullForce*dt;
      d.pearls.forEach(p=>{const pdx=(b.x-40)-p.x,pdy=b.y-p.y,pm=Math.hypot(pdx,pdy)||1;if(pm<420)p.x+=pdx/pm*95*dt,p.y+=pdy/pm*55*dt});
      near(b.x-35,b.y,78)&&hit();
      if(b.suck<=0){d.pull=0;b.dash={y:Math.min(H-95,Math.max(95,d.y)),t:0};b.dashLeft=rage?1:0}
    }else if(b.dash){
      d.pull=0;
      const dl=b.dash;dl.t+=dt;
      if(dl.t<.72){
        b.bite=.4+.35*Math.sin(T*26);
        b.x+=(homeX-b.x)*dt*2.8,b.y+=(dl.y-b.y)*dt*4.6;
      }else if(dl.t<1.32){
        b.bite=1;
        !dl.s&&(dl.s=1,tone(125,.34,"sawtooth",.26,56));
        b.x-=610*bk*dt;
        near(b.x,b.y,70)&&hit();
        Math.random()<dt*4.8&&d.mines.push({x:b.x+56,y:b.y,t:0,life:4.6});
      }else if(dl.t<2.05){
        b.x+=(homeX-b.x)*dt*3.4;
      }else{
        if(b.dashLeft>0){
          b.dashLeft--;
          b.dash={y:Math.min(H-95,Math.max(95,d.y)),t:.15};
        }else{
          b.dash=null;
        }
      }
    }else{
      d.pull=0;
      b.x+=(homeX-b.x)*bdt*1.6,b.y+=(H*.5+Math.sin(b.t*1.25)*H*.2-b.y)*bdt*2.2;
      if((b.atk-=bdt)<=0){
        b.atkCount++;
        if(b.atkCount%2===1){
          b.atk=rage?2.5:3.5;
          b.suck=rage?2.1:2.4;
          tone(220,.45,"sine",.2,95);
          pop("LURE PULL! SWIM BACK!",b.x,b.y-88);
        }else{
          b.atk=rage?2.6:3.8;
          b.dash={y:Math.min(H-95,Math.max(95,d.y)),t:0};
          b.dashLeft=rage?1:0;
          d.mines.push({x:b.x-60,y:b.y,t:0,life:4.5});
        }
      }
    }
  }
  if(!dive)return;

  /* Update boss hazards: rock gravity, shockwaves, rings, electric arcs, mines */
  d.foes.forEach(f=>{if(f.rock){f.vy+=f.g*dt}});
  d.waves.forEach(w=>{w.x+=w.vx*dt,w.life-=dt;if(Math.abs(x-w.x)<w.w*.65&&d.y>H-w.h-38)hit()});
  window.compactArr?compactArr(d.waves,w=>w.life>0&&w.x>-80):d.waves=d.waves.filter(w=>w.life>0&&w.x>-80);
  d.rings.forEach(rg=>{
    rg.r+=rg.spd*dt;
    const dist=Math.hypot(x-rg.x,d.y-rg.y),ang=Math.atan2(d.y-rg.y,x-rg.x);
    const inGap=Math.abs(Math.atan2(Math.sin(ang-Math.PI-rg.gap),Math.cos(ang-Math.PI-rg.gap)))<.36;
    if(!inGap&&Math.abs(dist-rg.r)<rg.thick*.65+14)hit();
  });
  window.compactArr?compactArr(d.rings,rg=>rg.r<rg.maxR):d.rings=d.rings.filter(rg=>rg.r<rg.maxR);
  d.arcs.forEach(a=>{
    a.x+=a.vx*dt,a.life-=dt;
    if(Math.abs(x-a.x)<18&&Math.abs(d.y-a.gapY)>a.gapH*.5-12)hit();
  });
  window.compactArr?compactArr(d.arcs,a=>a.life>0&&a.x>-60):d.arcs=d.arcs.filter(a=>a.life>0&&a.x>-60);
  d.mines.forEach(m=>{m.t+=dt,m.x-=68*dt,m.life-=dt;if(near(m.x,m.y+Math.sin(T*3+m.x*.04)*10,34))hit()});
  window.compactArr?compactArr(d.mines,m=>m.life>0&&m.x>-60):d.mines=d.mines.filter(m=>m.life>0&&m.x>-60);
  if(!dive)return;

  /* Pearls & homing pearl shots */
  const pearlRate=b.id==="crab"?2.05:b.id==="angler"?2.6:2.9;
  (b.pearlT-=bdt)<0&&(b.pearlT=pearlRate,d.pearls.push({x:Math.min(b.x-70,W-190),y:midY()}));
  d.pearls.forEach(p=>{p.x-=170*bdt,near(p.x,p.y,44)&&(p.got=1,d.shots.push({x,y:d.y}),tone(660,.2,"sine",.2,1300))});
  window.compactArr?compactArr(d.pearls,p=>!p.got&&p.x>-30):d.pearls=d.pearls.filter(p=>!p.got&&p.x>-30);
  d.shots.forEach(s=>{
    const dx=b.x-s.x,dy=b.y-s.y,m=Math.hypot(dx,dy)||1;
    s.x+=dx/m*560*dt,s.y+=dy/m*560*dt;
    if(m<68){
      s.got=1;
      if(b.id==="crab"&&b.open<=0){
        /* Armored carapace deflects shots! */
        tone(980,.14,"square",.12,620);
        pop("ARMORED! Wait for Slam",b.x-20,b.y-64);
        b.hurt=.12;
      }else if(b.id==="crab"&&b.open>0){
        b.hp-=2,b.hurt=.4;
        tone(220,.26,"triangle",.28,90);
        pop("CRIT -2!",b.x,b.y-70);
      }else{
        b.hp--,b.hurt=.35,tone(150,.25,"triangle",.25,70);
      }
    }
  });
  window.compactArr?compactArr(d.shots,s=>!s.got):d.shots=d.shots.filter(s=>!s.got);
  b.hp<=0&&defeatBoss(d,b,x);
};

/* ===== Shared Drawing Primitives ===== */
const blob=(x,y,r,c)=>ell(x,y,r,r,c);
const shape=(c,p)=>{g.fillStyle=c,g.beginPath(),p(),g.closePath(),g.fill()};
const bolt=(x1,y1,x2,y2,segs,amp,col,lw)=>{
  g.save(),g.strokeStyle=col,g.lineWidth=lw,g.lineCap="round",g.lineJoin="round",g.beginPath(),g.moveTo(x1,y1);
  for(let i=1;i<segs;i++){
    const f=i/segs;
    g.lineTo(x1+(x2-x1)*f+(Math.random()-.5)*amp,y1+(y2-y1)*f+(Math.random()-.5)*amp);
  }
  g.lineTo(x2,y2),g.stroke(),g.restore();
};
const arm=(pts,skin,edge,step)=>{
  for(const[x,y,w]of pts)blob(x,y,w+2,edge);
  for(const[x,y,w]of pts)blob(x,y,w,skin);
  pts.forEach(([x,y,w],i)=>{blob(x-w*.25,y-w*.4,w*.22,"rgba(255,160,150,.2)"),step&&i%step==1&&w>3&&(blob(x+w*.1,y+w*.65,w*.42,"#e3aaa0"),blob(x+w*.1,y+w*.65,w*.18,"#3a0d14"))});
};

/* ===== 1. Abyssal Octopus (original detailed art preserved!) ===== */
const octo=(x,y,r,hurt,rage,t,boss)=>{
  const skin=hurt?"#ffd6ca":boss?(rage?"#8c0e24":"#4d1430"):"#be4c3a";
  const dark=boss?"#1a040e":"#6e2324",edge="#100208";
  g.save(),g.translate(x,y);
  if(boss){
    const aura=g.createRadialGradient(0,-r*.3,r*.28,0,-r*.3,r*2.05);
    aura.addColorStop(0,rage?"rgba(255,36,48,.52)":"rgba(150,24,110,.44)");
    aura.addColorStop(.6,rage?"rgba(180,10,40,.16)":"rgba(80,12,72,.14)");
    aura.addColorStop(1,"rgba(0,0,0,0)");
    blob(0,-r*.3,r*2.05,aura);
  }
  for(const back of[1,0])for(let i=back;i<8;i+=2){
    let px=(i-3.5)*r*.14,py=r*.25;const pts=[];
    for(let k=1;k<=18;k++){
      const a=1.57-(i-3.5)*.3+Math.sin(t*3-k*.45+i*1.7)*k*.068+Math.max(0,k-12)*(i<4?.28:-.28);
      px+=Math.cos(a)*r*.105,py+=Math.sin(a)*r*.105,pts.push([px,py,r*.19*(1-k/20)]);
    }
    arm(pts,back?dark:skin,edge,back?0:2);
  }
  const gr=g.createRadialGradient(-r*.26,-r*.72,r*.06,0,-r*.3,r*1.04);
  gr.addColorStop(0,boss?(rage?"#ff4e64":"#c24872"):"#ffaa82");
  gr.addColorStop(.44,skin),gr.addColorStop(1,dark);
  if(boss)for(let i=-3;i<=3;i++){
    const a=-1.57+i*.36,c=Math.cos(a),sn=Math.sin(a),px=c*r*.56,py=-r*.35+sn*r*.72,n=r*(.31-Math.abs(i)*.028);
    shape(edge,()=>{g.moveTo(px+sn*r*.095,py-c*r*.095),g.lineTo(px+c*n,py+sn*n),g.lineTo(px-sn*r*.095,py+c*r*.095)});
  }
  ell(0,-r*.35,r*.65,r*.81,edge),ell(0,-r*.35,r*.62,r*.78,gr);
  for(let i=0;i<24;i++){
    const px=Math.sin(i*6.7)*r*.44,py=-r*.52+Math.cos(i*3.9)*r*.4,w=r*(.026+i%4*.014);
    ell(px,py,w*1.3,w*.8,"rgba(24,0,12,.22)",i*.7);
    if(boss&&i%5===0)ell(px,py,w*.6,w*.45,rage?"rgba(255,110,70,.35)":"rgba(255,120,210,.26)");
  }
  g.strokeStyle="rgba(255,232,226,.38)",g.lineWidth=Math.max(1.8,r*.04),g.lineCap="round";
  g.beginPath(),g.ellipse(-r*.12,-r*.46,r*.44,r*.58,-.22,2.75,4.15),g.stroke();
  for(const sd of[-1,1]){
    ell(sd*r*.31,r*.04,r*.21,r*.17,edge);
    boss&&blob(sd*r*.31,r*.04,r*.27,rage?"rgba(255,48,28,.38)":"rgba(255,190,40,.28)");
    ell(sd*r*.31,r*.05,r*.16,r*.115,boss?(rage?"#ff3824":"#ffc226"):"#f7ce62");
    ell(sd*r*.31,r*.05,r*.12,r*.03,"#080306");
    ell(sd*r*.26,r*.01,r*.028,r*.028,"#ffffff");
    path(edge,r*(boss?.105:.068),sd*r*.56,boss?-r*.26:-r*.1,sd*r*.36,-r*.14,sd*r*.1,boss?r*.02:-r*.08);
  }
  if(boss){
    ell(0,r*.33,r*.25,r*.15,edge),ell(0,r*.36,r*.14,r*.07,"#7a0f1c");
    for(let i=-3;i<=3;i++){
      const px=i*r*.06;
      shape("#f7efe0",()=>{g.moveTo(px-r*.028,r*.22),g.lineTo(px,r*.33),g.lineTo(px+r*.028,r*.22)});
      shape("#f7efe0",()=>{g.moveTo(px-r*.022,r*.45),g.lineTo(px,r*.37),g.lineTo(px+r*.022,r*.45)});
    }
  }
  g.restore();
};

const lash=(b,l,r)=>{
  const e=l.t<.9?.1+l.t*.1:l.t<1.05?.19+(l.t-.9)*5.4:l.t<1.35?1:Math.max(0,1-(l.t-1.35)/.3),x0=b.x-r*.3,y0=b.y+r*.3,fx0=frogX(),pts=[];
  for(let k=0;k<=44;k++){
    const u=k/44*e,v=1-u,a=v*v*v,c=3*v*v*u,d=3*v*u*u,q=u*u*u;
    pts.push([a*x0+c*(x0-r*1.4)+d*(fx0+180)+q*(fx0-90),a*y0+c*(y0+l.y)/2+(d+q)*l.y+Math.sin(k*.4-T*18)*10*u*(1.2-u),Math.max(3,r*.27*(1-k/48))]);
  }
  arm(pts,"#6a1a32","#12020a",3);
};

/* ===== 2. King Reef Crab Boss (High-Detail Realistic Menacing Chitin & Armor) ===== */
const drawKingCrab=(x,y,r,hurt,rage,t,open,isBoss=1)=>{
  const edge="#180504",shellMid=hurt?"#ffd8c6":rage?"#961414":"#8f2014",shellHi=hurt?"#fff2e8":rage?"#ff4e2c":"#e25b2d",shellDk="#2e0706";
  g.save(),g.translate(x,y);
  /* Heavy menacing aura */
  if(isBoss){
    const aura=g.createRadialGradient(0,-r*.08,r*.3,0,-r*.08,r*1.95);
    aura.addColorStop(0,open>0?"rgba(255,215,64,.52)":rage?"rgba(255,48,20,.46)":"rgba(205,72,28,.28)");
    aura.addColorStop(.55,open>0?"rgba(255,130,20,.16)":"rgba(110,16,10,.16)");
    aura.addColorStop(1,"rgba(0,0,0,0)");
    blob(0,-r*.08,r*1.95,aura);
  }
  /* Deep ground ambient contact shadow */
  ell(0,r*.58,r*1.45,r*.24,"rgba(4,10,14,.68)");
  ell(0,r*.58,r*1.0,r*.14,"rgba(2,4,8,.78)");

  /* 6 articulated spiked chitinous walking legs (2 back + 4 side) */
  g.lineCap="round",g.lineJoin="round";
  for(const sd of[-1,1]){
    for(let i=2;i>=0;i--){
      const ph=t*6.8+i*2.05+sd*1.1,lift=Math.max(0,Math.sin(ph))*r*.15;
      const sx0=sd*(r*.44+i*r*.06),sy0=r*.1+i*r*.06;
      const kx=sd*(r*.88+i*r*.19),ky=-r*.08+i*r*.13-lift;
      const tx=sd*(r*1.12+i*r*.24),ty=r*.28+i*r*.09-lift*.6;
      const fx2=sd*(r*1.28+i*r*.27),fy2=r*.6+i*r*.06-lift*.25;
      // Outer dark armor border
      g.strokeStyle=edge,g.lineWidth=r*(.2-.02*i),g.beginPath(),g.moveTo(sx0,sy0),g.lineTo(kx,ky),g.lineTo(tx,ty),g.lineTo(fx2,fy2),g.stroke();
      // Deep chitinous crimson segment fill
      g.strokeStyle=shellDk,g.lineWidth=r*(.14-.015*i),g.beginPath(),g.moveTo(sx0,sy0),g.lineTo(kx,ky),g.lineTo(tx,ty),g.stroke();
      g.strokeStyle=shellMid,g.lineWidth=r*(.09-.01*i),g.beginPath(),g.moveTo(sx0,sy0),g.lineTo(kx,ky),g.lineTo(tx,ty),g.stroke();
      // Top specular chitin highlight
      g.strokeStyle="rgba(255,180,130,.36)",g.lineWidth=r*.026,g.beginPath(),g.moveTo(sx0,sy0-r*.02),g.lineTo(kx,ky-r*.025),g.stroke();
      // Sharp knee spike
      shape(edge,()=>{g.moveTo(kx-sd*r*.05,ky),g.lineTo(kx+sd*r*.08,ky-r*.16),g.lineTo(kx+sd*r*.09,ky+r*.03)});
      shape("#ffe0b2",()=>{g.moveTo(kx-sd*r*.02,ky-r*.02),g.lineTo(kx+sd*r*.065,ky-r*.13),g.lineTo(kx+sd*r*.05,ky)});
      // Razor bone tip claw
      shape(edge,()=>{g.moveTo(tx-r*.04,ty),g.lineTo(fx2,fy2),g.lineTo(tx+r*.05,ty+r*.04)});
      shape("#f2d5ae",()=>{g.moveTo(tx-r*.01,ty+r*.01),g.lineTo(fx2,fy2),g.lineTo(tx+r*.03,ty+r*.03)});
    }
  }

  /* Lower jawplate / ventral armored sternum */
  ell(0,r*.22,r*.64,r*.34,edge);
  const bellyG=g.createRadialGradient(0,r*.2,r*.06,0,r*.2,r*.58);
  bellyG.addColorStop(0,open>0?"#fff8b8":"#803824");
  bellyG.addColorStop(.55,open>0?"#ff9914":"#4d1712");
  bellyG.addColorStop(1,"#1c0505");
  ell(0,r*.2,r*.58,r*.28,bellyG);

  /* Menacing dorsal carapace dome with jagged side spines */
  for(const sd of[-1,1])for(let i=0;i<4;i++){
    const a=(i*.28-.45)*sd,px=sd*r*(.76-i*.05),py=-r*(.26-i*.15),ln=r*(.34-i*.04);
    shape(edge,()=>{g.moveTo(px,py-r*.08),g.lineTo(px+sd*ln,py+Math.sin(a)*r*.14-r*.12),g.lineTo(px,py+r*.09)});
    shape(shellMid,()=>{g.moveTo(px,py-r*.04),g.lineTo(px+sd*ln*.8,py+Math.sin(a)*r*.12-r*.09),g.lineTo(px,py+r*.05)});
  }
  const shg=g.createRadialGradient(-r*.22,-r*.38,r*.08,0,-r*.04,r*1.04);
  shg.addColorStop(0,shellHi),shg.addColorStop(.42,shellMid),shg.addColorStop(.82,"#4f0e0a"),shg.addColorStop(1,shellDk);
  shape(edge,()=>{g.moveTo(-r*.92,r*.04),g.bezierCurveTo(-r*.96,-r*.58,-r*.36,-r*.72,0,-r*.68),g.bezierCurveTo(r*.36,-r*.72,r*.96,-r*.58,r*.92,r*.04),g.quadraticCurveTo(0,r*.46,-r*.92,r*.04)});
  shape(shg,()=>{g.moveTo(-r*.86,r*.02),g.bezierCurveTo(-r*.9,-r*.52,-r*.32,-r*.66,0,-r*.62),g.bezierCurveTo(r*.32,-r*.66,r*.9,-r*.52,r*.86,r*.02),g.quadraticCurveTo(0,r*.4,-r*.86,r*.02)});

  /* Carved armor plate ridges & battle scars */
  g.strokeStyle="rgba(28,4,4,.62)",g.lineWidth=Math.max(1.8,r*.038);
  g.beginPath(),g.moveTo(-r*.62,-r*.18),g.quadraticCurveTo(0,-r*.34,r*.62,-r*.18),g.stroke();
  g.beginPath(),g.moveTo(-r*.45,-r*.42),g.quadraticCurveTo(0,-r*.12,r*.45,-r*.42),g.stroke();
  g.beginPath(),g.moveTo(0,-r*.6),g.lineTo(0,-r*.05),g.stroke();
  // Diagonal pale battle scar across left shell
  g.strokeStyle="rgba(255,212,170,.42)",g.lineWidth=Math.max(1.4,r*.024);
  g.beginPath(),g.moveTo(-r*.44,-r*.44),g.lineTo(-r*.22,-r*.12),g.stroke();
  // Calcified barnacle clusters
  for(const[bx,by,br]of[[-r*.55,-r*.08,.075],[-r*.42,-r*.02,.05],[r*.52,-r*.14,.085],[r*.62,-r*.04,.052],[r*.38,-r*.36,.048]]){
    blob(bx,by,r*br*1.25,"#2a1814"),blob(bx,by,r*br,"#b8ad94"),blob(bx,by-r*br*.1,r*br*.45,"#3b2a22");
  }
  // Glowing rage magma cracks
  if(rage){
    g.strokeStyle="rgba(255,190,45,.88)",g.lineWidth=Math.max(1.6,r*.03);
    g.beginPath(),g.moveTo(-r*.25,-r*.42),g.lineTo(-r*.12,-r*.18),g.lineTo(r*.18,-r*.3),g.lineTo(r*.32,-r*.08),g.stroke();
  }
  // Wet specular rim highlight on top dome
  g.strokeStyle="rgba(255,232,205,.44)",g.lineWidth=Math.max(1.8,r*.038);
  g.beginPath(),g.ellipse(-r*.14,-r*.38,r*.46,r*.2,-.18,3.15,4.9),g.stroke();

  /* Vulnerable exposed heart core (when slammed open!) */
  if(isBoss&&open>0){
    const pulse=1+Math.sin(t*14)*.14;
    const cg=g.createRadialGradient(0,r*.14,2,0,r*.14,r*.42*pulse);
    cg.addColorStop(0,"#ffffff"),cg.addColorStop(.32,"#ffe45e"),cg.addColorStop(.68,"rgba(255,110,18,.68)"),cg.addColorStop(1,"rgba(255,40,0,0)");
    blob(0,r*.14,r*.42*pulse,cg);
    ell(0,r*.14,r*.18*pulse,r*.12*pulse,"#fff7c4");
  }

  /* Jagged bone & ancient gold crown embedded into crest */
  if(isBoss){
    shape(edge,()=>{g.moveTo(-r*.44,-r*.52),g.lineTo(-r*.48,-r*.92),g.lineTo(-r*.22,-r*.68),g.lineTo(0,-r*1.08),g.lineTo(r*.22,-r*.68),g.lineTo(r*.48,-r*.92),g.lineTo(r*.44,-r*.52)});
    const crg=g.createLinearGradient(0,-r*1.06,0,-r*.5);
    crg.addColorStop(0,"#fff1a0"),crg.addColorStop(.45,"#f5b528"),crg.addColorStop(1,"#8f5408");
    shape(crg,()=>{g.moveTo(-r*.38,-r*.54),g.lineTo(-r*.41,-r*.85),g.lineTo(-r*.19,-r*.64),g.lineTo(0,-r*.99),g.lineTo(r*.19,-r*.64),g.lineTo(r*.41,-r*.85),g.lineTo(r*.38,-r*.54)});
    // Ruby jewel centerpiece + flanking emeralds
    ell(0,-r*.68,r*.09,r*.11,"#380614"),ell(0,-r*.68,r*.068,r*.085,rage?"#ff1a2c":"#ff3b78"),ell(-r*.02,-r*.71,r*.024,r*.028,"#fff");
    for(const sd of[-1,1])blob(sd*r*.24,-r*.63,r*.045,"#3cf2b0");
  }

  /* Angry armored eyestalks & glaring slit pupils */
  for(const sd of[-1,1]){
    g.strokeStyle=edge,g.lineWidth=r*.15,g.beginPath(),g.moveTo(sd*r*.24,-r*.36),g.quadraticCurveTo(sd*r*.34,-r*.56,sd*r*.36,-r*.76),g.stroke();
    g.strokeStyle=shellMid,g.lineWidth=r*.085,g.beginPath(),g.moveTo(sd*r*.24,-r*.36),g.quadraticCurveTo(sd*r*.34,-r*.56,sd*r*.36,-r*.76),g.stroke();
    blob(sd*r*.36,-r*.76,r*.15,edge);
    isBoss&&blob(sd*r*.36,-r*.76,r*.22,rage?"rgba(255,48,20,.45)":"rgba(255,210,70,.32)");
    blob(sd*r*.36,-r*.76,r*.115,rage?"#ff4422":"#ffdf70");
    ell(sd*r*.36,-r*.76,r*.095,r*.028,"#100303");
    blob(sd*r*.33,-r*.79,r*.028,"#ffffff");
    // Menacing angry brow ridge
    path(edge,r*.065,sd*r*.5,-r*.88,sd*r*.36,-r*.84,sd*r*.24,-r*.76);
  }

  /* Twitching serrated mandibles / foaming mouth */
  ell(0,r*.03,r*.28,r*.11,"#160404");
  for(let i=-3;i<=3;i++){
    const mx=i*r*.068,mw=Math.sin(t*14+i)*r*.018;
    shape("#f0dfc0",()=>{g.moveTo(mx-r*.025,r*.0),g.lineTo(mx,r*.1+mw),g.lineTo(mx+r*.025,r*.0)});
  }

  /* Colossal armored pincers (guarding face when closed, thrown wide when exposed!) */
  const spread=open>0?1.32:.62;
  const clawY=open>0?-r*.46:r*.02+Math.sin(t*3.2)*r*.05;
  const snip=(open>0?.58:.12)+Math.sin(t*4.2)*.08;
  for(const sd of[-1,1]){
    const px=sd*r*spread;
    // Heavy spiked arm
    g.strokeStyle=edge,g.lineWidth=r*.3,g.beginPath(),g.moveTo(sd*r*.52,r*.02),g.quadraticCurveTo(sd*r*1.08,r*.12,px,clawY),g.stroke();
    g.strokeStyle=shellMid,g.lineWidth=r*.2,g.beginPath(),g.moveTo(sd*r*.52,r*.02),g.quadraticCurveTo(sd*r*1.08,r*.12,px,clawY),g.stroke();
    g.strokeStyle="rgba(255,190,145,.36)",g.lineWidth=r*.045,g.beginPath(),g.moveTo(sd*r*.58,-r*.03),g.quadraticCurveTo(sd*r*1.02,r*.04,px,clawY-r*.05),g.stroke();

    // Giant Crusher Pincer Claw
    g.save(),g.translate(px,clawY),g.scale(sd*(open>0?.95:1.05),1);
    const cg=g.createRadialGradient(-r*.08,-r*.1,r*.04,0,0,r*.56);
    cg.addColorStop(0,shellHi),cg.addColorStop(.52,shellMid),cg.addColorStop(1,shellDk);
    // Lower fixed jaw with serrated teeth
    shape(edge,()=>{g.moveTo(r*.22,-r*.14),g.bezierCurveTo(-r*.18,-r*.34,-r*.58,-r*.12,-r*.6,r*.16),g.bezierCurveTo(-r*.34,r*.36,r*.2,r*.34,r*.32,r*.06)});
    shape(cg,()=>{g.moveTo(r*.18,-r*.1),g.bezierCurveTo(-r*.16,-r*.28,-r*.52,-r*.08,-r*.54,r*.14),g.bezierCurveTo(-r*.3,r*.3,r*.16,r*.28,r*.26,r*.05)});
    // White jagged crusher teeth along bottom edge
    for(let k=0;k<4;k++){
      const tx=-r*.42+k*r*.11;
      shape("#f5ead6",()=>{g.moveTo(tx,r*.06),g.lineTo(tx+r*.03,-r*.05),g.lineTo(tx+r*.07,r*.06)});
    }
    // Hinged upper snapping dactyl jaw
    g.save(),g.translate(r*.06,-r*.08),g.rotate(-snip-(open>0?.2:0));
    shape(edge,()=>{g.moveTo(r*.08,0),g.quadraticCurveTo(-r*.26,-r*.34,-r*.66,-r*.02),g.quadraticCurveTo(-r*.3,.14,r*.04,.06)});
    shape(shellHi,()=>{g.moveTo(r*.04,-.01),g.quadraticCurveTo(-r*.24,-r*.28,-r*.59,-.02),g.quadraticCurveTo(-r*.28,.08,r*.02,.04)});
    // Upper fangs
    for(let k=0;k<3;k++){
      const tx=-r*.46+k*r*.13;
      shape("#fff8e6",()=>{g.moveTo(tx,-r*.02),g.lineTo(tx+r*.03,r*.09),g.lineTo(tx+r*.07,-r*.01)});
    }
    g.restore();
    // Pincer specular highlight
    ell(-r*.14,-r*.12,r*.18,r*.08,"rgba(255,235,210,.36)",-.3);
    g.restore();
  }

  /* Shimmering armored barrier dome when claws are closed */
  if(isBoss&&open<=0){
    g.strokeStyle="rgba(160,225,255,.55)",g.lineWidth=Math.max(2.5,r*.055);
    g.beginPath(),g.arc(-r*.15,-r*.02,r*1.08,Math.PI*.68,Math.PI*1.32),g.stroke();
    g.strokeStyle="rgba(255,230,130,.32)",g.lineWidth=Math.max(1.5,r*.03);
    g.beginPath(),g.arc(-r*.15,-r*.02,r*1.16,Math.PI*.74,Math.PI*1.26),g.stroke();
  }
  g.restore();
};

/* ===== 3. Electric Serpent Boss (Scary Armored Sea Wyrm + Live Arcs) ===== */
const drawSerpent=(x,y,r,hurt,rage,t,charging=0)=>{
  const edge="#04101c",bodyHi=hurt?"#ffffff":rage?"#ff6c48":"#2ce6ff",bodyMid=hurt?"#d8f8ff":rage?"#9e1a2a":"#0b5d7a",bodyDk="#041e30";
  const spineCol=rage?"#ffe066":"#68fbff",coreCol=rage?"#fff2c2":"#e8ffff";
  g.save();

  /* Sinuous multi-segment armored eel body (back-to-front) */
  const pts=[];
  for(let k=0;k<=20;k++){
    const sx=x+k*r*.24;
    const sy=y+Math.sin(t*4.1-k*.5)*r*(.24+k*.018);
    const w=r*(.4*(1-k/25)+.08);
    pts.push([sx,sy,w]);
  }
  /* Translucent dorsal lightning-rod membrane fin connecting spines */
  g.save();
  g.fillStyle=rage?"rgba(255,105,40,.4)":"rgba(40,225,255,.32)";
  g.strokeStyle=spineCol,g.lineWidth=Math.max(1.5,r*.028);
  g.beginPath(),g.moveTo(pts[0][0],pts[0][1]-pts[0][2]*.8);
  for(let k=1;k<pts.length;k++){
    const sp=k%2===0?pts[k][2]*1.6:pts[k][2]*.95;
    g.lineTo(pts[k][0],pts[k][1]-sp);
  }
  for(let k=pts.length-1;k>=0;k--)g.lineTo(pts[k][0],pts[k][1]-pts[k][2]*.45);
  g.closePath(),g.fill(),g.stroke(),g.restore();

  /* Heavy overlapping body segments with ventral plates & bioluminescent flank nodes */
  for(let k=pts.length-1;k>=1;k--){
    const[sx,sy,w]=pts[k];
    blob(sx,sy,w+Math.max(2.5,r*.05),edge);
    const sg=g.createRadialGradient(sx-w*.2,sy-w*.35,w*.08,sx,sy,w);
    sg.addColorStop(0,k%2===0?bodyHi:bodyMid);
    sg.addColorStop(.55,bodyMid);
    sg.addColorStop(1,bodyDk);
    blob(sx,sy,w,sg);
    // Glowing belly ridge
    ell(sx,sy+w*.65,w*.55,w*.22,rage?"rgba(255,210,80,.45)":"rgba(110,250,255,.34)");
    // Overlapping chevron scale rim
    g.strokeStyle="rgba(4,16,28,.55)",g.lineWidth=Math.max(1.2,r*.024);
    g.beginPath(),g.arc(sx,sy,w*.78,Math.PI*.65,Math.PI*1.35),g.stroke();
    // Lateral glowing plasma node
    if(k%2===1){
      blob(sx,sy+w*.05,w*.28,rage?"rgba(255,140,40,.42)":"rgba(80,250,255,.45)");
      blob(sx,sy+w*.05,w*.14,coreCol);
    }
    // Sharp jagged bone dorsal spine every 2nd segment
    if(k%2===0&&k<18){
      shape(edge,()=>{g.moveTo(sx-w*.25,sy-w*.7),g.lineTo(sx+w*.22,sy-w*1.75),g.lineTo(sx+w*.3,sy-w*.6)});
      shape(spineCol,()=>{g.moveTo(sx-w*.12,sy-w*.72),g.lineTo(sx+w*.18,sy-w*1.58),g.lineTo(sx+w*.16,sy-w*.65)});
    }
  }

  /* Live crackling electricity jumping along its spine! */
  for(let k=1;k<15;k+=3){
    const[x1,y1,w1]=pts[k],[x2,y2,w2]=pts[k+2];
    if(Math.sin(t*24+k*3.7)>-.25||charging>0){
      bolt(x1,y1-w1*1.1,x2,y2-w2*1.1,4,r*.28,spineCol,Math.max(2,r*.045));
      bolt(x1,y1-w1*1.1,x2,y2-w2*1.1,4,r*.18,coreCol,Math.max(1,r*.02));
    }
  }

  /* Head group */
  g.translate(x,y);
  const aura=g.createRadialGradient(-r*.1,0,r*.2,0,0,r*(charging>0?2.15:1.75));
  aura.addColorStop(0,charging>0?"rgba(220,255,255,.72)":rage?"rgba(255,95,40,.52)":"rgba(60,240,255,.46)");
  aura.addColorStop(.55,rage?"rgba(255,40,60,.18)":"rgba(15,120,210,.18)");
  aura.addColorStop(1,"rgba(0,0,0,0)");
  blob(0,0,r*(charging>0?2.15:1.75),aura);

  /* Swept-back glowing gill frills & horned dragon crest */
  for(const sd of[-1,1]){
    const fy=sd>0?1:-1;
    shape(edge,()=>{g.moveTo(r*.06,fy*r*.26),g.lineTo(r*.82,fy*r*.95),g.lineTo(r*.46,fy*r*.38),g.lineTo(r*.94,fy*r*.62),g.lineTo(r*.38,fy*r*.16)});
    shape(spineCol,()=>{g.moveTo(r*.12,fy*r*.24),g.lineTo(r*.72,fy*r*.84),g.lineTo(r*.44,fy*r*.36),g.lineTo(r*.82,fy*r*.56),g.lineTo(r*.36,fy*r*.16)});
  }

  /* Glowing internal throat energy sac */
  const jawOpen=.24+charging*.28+Math.sin(t*7)*.05;
  const tg=g.createRadialGradient(-r*.42,r*.16,2,-r*.34,r*.16,r*.48);
  tg.addColorStop(0,"#ffffff"),tg.addColorStop(.38,spineCol),tg.addColorStop(1,"#091426");

  /* Lower armored snapping jaw */
  g.save(),g.translate(r*.02,r*.16),g.rotate(-jawOpen);
  shape(edge,()=>{g.moveTo(-r*.84,r*.12),g.quadraticCurveTo(-r*.34,r*.46,r*.36,r*.24),g.lineTo(r*.24,-r*.06),g.lineTo(-r*.74,-r*.02)});
  shape(bodyMid,()=>{g.moveTo(-r*.76,r*.11),g.quadraticCurveTo(-r*.32,r*.38,r*.28,r*.19),g.lineTo(r*.18,-r*.04),g.lineTo(-r*.68,r*.0)});
  /* Needle-sharp lower curved glass fangs */
  for(let i=0;i<5;i++){
    const fx2=-r*.7+i*r*.13;
    shape("#f6ffff",()=>{g.moveTo(fx2,r*.0),g.lineTo(fx2+r*.035,-r*.22+i*r*.012),g.lineTo(fx2+r*.075,r*.0)});
  }
  g.restore();

  /* Upper sculpted moray/wyrm skull */
  shape(edge,()=>{g.moveTo(-r*.92,r*.06),g.bezierCurveTo(-r*.68,-r*.58,r*.12,-r*.62,r*.52,-r*.26),g.quadraticCurveTo(r*.68,r*.08,r*.32,r*.28),g.lineTo(-r*.22,r*.12),g.lineTo(-r*.88,r*.12)});
  const hg=g.createLinearGradient(-r*.75,-r*.5,r*.4,r*.35);
  hg.addColorStop(0,bodyHi),hg.addColorStop(.45,bodyMid),hg.addColorStop(1,bodyDk);
  shape(hg,()=>{g.moveTo(-r*.85,r*.04),g.bezierCurveTo(-r*.62,-r*.5,r*.1,-r*.54,r*.46,-r*.22),g.quadraticCurveTo(r*.6,r*.06,r*.28,r*.22),g.lineTo(-r*.22,r*.08),g.lineTo(-r*.82,r*.08)});

  /* Exposed electric throat glow */
  shape(tg,()=>{g.moveTo(-r*.78,r*.06),g.lineTo(-r*.14,r*.08),g.lineTo(-r*.62,r*.28+jawOpen*r*.2)});

  /* Curved upper fangs */
  for(let i=0;i<5;i++){
    const fx2=-r*.76+i*r*.135;
    shape("#ffffff",()=>{g.moveTo(fx2,r*.06),g.lineTo(fx2+r*.035,r*.29-i*r*.015),g.lineTo(fx2+r*.08,r*.06)});
  }

  /* Snout nostril horns & crackling brow armor */
  shape(edge,()=>{g.moveTo(-r*.68,-r*.14),g.lineTo(-r*.82,-r*.38),g.lineTo(-r*.54,-r*.22)});
  shape(spineCol,()=>{g.moveTo(-r*.66,-r*.16),g.lineTo(-r*.77,-r*.33),g.lineTo(-r*.57,-r*.2)});
  g.strokeStyle="rgba(220,255,255,.45)",g.lineWidth=Math.max(1.5,r*.03);
  g.beginPath(),g.moveTo(-r*.56,-r*.26),g.quadraticCurveTo(-r*.12,-r*.46,r*.32,-r*.22),g.stroke();

  /* Fierce sunken glowing predator eye */
  ell(-r*.26,-r*.14,r*.2,r*.14,edge);
  blob(-r*.26,-r*.14,r*.24,rage?"rgba(255,60,20,.45)":"rgba(90,250,255,.52)");
  ell(-r*.26,-r*.14,r*.14,r*.1,rage?"#ffea5a":"#d8ffff");
  ell(-r*.28,-r*.14,r*.04,r*.095,"#04080e");
  blob(-r*.31,-r*.18,r*.03,"#ffffff");
  path(edge,r*.085,-r*.48,-r*.28,-r*.26,-r*.23,-r*.06,-r*.14);

  /* Live plasma spark halo when charging */
  if(charging>0){
    bolt(-r*.78,r*.06,-r*1.12,r*.06,5,r*.32,spineCol,Math.max(2.5,r*.06));
    bolt(-r*.78,r*.06,-r*1.12,r*.06,5,r*.2,coreCol,Math.max(1.2,r*.025));
  }
  g.restore();
};

/* ===== 4. Phantom Jelly Empress Boss (Eldritch Translucent Glass Medusa) ===== */
const drawEmpress=(x,y,r,hurt,rage,t,isClone=0)=>{
  g.save(),g.translate(x,y);
  if(isClone)g.globalAlpha=.56+Math.sin(t*12)*.14;
  const pulse=Math.sin(t*3.1);
  const aura=g.createRadialGradient(0,-r*.05,r*.2,0,-r*.05,r*2.1);
  if(isClone){
    aura.addColorStop(0,"rgba(90,220,255,.32)"),aura.addColorStop(1,"rgba(0,0,0,0)");
  }else{
    aura.addColorStop(0,rage?"rgba(255,70,190,.6)":"rgba(195,105,255,.52)");
    aura.addColorStop(.52,"rgba(75,220,255,.2)");
    aura.addColorStop(1,"rgba(0,0,0,0)");
  }
  blob(0,-r*.05,r*2.1,aura);

  /* Long venomous back stinging filaments */
  for(let i=-5;i<=5;i++){
    const sway=Math.sin(t*2.8+i*.78)*r*.28;
    const x0=i*r*.12,y0=r*.06;
    g.strokeStyle=isClone?"rgba(120,235,255,.42)":i%2?"rgba(105,245,255,.58)":"rgba(235,125,255,.6)";
    g.lineWidth=Math.max(1.2,r*.024);
    g.beginPath(),g.moveTo(x0,y0),g.bezierCurveTo(x0+sway,r*.52,x0-sway*.9,r*1.02,x0+sway*.6,r*1.58),g.stroke();
    // Glowing nematocyst sting barbs along filaments
    if(!isClone){
      const bx=x0+sway*.38,by=r*.95+Math.sin(t*4+i)*r*.12;
      blob(bx,by,r*.038,i%2?"#98ffff":"#ffa6f0");
    }
  }

  /* 4 thick ruffled translucent ribbon oral arms */
  for(const i of[-1.6,-.55,.55,1.6]){
    const w1=Math.sin(t*3.3+i)*r*.26,w2=Math.sin(t*3.3+i-1.4)*r*.3;
    const x0=i*r*.24;
    const armCol=isClone?"rgba(110,210,255,.35)":rage?"rgba(255,110,210,.52)":"rgba(210,120,255,.52)";
    shape(armCol,()=>{
      g.moveTo(x0-r*.07,r*.08);
      g.bezierCurveTo(x0+w1-r*.13,r*.48,x0+w2-r*.1,r*.92,x0+w1*.5,r*1.36);
      g.bezierCurveTo(x0+w2+r*.12,r*.92,x0+w1+r*.13,r*.48,x0+r*.07,r*.08);
    });
    g.strokeStyle="rgba(255,245,255,.45)",g.lineWidth=Math.max(1,r*.018);
    g.beginPath(),g.moveTo(x0,r*.1),g.bezierCurveTo(x0+w1,r*.48,x0+w2,r*.92,x0+w1*.5,r*1.34),g.stroke();
  }

  /* Breathing glassy dome bell */
  g.scale(1+pulse*.085,1-pulse*.085);

  /* Bell back dark shadow rim */
  ell(0,r*.12,r*.82,r*.24,isClone?"rgba(20,60,90,.4)":"rgba(68,18,118,.68)");

  /* Visible eldritch beating internal organs (4 horseshoe lobes + pulsing heart core) */
  if(!isClone){
    const beat=1+Math.sin(t*6.2)*.14;
    const heartG=g.createRadialGradient(0,-r*.28,2,0,-r*.28,r*.42*beat);
    heartG.addColorStop(0,"#ffffff"),heartG.addColorStop(.35,rage?"#ff388c":"#ff80f0"),heartG.addColorStop(.75,"rgba(90,230,255,.3)"),heartG.addColorStop(1,"rgba(0,0,0,0)");
    blob(0,-r*.28,r*.42*beat,heartG);
    for(let k=0;k<4;k++){
      const a=-Math.PI*.78+k*Math.PI*.52;
      ell(Math.cos(a)*r*.22,-r*.3+Math.sin(a)*r*.12,r*.14,r*.08,rage?"rgba(255,55,140,.75)":"rgba(255,140,255,.68)",a);
    }
  }

  /* Volumetric translucent dome body */
  const bg=g.createRadialGradient(-r*.2,-r*.46,r*.06,0,-r*.08,r*1.0);
  if(hurt){
    bg.addColorStop(0,"#ffffff"),bg.addColorStop(1,"rgba(255,215,250,.9)");
  }else if(isClone){
    bg.addColorStop(0,"rgba(220,250,255,.72)"),bg.addColorStop(.5,"rgba(80,190,245,.42)"),bg.addColorStop(1,"rgba(25,95,160,.62)");
  }else{
    bg.addColorStop(0,"rgba(255,250,255,.92)");
    bg.addColorStop(.28,rage?"rgba(255,110,200,.84)":"rgba(218,132,255,.82)");
    bg.addColorStop(.68,rage?"rgba(120,20,165,.76)":"rgba(68,140,235,.58)");
    bg.addColorStop(1,"rgba(105,32,178,.88)");
  }
  const traceBell=()=>{
    g.moveTo(-r*.86,r*.14);
    g.bezierCurveTo(-r*.94,-r*.98,r*.94,-r*.98,r*.86,r*.14);
    for(let i=4;i>=-4;i--)g.quadraticCurveTo(i*r*.19+r*.095,r*(.34+(i%2?.04:-.02)),i*r*.19,r*.14);
  };
  g.strokeStyle=isClone?"rgba(120,235,255,.65)":"#240844",g.lineWidth=Math.max(2.5,r*.055);
  g.beginPath(),traceBell(),g.closePath(),g.fillStyle=bg,g.fill(),g.stroke();

  /* Internal radial vein ribs radiating to the rim */
  g.strokeStyle=isClone?"rgba(180,248,255,.35)":"rgba(255,215,255,.46)",g.lineWidth=Math.max(1.2,r*.022);
  for(let i=-3;i<=3;i++){
    g.beginPath(),g.moveTo(0,-r*.72),g.quadraticCurveTo(i*r*.26,-r*.32,i*r*.22,r*.14),g.stroke();
  }
  // Curved wet glass specular reflection
  g.strokeStyle="rgba(255,255,255,.62)",g.lineWidth=Math.max(2,r*.045),g.lineCap="round";
  g.beginPath(),g.ellipse(-r*.18,-r*.36,r*.46,r*.38,-.32,2.9,4.3),g.stroke();
  // Floating bioluminescent cells trapped inside the bell
  for(let i=0;i<10;i++){
    const sx=Math.sin(i*4.1+t*.6)*r*.48,sy=-r*.38+Math.cos(i*2.9)*r*.28;
    blob(sx,sy,r*(.022+(i%3)*.012),i%2?"rgba(140,255,255,.65)":"rgba(255,190,255,.6)");
  }

  /* Eerie gothic floating crown diadem (REAL EMPRESS ONLY — tells player which to track!) */
  if(!isClone){
    const cy=-r*.76+Math.sin(t*3.8)*r*.04;
    shape("#1e0836",()=>{g.moveTo(-r*.4,cy+r*.08),g.lineTo(-r*.46,cy-r*.3),g.lineTo(-r*.2,cy-r*.08),g.lineTo(0,cy-r*.48),g.lineTo(r*.2,cy-r*.08),g.lineTo(r*.46,cy-r*.3),g.lineTo(r*.4,cy+r*.08)});
    const crg=g.createLinearGradient(0,cy-r*.44,0,cy+r*.08);
    crg.addColorStop(0,"#fff6b5"),crg.addColorStop(.5,"#ffd042"),crg.addColorStop(1,"#9c5e08");
    shape(crg,()=>{g.moveTo(-r*.34,cy+r*.06),g.lineTo(-r*.39,cy-r*.23),g.lineTo(-r*.17,cy-r*.05),g.lineTo(0,cy-r*.39),g.lineTo(r*.17,cy-r*.05),g.lineTo(r*.39,cy-r*.23),g.lineTo(r*.34,cy+r*.06)});
    blob(0,cy-r*.14,r*.095,"#1a0830"),blob(0,cy-r*.14,r*.07,rage?"#ff1c68":"#5ef5ff"),blob(-r*.025,cy-r*.165,r*.025,"#fff");
  }

  /* Haunting twin luminous eyes under the bell */
  for(const sd of[-1,1]){
    ell(sd*r*.28,-r*.06,r*.14,r*.16,isClone?"rgba(12,48,72,.6)":"rgba(24,4,48,.88)");
    blob(sd*r*.28,-r*.06,r*.18,rage?"rgba(255,30,110,.45)":isClone?"rgba(90,235,255,.3)":"rgba(215,120,255,.4)");
    ell(sd*r*.28,-r*.06,r*.095,r*.11,isClone?"#c4faff":"#ffffff");
    ell(sd*r*.28,-r*.05,r*.048,r*.075,rage?"#ff1048":"#4b1898");
    blob(sd*r*.25,-r*.1,r*.026,"#ffffff");
  }
  g.restore();
};

/* ===== 5. Obsidian Angler Titan Boss (Nightmare Deep-Sea Apex Leviathan) ===== */
const drawAngler=(x,y,r,hurt,rage,t,bite=0)=>{
  g.save(),g.translate(x,y);
  const w=Math.sin(t*7.2)*r*.14;

  /* Ominous abyssal backlight */
  const aura=g.createRadialGradient(0,0,r*.2,0,0,r*1.85);
  aura.addColorStop(0,rage?"rgba(255,58,28,.38)":"rgba(42,24,78,.36)"),aura.addColorStop(1,"rgba(0,0,0,0)");
  blob(0,0,r*1.85,aura);

  /* Tattered skeletal caudal tail fin */
  g.strokeStyle="#08060e",g.lineWidth=Math.max(2,r*.04);
  const tailCol=rage?"#381424":"#1c162c";
  shape(tailCol,()=>{g.moveTo(r*.52,0),g.lineTo(r*1.26,-r*.58+w),g.lineTo(r*.98,-r*.18+w*.4),g.lineTo(r*1.18,r*.05+w*.6),g.lineTo(r*.94,r*.26+w*.4),g.lineTo(r*1.26,r*.56+w)});
  g.strokeStyle="rgba(95,80,130,.5)",g.lineWidth=Math.max(1.2,r*.024);
  for(const a of[-.48,-.12,.2,.46])g.beginPath(),g.moveTo(r*.56,0),g.lineTo(r*1.18,a*r+w*.8),g.stroke();

  /* Spiny torn dorsal crest fins */
  shape("#141022",()=>{g.moveTo(-r*.18,-r*.52),g.lineTo(r*.06,-r*1.04),g.lineTo(r*.24,-r*.64),g.lineTo(r*.44,-r*.98),g.lineTo(r*.58,-r*.5),g.lineTo(r*.72,-r*.72),g.lineTo(r*.68,-r*.28)});
  g.strokeStyle="#54446e",g.lineWidth=Math.max(1.2,r*.022);
  g.beginPath(),g.moveTo(-r*.05,-r*.54),g.lineTo(r*.06,-r*1.02),g.moveTo(r*.22,-r*.5),g.lineTo(r*.44,-r*.96),g.stroke();

  /* Heavy scarred obsidian torso */
  const bg=g.createRadialGradient(-r*.16,-r*.3,r*.08,0,0,r*1.04);
  bg.addColorStop(0,hurt?"#ffe8d4":rage?"#6e1e30":"#443a62");
  bg.addColorStop(.48,hurt?"#cfa090":"#1b162d");
  bg.addColorStop(1,"#05040a");
  ell(r*.04,0,r*.84,r*.66,"#040308");
  ell(r*.04,0,r*.78,r*.6,bg);

  /* Craggy bony skull armor ridges, barnacle crusts & pale battle scars */
  g.strokeStyle="rgba(12,8,20,.72)",g.lineWidth=Math.max(1.8,r*.036);
  g.beginPath(),g.moveTo(-r*.34,-r*.46),g.quadraticCurveTo(r*.12,-r*.32,r*.52,-r*.16),g.stroke();
  g.beginPath(),g.moveTo(-r*.12,-r*.22),g.quadraticCurveTo(r*.28,-r*.08,r*.58,r*.2),g.stroke();
  // Pale ragged battle scars across cheek
  g.strokeStyle="rgba(175,165,195,.36)",g.lineWidth=Math.max(1.2,r*.022);
  g.beginPath(),g.moveTo(r*.16,-r*.28),g.lineTo(r*.38,-r*.04),g.moveTo(r*.24,-r*.32),g.lineTo(r*.44,-r*.12),g.stroke();
  // Subtle bioluminescent lateral-line dots
  for(let i=0;i<6;i++)blob(r*(.02+i*.11),r*(.08+Math.sin(i*.9)*.12),r*.026,rage?"rgba(255,140,60,.65)":"rgba(255,215,105,.5)");

  /* Spiny pectoral fin rowing gently */
  g.save(),g.translate(r*.12,r*.26),g.rotate(Math.sin(t*5.4)*.24);
  shape("#0f0c1a",()=>{g.moveTo(0,0),g.lineTo(r*.38,r*.18),g.lineTo(r*.24,r*.44),g.lineTo(-r*.04,r*.26)});
  g.strokeStyle="#6a5886",g.lineWidth=Math.max(1.2,r*.022);
  g.beginPath(),g.moveTo(0,0),g.lineTo(r*.36,r*.18),g.moveTo(0,0),g.lineTo(r*.24,r*.42),g.stroke();
  g.restore();

  /* Massive gaping hinged abyssal jaw & glowing gullet! */
  const jawRot=.22+bite*.48+Math.sin(t*4.5)*.06;
  const mouthG=g.createRadialGradient(-r*.42,r*.14,2,-r*.34,r*.14,r*.54);
  mouthG.addColorStop(0,bite>.6?"#ff942e":"#4a0818");
  mouthG.addColorStop(.55,"#1a0208");
  mouthG.addColorStop(1,"#050106");
  shape(mouthG,()=>{g.moveTo(-r*.78,-r*.06),g.lineTo(-r*.08,r*.08),g.lineTo(-r*.54,r*(.46+jawRot*.45)),g.lineTo(-r*.92,r*(.26+jawRot*.45))});

  /* Stretched fleshy cheek sinews */
  g.strokeStyle="rgba(165,45,65,.48)",g.lineWidth=Math.max(1.5,r*.028);
  g.beginPath(),g.moveTo(-r*.26,r*.04),g.lineTo(-r*.34,r*(.34+jawRot*.3)),g.stroke();

  /* Upper curved translucent glass-needle fangs */
  for(let i=0;i<6;i++){
    const fx2=-r*.76+i*r*.115,fl=r*(.28-(i===5?.08:0)+(i%2?.05:0));
    shape("#f6f2df",()=>{g.moveTo(fx2,-r*.02),g.quadraticCurveTo(fx2-r*.03,fl*.6,fx2+r*.02,fl),g.lineTo(fx2+r*.065,-r*.02)});
  }

  /* Jutting craggy lower underbite jaw */
  g.save(),g.translate(-r*.06,r*.14),g.rotate(-jawRot);
  shape("#050408",()=>{g.moveTo(-r*.86,r*.08),g.quadraticCurveTo(-r*.4,r*.52,r*.16,r*.32),g.lineTo(r*.08,0),g.lineTo(-r*.82,r*.02)});
  shape(rage?"#4e1828":"#27203a",()=>{g.moveTo(-r*.8,r*.08),g.quadraticCurveTo(-r*.38,r*.44,r*.1,r*.26),g.lineTo(r*.04,.02),g.lineTo(-r*.76,.02)});
  /* Lower towering curved glass-needle fangs */
  for(let i=0;i<6;i++){
    const fx2=-r*.76+i*r*.115,fl=-r*(.34-(i>3?.1:0)+(i%2?.06:0));
    shape("#fffef2",()=>{g.moveTo(fx2,r*.06),g.quadraticCurveTo(fx2-r*.04,fl*.55,fx2+r*.03,fl),g.lineTo(fx2+r*.068,r*.06)});
  }
  g.restore();

  /* Heavy gnarled lantern stalk (illicium) & hypnotic glowing flame esca! */
  const lx=-r*.82+Math.sin(t*3.2)*r*.09,ly=-r*.52+Math.sin(t*4.5)*r*.14;
  g.strokeStyle="#07060b",g.lineWidth=Math.max(4,r*.1),g.lineCap="round";
  g.beginPath(),g.moveTo(-r*.08,-r*.56),g.bezierCurveTo(-r*.32,-r*1.12,-r*.88,-r*1.08,lx,ly),g.stroke();
  g.strokeStyle="#6a5a42",g.lineWidth=Math.max(2,r*.045);
  g.beginPath(),g.moveTo(-r*.08,-r*.56),g.bezierCurveTo(-r*.32,-r*1.12,-r*.88,-r*1.08,lx,ly),g.stroke();
  // Lantern bulb outer bloom
  const lPulse=1+Math.sin(t*8)*.12;
  const lg=g.createRadialGradient(lx,ly,2,lx,ly,r*.78*lPulse);
  lg.addColorStop(0,"rgba(255,252,200,.98)");
  lg.addColorStop(.32,rage?"rgba(255,95,28,.7)":"rgba(255,204,58,.62)");
  lg.addColorStop(.68,"rgba(255,140,20,.18)");
  lg.addColorStop(1,"rgba(255,120,0,0)");
  blob(lx,ly,r*.78*lPulse,lg);
  // Translucent glass bulb + swirling bright filament
  ell(lx,ly,r*.18,r*.21,"rgba(255,235,140,.92)");
  ell(lx,ly,r*.1,r*.13,"#ffffff");
  // Moth-like drifting ember sparks
  for(let i=0;i<4;i++){
    const a=t*2.6+i*1.57,dr=r*(.26+Math.sin(t*4+i)*.06);
    blob(lx+Math.cos(a)*dr,ly+Math.sin(a)*dr,r*.026,"#fff4b8");
  }

  /* Deeply recessed bony brow & piercing cold dead predator eye */
  ell(-r*.28,-r*.24,r*.19,r*.15,"#040308");
  blob(-r*.28,-r*.24,r*.24,rage?"rgba(255,48,20,.48)":"rgba(255,212,82,.42)");
  ell(-r*.29,-r*.24,r*.125,r*.1,rage?"#ff3824":"#ffde62");
  ell(-r*.31,-r*.24,r*.045,r*.09,"#060408");
  blob(-r*.33,-r*.275,r*.03,"#ffffff");
  // Heavy scowling brow ridge bone
  path("#07050c",r*.09,-r*.5,-r*.34,-r*.28,-r*.32,-r*.06,-r*.22);
  g.restore();
};

/* ===== Companion Dive Scouts: Spark Eel & Lantern Anglerling ===== */
const drawMiniSerpent=(x,y,r,t,surge)=>{
  g.save();
  for(let k=9;k>=1;k--){
    const sx=x+k*r*.34,sy=y+Math.sin(t*9-k*.75)*r*(.28+k*.02);
    const w=r*(.36*(1-k/12)+.1);
    blob(sx,sy,w+2,"#04101c");
    blob(sx,sy,w,surge&&k%2?"#98ffff":k%2?"#199ebd":"#0c4f6e");
    if(k%2===0)blob(sx,sy-w*.78,w*.26,surge?"#fff59e":"#5ef5ff");
  }
  if(surge){
    bolt(x-r*.5,y,x+r*2.4,y,6,r*.55,"#5ef5ff",2.5);
  }
  g.translate(x,y);
  blob(0,0,r*(surge?1.5:1.1),surge?"rgba(120,255,255,.55)":"rgba(60,220,255,.28)");
  shape("#04101c",()=>{g.moveTo(-r*.78,0),g.quadraticCurveTo(-r*.2,-r*.58,r*.5,-r*.25),g.quadraticCurveTo(r*.52,.35,-r*.78,.18)});
  shape(surge?"#7ef9ff":"#1789aa",()=>{g.moveTo(-r*.68,0),g.quadraticCurveTo(-r*.18,-r*.46,r*.42,-r*.2),g.quadraticCurveTo(r*.44,.28,-r*.68,.14)});
  // Tiny fangs + fierce cyan eye
  shape("#fff",()=>{g.moveTo(-r*.58,.08),g.lineTo(-r*.48,.22),g.lineTo(-r*.4,.08)});
  blob(-r*.16,-r*.12,r*.14,surge?"#fff8aa":"#68fbff"),blob(-r*.2,-r*.12,r*.06,"#061018");
  g.restore();
};

const drawMiniAngler=(x,y,r,t,lunge)=>{
  g.save(),g.translate(x,y);
  const w=Math.sin(t*12)*r*.18;
  shape("#141022",()=>{g.moveTo(r*.42,0),g.lineTo(r*1.05,-r*.42+w),g.lineTo(r*1.05,r*.42+w)});
  ell(0,0,r*.68,r*.56,"#040308"),ell(0,0,r*.62,r*.5,lunge>.5?"#4f1b2b":"#261f3d");
  // Dangling glowing lure (flares orange when lunging!)
  const lx=-r*.68,ly=-r*.38+Math.sin(t*6)*r*.1;
  g.strokeStyle="#6a5a42",g.lineWidth=2.5,g.beginPath(),g.moveTo(-r*.06,-r*.48),g.quadraticCurveTo(-r*.42,-r*.92,lx,ly),g.stroke();
  const lg=g.createRadialGradient(lx,ly,1,lx,ly,r*(lunge>.5?.9:.62));
  lg.addColorStop(0,"#fff8cc"),lg.addColorStop(.4,lunge>.5?"rgba(255,95,28,.75)":"rgba(255,212,68,.55)"),lg.addColorStop(1,"rgba(255,140,0,0)");
  blob(lx,ly,r*(lunge>.5?.9:.62),lg),blob(lx,ly,r*.16,"#fffbe0");
  // Snapping jaws & glowing eye
  shape("#120208",()=>{g.moveTo(-r*.64,.04),g.lineTo(-r*.1,.1),g.lineTo(-r*.54,.38)});
  for(let i=0;i<3;i++){const fx2=-r*.58+i*r*.16;shape("#fffef0",()=>{g.moveTo(fx2,.05),g.lineTo(fx2+r*.04,.22),g.lineTo(fx2+r*.08,.05)})}
  blob(-r*.22,-r*.18,r*.14,lunge>.5?"#ff4626":"#ffd452"),blob(-r*.25,-r*.18,r*.06,"#060408");
  g.restore();
};

/* ===== NPC Predator Fish & Portal ===== */
const fish=f=>{
  g.save(),g.translate(f.x,f.y);
  if(f.rock){
    // Spiny reef boulder
    ell(0,0,22,20,"#2a120a"),ell(-3,-3,17,15,"#8c4a2b"),ell(-6,-6,6,4,"rgba(255,210,160,.45)");
    for(let i=0;i<6;i++){const a=i*1.047+T*2;shape("#ffe0b0",()=>{g.moveTo(Math.cos(a)*12,Math.sin(a)*12),g.lineTo(Math.cos(a)*24,Math.sin(a)*24),g.lineTo(Math.cos(a+.35)*13,Math.sin(a+.35)*13)})}
    g.restore();return;
  }
  if(f.orb){
    const og=g.createRadialGradient(0,0,2,0,0,24);og.addColorStop(0,"#fff"),og.addColorStop(.45,"#5ef5ff"),og.addColorStop(1,"rgba(40,160,255,0)");
    ell(0,0,24,24,og),ell(0,0,10,10,"#e8ffff"),bolt(-12,0,12,0,4,10,"#98ffff",2),g.restore();return;
  }
  if(f.spore){
    ell(0,0,20,20,"rgba(215,125,255,.35)"),ell(0,-2,12,10,"#e6b0ff"),path("rgba(235,170,255,.78)",2,0,6,Math.sin(T*6+f.v)*6,18,0,28);
    g.restore();return;
  }
  const w=Math.sin(T*15+f.v)*5.8,pec=Math.sin(T*16+f.v)*.24;
  const tc=g.createLinearGradient(20,0,46,0);tc.addColorStop(0,"#1c2e30"),tc.addColorStop(1,"rgba(62,92,98,.78)");
  shape(tc,()=>{g.moveTo(21,-3),g.quadraticCurveTo(33,-9+w,46,-19+w),g.quadraticCurveTo(35,w*.4,46,19+w),g.quadraticCurveTo(33,9+w,21,5)});
  shape("#2f4442",()=>{g.moveTo(-8,-18),g.quadraticCurveTo(2,-32,12,-28),g.lineTo(18,-11)});
  shape("#a82c1c",()=>{g.moveTo(-2,16),g.quadraticCurveTo(8,31,18,22),g.lineTo(22,7)});
  const c=g.createLinearGradient(0,-22,0,23);
  [[0,"#102022"],[.28,"#3c6268"],[.5,"#b9d0d4"],[.72,"#f07c32"],[1,"#8f1812"]].forEach(p=>c.addColorStop(...p));
  shape(c,()=>{g.moveTo(-31,-3),g.bezierCurveTo(-24,-20,-5,-25,10,-19),g.quadraticCurveTo(21,-12,26,-4),g.lineTo(26,5),g.bezierCurveTo(14,20,-6,27,-22,18),g.quadraticCurveTo(-31,14,-35,8),g.lineTo(-17,4)});
  path("rgba(10,24,26,.65)",1.8,-9,-15,-1,0,-10,16);
  g.save(),g.translate(-2,7),g.rotate(pec),shape("rgba(210,74,36,.86)",()=>{g.moveTo(-3,-1),g.quadraticCurveTo(10,2,14,13),g.lineTo(0,7)}),g.restore();
  shape("#260408",()=>{g.moveTo(-31,-3),g.lineTo(-16,4),g.lineTo(-34,8)});
  for(let i=0;i<4;i++){const u=-30+i*3.4,y=-3+(u+30)*.5,d=-33+i*4,z=8-(d+34)*.22;shape("#fffbe8",()=>{g.moveTo(u,y),g.lineTo(u+1.4,y+5.4),g.lineTo(u+2.9,y+1.4)}),shape("#fffbe8",()=>{g.moveTo(d,z),g.lineTo(d+1.7,z-5.8),g.lineTo(d+3.3,z-.8)})}
  blob(-18,-8,5.6,"#f2ead4"),blob(-18,-8,3.9,"#d91e14"),blob(-18.7,-8,2,"#090000"),blob(-19.7,-9.2,1.1,"#fff");
  path("#101e1c",2.5,-25,-15,-18,-15,-11,-11);
  g.restore();
};

const portal=q=>{
  g.save(),g.translate(q.x,q.y);
  const h=g.createRadialGradient(0,0,28,0,0,108);
  h.addColorStop(0,"rgba(120,255,245,.6)"),h.addColorStop(.55,"rgba(70,190,255,.22)"),h.addColorStop(1,"rgba(50,140,255,0)");
  blob(0,0,108,h);
  g.save(),g.scale(.72,1);
  const c=g.createRadialGradient(0,0,3,0,0,62);
  c.addColorStop(0,"#f5ffff"),c.addColorStop(.16,"#78fff4"),c.addColorStop(.45,"#0a6fa8"),c.addColorStop(.8,"#061a3d"),c.addColorStop(1,"#8cfff8");
  blob(0,0,62,c);
  for(let a=0;a<6;a++){g.strokeStyle=a%2?"rgba(190,150,255,.78)":"rgba(170,255,250,.85)",g.lineWidth=2.4,g.beginPath();for(let k=0;k<26;k++){const m=57*(1-k/28),n=a*1.047+k*.17-T*3.1;g[k?"lineTo":"moveTo"](Math.cos(n)*m,Math.sin(n)*m)}g.stroke()}
  g.restore();
  for(let i=0;i<20;i++){const n=i*.314,px=Math.cos(n)*47,py=Math.sin(n)*64,m=10+i*7%5;ell(px,py,m,m*.85,"#0d1e24",n),ell(px-2,py-2,m*.7,m*.55,i%3?"#425e66":"#336a5a",n),ell(px-3,py-4,m*.25,m*.16,"#98bcb8");i%4||blob(px,py,2.8,"#92fff0")}
  for(let i=0;i<14;i++){const pr=(T*.62+i/14)%1,m=(1-pr)*98,n=i*2.4+pr*3;blob(Math.cos(n)*m*.72,Math.sin(n)*m,2.5*(1-pr)+.6,"#dcffff")}
  g.restore();
};

/* ===== Main Draw Override ===== */
drawDive=()=>{
  draw0();
  const d=dive;if(!d||d.intro<1.5||d.exit||d.enterP<1)return;
  g.save(),g.setTransform(DPR,0,0,DPR,0,0);
  d.gate&&portal(d.gate);

  /* Draw enemies & scouts */
  d.foes.forEach(f=>{
    if(f.ink)ell(f.x,f.y,17,14,"rgba(20,8,35,.92)");
    else if(f.oct)octo(f.x,f.y,34,0,0,T+f.v,0);
    else if(f.eel)drawMiniSerpent(f.x,f.y,20,T+f.ph,f.surge);
    else if(f.ang)drawMiniAngler(f.x,f.y,25,T+f.v,f.lunge);
    else fish(f);
  });

  /* Draw boss waves (King Crab) */
  d.waves&&d.waves.forEach(w=>{
    const wg=g.createLinearGradient(w.x,H-38,w.x,H-w.h-38);
    wg.addColorStop(0,w.kind==="claw"?"rgba(255,100,40,.95)":"rgba(255,180,70,.92)");
    wg.addColorStop(.55,"rgba(255,220,130,.72)"),wg.addColorStop(1,"rgba(255,255,255,0)");
    g.fillStyle=wg,g.beginPath(),g.ellipse(w.x,H-42,w.w*.62,w.h,0,Math.PI,0),g.fill();
  });

  /* Draw Electric Serpent vertical arc gates */
  d.arcs&&d.arcs.forEach(a=>{
    const topEnd=Math.max(0,a.gapY-a.gapH*.5),botStart=Math.min(H,a.gapY+a.gapH*.5);
    g.fillStyle="rgba(80,245,255,.22)";
    g.fillRect(a.x-10,0,20,topEnd),g.fillRect(a.x-10,botStart,20,H-botStart);
    bolt(a.x,0,a.x,topEnd,10,16,"#5ef5ff",6);
    bolt(a.x,0,a.x,topEnd,10,9,"#ffffff",2.5);
    bolt(a.x,botStart,a.x,H,10,16,"#5ef5ff",6);
    bolt(a.x,botStart,a.x,H,10,9,"#ffffff",2.5);
    /* Glowing safe gap markers */
    blob(a.x,topEnd,7,"#fff7c4"),blob(a.x,botStart,7,"#fff7c4");
  });

  /* Draw Empress expanding shock rings (with clear safe gap!) */
  d.rings&&d.rings.forEach(rg=>{
    g.save(),g.strokeStyle="rgba(218,130,255,.88)",g.lineWidth=rg.thick,g.lineCap="round";
    g.beginPath(),g.arc(rg.x,rg.y,rg.r,Math.PI+rg.gap+.38,Math.PI+rg.gap+Math.PI*2-.38),g.stroke();
    g.strokeStyle="#fff4ff",g.lineWidth=3,g.beginPath(),g.arc(rg.x,rg.y,rg.r,Math.PI+rg.gap+.38,Math.PI+rg.gap+Math.PI*2-.38),g.stroke();
    g.restore();
  });

  /* Draw Empress tidal drift indicators */
  if(d.tide){
    g.fillStyle="rgba(205,155,255,.32)";
    const dir=Math.sign(d.tide);
    for(let i=0;i<14;i++){
      const tx=(i*137+T*60)%W,ty=((i*89+T*d.tide*1.4)%H+H)%H;
      ell(tx,ty,3,8,"rgba(215,165,255,.35)");
      if(dir)blob(tx,ty+dir*6,2,"rgba(255,245,255,.4)");
    }
  }

  /* Draw Angler abyssal lantern mines */
  d.mines&&d.mines.forEach(m=>{
    const my=m.y+Math.sin(T*3+m.x*.04)*10;
    const mg=g.createRadialGradient(m.x,my,2,m.x,my,36);
    mg.addColorStop(0,"rgba(255,220,90,.85)"),mg.addColorStop(.55,"rgba(255,95,28,.28)"),mg.addColorStop(1,"rgba(255,80,30,0)");
    blob(m.x,my,36,mg),ell(m.x,my,13,13,"#241628"),ell(m.x,my,6.5,6.5,"#ffd452");
  });

  const b=d.boss;
  /* Draw Empress Mirage Clones behind the real one */
  if(b&&b.id==="empress"&&!b.dead&&d.clones){
    const r=Math.max(58,Math.min(106,H*.135));
    d.clones.forEach(c=>drawEmpress(c.x,c.y,r*.9,0,0,T+c.ph,1));
  }

  if(b&&b.dead<2){
    const r=Math.max(58,Math.min(106,H*.135)),rage=b.hp<=Math.ceil(b.maxHp*.4);
    /* Attack telegraphs */
    if(b.lash&&b.lash.t<.9){g.fillStyle="rgba(255,50,70,"+(.16+.12*Math.sin(T*22))+")",g.fillRect(0,b.lash.y-30,b.x,60)}
    if(b.beam){
      const l=b.beam;
      if(l.t<.86){g.strokeStyle="rgba(100,250,255,"+(.45+.35*Math.sin(T*28))+")",g.lineWidth=2.5,g.setLineDash([12,10]),g.beginPath(),g.moveTo(0,l.y),g.lineTo(b.x,l.y),g.stroke(),g.setLineDash([])}
      else if(l.t<1.36){
        g.fillStyle="rgba(70,235,255,.38)",g.fillRect(0,l.y-24,b.x,48);
        bolt(0,l.y,b.x,l.y,22,20,"#5ef5ff",9);
        bolt(0,l.y,b.x,l.y,22,10,"#e8ffff",3.5);
      }
    }
    if(b.beam2){
      const l=b.beam2,topY=l.gapY-l.half,botY=l.gapY+l.half;
      if(l.t<.95){
        g.fillStyle="rgba(80,245,255,"+(.12+.08*Math.sin(T*24))+")";
        g.fillRect(0,0,b.x,Math.max(0,topY)),g.fillRect(0,botY,b.x,Math.max(0,H-botY));
        g.strokeStyle="rgba(140,255,255,.78)",g.lineWidth=2.5,g.setLineDash([10,8]);
        g.beginPath(),g.moveTo(0,topY),g.lineTo(b.x,topY),g.moveTo(0,botY),g.lineTo(b.x,botY),g.stroke(),g.setLineDash([]);
      }else if(l.t<1.55){
        g.fillStyle="rgba(65,230,255,.36)";
        g.fillRect(0,0,b.x,Math.max(0,topY)),g.fillRect(0,botY,b.x,Math.max(0,H-botY));
        bolt(0,topY,b.x,topY,20,18,"#5ef5ff",8),bolt(0,topY,b.x,topY,20,8,"#ffffff",3);
        bolt(0,botY,b.x,botY,20,18,"#5ef5ff",8),bolt(0,botY,b.x,botY,20,8,"#ffffff",3);
      }
    }
    if(b.dash&&b.dash.t<.72){
      g.fillStyle="rgba(255,212,82,"+(.16+.1*Math.sin(T*24))+")",g.fillRect(0,b.dash.y-38,b.x,76);
      g.strokeStyle="rgba(255,244,160,.85)",g.lineWidth=2,g.setLineDash([10,8]),g.beginPath(),g.moveTo(0,b.dash.y),g.lineTo(b.x,b.dash.y),g.stroke(),g.setLineDash([]);
    }
    /* Angler hypnotic lure suction vortex lines */
    if(b.id==="angler"&&b.suck>0){
      g.save(),g.strokeStyle="rgba(255,220,110,.45)",g.lineWidth=2.5;
      for(let i=0;i<7;i++){
        const pr=(T*2.2+i/7)%1;
        const px=frogX()-40+(b.x-r*.5-frogX())*pr;
        const py=b.y+(i-3)*42*(1-pr);
        g.beginPath(),g.moveTo(px-18,py),g.lineTo(px+16,py),g.stroke();
      }
      g.restore();
    }

    g.globalAlpha=b.dead?Math.max(0,1-b.dead/2):1;
    if(b.id==="octo"){octo(b.x,b.y,r,b.hurt>0,rage,T,1),b.lash&&lash(b,b.lash,r)}
    else if(b.id==="crab"){drawKingCrab(b.x,b.y,r*.96,b.hurt>0,rage,T,b.open,1)}
    else if(b.id==="serpent"){drawSerpent(b.x,b.y,r*.92,b.hurt>0,rage,T,b.charge)}
    else if(b.id==="empress"){drawEmpress(b.x,b.y,r*.94,b.hurt>0,rage,T,0)}
    else if(b.id==="angler"){drawAngler(b.x,b.y,r*.96,b.hurt>0,rage,T,b.bite)}
    g.globalAlpha=1;
  }

  for(const p of[...d.pearls,...d.shots])ell(p.x,p.y,24,24,"rgba(255,240,150,.35)"),ell(p.x,p.y,12,12,"#fff3b0"),ell(p.x-4,p.y-4,4,4,"#fff");
  d.sh&&drawShieldBubble(frogX(),d.y,58);

  /* Obsidian Angler Abyssal Blackout Overlay (punches warm light around frog, lure, pearls, mines!) */
  if(d.dark>.02){
    g.save();
    if(!window._llDarkCvs)window._llDarkCvs=document.createElement("canvas");
    const dc=window._llDarkCvs;
    if(dc.width!==Math.ceil(W)||dc.height!==Math.ceil(H))dc.width=Math.ceil(W),dc.height=Math.ceil(H);
    const dx=dc.getContext("2d");
    dx.globalCompositeOperation="source-over";
    dx.clearRect(0,0,dc.width,dc.height);
    dx.fillStyle=`rgba(1,4,10,${d.dark.toFixed(3)})`;
    dx.fillRect(0,0,dc.width,dc.height);
    dx.globalCompositeOperation="destination-out";
    const punch=(px,py,pr)=>{
      const rg=dx.createRadialGradient(px,py,pr*.14,px,py,pr);
      rg.addColorStop(0,"rgba(0,0,0,1)"),rg.addColorStop(.58,"rgba(0,0,0,.78)"),rg.addColorStop(1,"rgba(0,0,0,0)");
      dx.fillStyle=rg,dx.beginPath(),dx.arc(px,py,pr,0,7),dx.fill();
    };
    punch(frogX(),d.y,175);
    if(b&&b.id==="angler"&&!b.dead){
      const r=Math.max(58,Math.min(106,H*.135))*.96;
      const lx=b.x-r*.82+Math.sin(T*3.2)*r*.09;
      const ly=b.y-r*.52+Math.sin(T*4.5)*r*.14;
      punch(lx,ly,195);
      punch(b.x-r*.25,b.y-r*.2,b.bite>.6?165:115);
    }
    for(const p of d.pearls)punch(p.x,p.y,85);
    for(const s of d.shots)punch(s.x,s.y,75);
    for(const m of d.mines)punch(m.x,m.y+Math.sin(T*3+m.x*.04)*10,88);
    if(d.gate)punch(d.gate.x,d.gate.y,160);
    g.drawImage(dc,0,0,W,H);
    g.restore();
  }

  /* Boss HP Bar + Unique Mechanic Status Badge */
  if(b){
    const maxH2=b.maxHp||20,hp2=Math.max(0,b.hp);
    b.dispHp=b.dispHp==null?hp2:b.dispHp+(hp2-b.dispHp)*.12;
    const bw=Math.min(280,Math.max(170,W*.38)),bh=16,bx=W-bw-18,by=82;
    const pct=hp2/maxH2,dpct=Math.max(pct,Math.min(1,b.dispHp/maxH2));
    const rage2=hp2<=Math.ceil(maxH2*.4)&&!b.dead;
    g.textAlign="right",g.font="800 12px Fredoka,system-ui,sans-serif",g.lineWidth=3.5,g.strokeStyle="rgba(8,22,36,.9)";
    let badge="";
    if(!b.dead){
      if(b.id==="crab")badge=b.open>0?"  •  ✦ EXPOSED (2×)":"  •  🛡 ARMORED";
      else if(b.id==="serpent")badge="  •  ⚡ HIGH VOLTAGE";
      else if(b.id==="empress"&&d.clones&&d.clones.length)badge="  •  ✧ MIRAGE PHASE";
      else if(b.id==="angler")badge="  •  🌑 BLACKOUT HUNT";
    }
    const ttl=b.dead?"GATE OPEN!":b.name+badge;
    g.fillStyle=b.dead?"#7ffbff":(b.id==="crab"&&b.open>0)?"#ffe45e":rage2?"#ff8a65":(b.accent||"#ffe89e");
    g.strokeText(ttl,bx+bw,by-8),g.fillText(ttl,bx+bw,by-8);
    g.fillStyle="rgba(10,16,28,.88)",g.strokeStyle=rage2?"#ff5c5c":(b.id==="crab"&&b.open>0)?"#ffe45e":(b.accent||"#ffd86b"),g.lineWidth=2.5;
    g.beginPath(),g.roundRect(bx-5,by-5,bw+10,bh+10,10),g.fill(),g.stroke();
    g.fillStyle="#1f2433",g.beginPath(),g.roundRect(bx,by,bw,bh,6),g.fill();
    if(dpct>0){g.fillStyle="#fff3b0",g.beginPath(),g.roundRect(bx,by,Math.max(4,bw*dpct),bh,6),g.fill()}
    if(pct>0){
      const bg3=g.createLinearGradient(bx,by,bx,by+bh);
      if(pct>.55){bg3.addColorStop(0,"#8dff7a"),bg3.addColorStop(1,"#1eb854")}
      else if(pct>.3){bg3.addColorStop(0,"#ffe66d"),bg3.addColorStop(1,"#f28c18")}
      else{bg3.addColorStop(0,"#ff7b7b"),bg3.addColorStop(1,"#d91c2f")}
      g.fillStyle=bg3,g.beginPath(),g.roundRect(bx,by,Math.max(4,bw*pct),bh,6),g.fill();
      g.fillStyle="rgba(255,255,255,.3)",g.beginPath(),g.roundRect(bx+2,by+2,Math.max(2,bw*pct-4),bh*.36,3),g.fill();
    }
    if(!b.dead){g.font="700 11px Fredoka,system-ui,sans-serif",g.lineWidth=3,g.strokeStyle="rgba(8,22,36,.85)",g.fillStyle="#e2f7ff",g.strokeText(b.tip||"grab pearls",bx+bw,by+bh+14),g.fillText(b.tip||"grab pearls",bx+bw,by+bh+14)}
  }
  g.restore();
};

/* ===== Two-World Codex (Overworld & Underwater World) ===== */
const cxStyle=document.createElement("style");
cxStyle.id="cx-world-styles";
cxStyle.textContent=`
#codex-ov .cx-worlds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;min-height:0;flex:1 1 auto;padding:6px 2px 4px;align-content:center}
#codex-ov .cx-wcard{position:relative;display:flex;flex-direction:column;gap:8px;padding:12px 12px 14px;border-radius:20px;border:2.5px solid rgba(140,245,215,.36);background:linear-gradient(180deg,rgba(16,66,76,.9),rgba(7,32,42,.95));color:#f2fff9;text-align:left;cursor:pointer;box-shadow:0 10px 24px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.16);transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease;font-family:Fredoka,system-ui,sans-serif}
#codex-ov .cx-wcard.ow{border-color:rgba(166,237,126,.48);background:linear-gradient(180deg,rgba(26,92,68,.92),rgba(12,48,40,.96))}
#codex-ov .cx-wcard.uw{border-color:rgba(104,218,255,.46);background:linear-gradient(180deg,rgba(12,56,92,.92),rgba(6,24,48,.96))}
#codex-ov .cx-wcard:hover{transform:translateY(-3px);border-color:#ffe592;box-shadow:0 14px 28px rgba(0,0,0,.46),0 0 0 2px rgba(255,232,140,.28)}
#codex-ov .cx-wcard:active{transform:scale(.97)}
#codex-ov .cx-wcard canvas{display:block;width:100%;height:auto;aspect-ratio:280 / 138;border-radius:13px;border:1.5px solid rgba(255,255,255,.22);box-shadow:inset 0 0 18px rgba(0,0,0,.3)}
#codex-ov .cx-whead{display:flex;align-items:center;justify-content:space-between;gap:8px}
#codex-ov .cx-wtitle{font-size:19px;font-weight:900;color:#fffef0;text-shadow:0 2px 5px rgba(0,0,0,.38)}
#codex-ov .cx-wcnt{padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:800;background:rgba(0,0,0,.32);border:1px solid rgba(255,235,160,.45);color:#ffe9a3;white-space:nowrap}
#codex-ov .cx-wdesc{margin:0;font-size:12.2px;font-weight:600;line-height:1.34;color:rgba(232,252,245,.88)}
#codex-ov .cx-wbar{height:8px;border-radius:999px;background:rgba(0,0,0,.38);overflow:hidden;border:1px solid rgba(255,255,255,.16);margin-top:auto}
#codex-ov .cx-wbar > i{display:block;height:100%;border-radius:999px;transition:width .3s ease}
#codex-ov .cx-wcard.ow .cx-wbar > i{background:linear-gradient(90deg,#6ce884,#ffe37a)}
#codex-ov .cx-wcard.uw .cx-wbar > i{background:linear-gradient(90deg,#4ee6ff,#c688ff)}
#codex-ov .cx-tabs{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin:0 0 10px}
#codex-ov .cx-tab{padding:6px 13px;border-radius:999px;border:1.8px solid rgba(130,225,205,.35);background:rgba(8,36,44,.75);color:rgba(225,250,242,.88);font:800 12.2px/1.1 Fredoka,system-ui,sans-serif;cursor:pointer;transition:transform .12s,background .15s,border-color .15s}
#codex-ov .cx-tab:hover{border-color:rgba(255,226,138,.75);color:#fff}
#codex-ov .cx-tab.on{background:linear-gradient(180deg,rgba(48,148,118,.95),rgba(20,78,70,.98));border-color:#ffe592;color:#fffef0;box-shadow:0 0 0 2px rgba(255,229,146,.22)}
#codex-ov .cx-tab.uw.on{background:linear-gradient(180deg,rgba(32,118,168,.95),rgba(16,52,92,.98))}
#codex-ov .cx-stage.overworld{border-color:rgba(166,237,126,.55)!important}
#codex-ov .hide{display:none!important}
@media (max-width:680px){#codex-ov .cx-worlds{grid-template-columns:1fr;overflow-y:auto;align-content:start}#codex-ov .cx-wcard canvas{aspect-ratio:280 / 112}}
`;
document.head.appendChild(cxStyle);

const codexHTML=`
<div class="ov hide" id="codex-ov">
 <div class="card codex-card ll-modal">
  <button type="button" id="cx-x" aria-label="Close">✕</button>
  <div class="ll-crest ll-crest-cx" aria-hidden="true">
   <svg viewBox="0 0 280 112" class="ll-crest-svg">
    <defs>
     <path id="llCxArc" d="M 18,92 Q 140,56 262,92"/>
     <linearGradient id="llCxTxt" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fffef2"/><stop offset="44%" stop-color="#ffe89c"/><stop offset="100%" stop-color="#ff9ec8"/></linearGradient>
     <linearGradient id="llCxPetA" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fff2f8"/><stop offset="52%" stop-color="#ff8ac2"/><stop offset="100%" stop-color="#cc2f78"/></linearGradient>
     <linearGradient id="llCxPetB" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#ffb8da"/><stop offset="100%" stop-color="#e34d92"/></linearGradient>
    </defs>
    <ellipse cx="140" cy="46" rx="44" ry="10" fill="#2fb87b" stroke="#0e4a35" stroke-width="2"/>
    <path d="M140 44 C114 46 96 32 102 16 C116 18 130 28 140 44Z" fill="url(#llCxPetA)" stroke="#9e1e59" stroke-width="1.5"/>
    <path d="M140 44 C166 46 184 32 178 16 C164 18 150 28 140 44Z" fill="url(#llCxPetA)" stroke="#9e1e59" stroke-width="1.5"/>
    <path d="M140 44 C126 28 128 12 140 4 C152 12 154 28 140 44Z" fill="url(#llCxPetB)" stroke="#a82160" stroke-width="1.5"/>
    <circle cx="140" cy="30" r="13.5" fill="#0d4a44" stroke="#fff6c8" stroke-width="2.2"/>
    <text x="140" y="35.5" font-size="14" text-anchor="middle">📖</text>
    <text font-family="Fredoka,system-ui,sans-serif" font-weight="900" font-size="36" letter-spacing="2" text-anchor="middle" stroke="#0c3c37" stroke-width="8" stroke-linejoin="round" fill="#0c3c37"><textPath href="#llCxArc" startOffset="50%">CODEX</textPath></text>
    <text font-family="Fredoka,system-ui,sans-serif" font-weight="900" font-size="36" letter-spacing="2" text-anchor="middle" fill="url(#llCxTxt)" stroke="#ffffff" stroke-width="1" stroke-linejoin="round"><textPath href="#llCxArc" startOffset="50%">CODEX</textPath></text>
   </svg>
  </div>
  <div class="cx-top">
   <p class="cx-sub" id="cx-sub">Choose a World • Discovered: 0 / ${CODEX_LIST.length}</p>
   <div class="cx-tabs hide" id="cx-tabs">
    <button type="button" class="cx-tab" id="cx-tab-worlds">← Worlds</button>
    <button type="button" class="cx-tab ow" id="cx-tab-ow">🌿 Overworld</button>
    <button type="button" class="cx-tab uw" id="cx-tab-uw">🌊 Underwater</button>
   </div>
  </div>
  <div class="cx-worlds" id="cx-worlds">
   <button type="button" class="cx-wcard ow" id="cx-pick-ow">
    <canvas id="cx-wcvs-ow" width="280" height="138"></canvas>
    <div class="cx-whead"><span class="cx-wtitle">🌿 Overworld</span><span class="cx-wcnt" id="cx-ow-cnt">0 / ${OVERWORLD_LIST.length}</span></div>
    <p class="cx-wdesc">Pond wildlife, all 8 biome bank animals, drifting logs &amp; the abyssal whirlpool.</p>
    <div class="cx-wbar"><i id="cx-ow-bar" style="width:0%"></i></div>
   </button>
   <button type="button" class="cx-wcard uw" id="cx-pick-uw">
    <canvas id="cx-wcvs-uw" width="280" height="138"></canvas>
    <div class="cx-whead"><span class="cx-wtitle">🌊 Underwater World</span><span class="cx-wcnt" id="cx-uw-cnt">0 / ${UNDERWATER_LIST.length}</span></div>
    <p class="cx-wdesc">5 sequential abyssal bosses with unique mechanics &amp; 8 reef cavern creatures.</p>
    <div class="cx-wbar"><i id="cx-uw-bar" style="width:0%"></i></div>
   </button>
  </div>
  <div class="cx-body hide" id="cx-body">
   <div class="cx-list" id="cx-list"></div>
   <div class="cx-detail" id="cx-detail">
    <div class="cx-stage" id="cx-stage"><canvas id="cx-cvs" width="460" height="168"></canvas></div>
    <h2 id="cx-name">???</h2>
    <div class="cx-role" id="cx-role">???</div>
    <div class="cx-stats" id="cx-stats"></div>
    <p class="cx-desc" id="cx-desc">???</p>
    <div class="cx-meta" id="cx-meta"></div>
   </div>
  </div>
  <button type="button" class="play" id="cx-back">← Back</button>
 </div>
</div>`;
document.body.insertAdjacentHTML("beforeend",codexHTML);

let cxView="worlds",cxSel="o_koi",cxRaf=0;

const drawOverworldCardArt=(ctx,w,h,t)=>{
  const sky=ctx.createLinearGradient(0,0,0,h*.56);
  sky.addColorStop(0,"#3ea5f0"),sky.addColorStop(1,"#c8f1ff");
  ctx.fillStyle=sky,ctx.fillRect(0,0,w,h*.56);
  // Warm sun & distant green hills
  const sun=ctx.createRadialGradient(w*.78,h*.22,3,w*.78,h*.22,38);
  sun.addColorStop(0,"#fffbe0"),sun.addColorStop(.5,"rgba(255,232,140,.5)"),sun.addColorStop(1,"rgba(255,232,140,0)");
  ctx.fillStyle=sun,ctx.beginPath(),ctx.arc(w*.78,h*.22,38,0,7),ctx.fill();
  ctx.fillStyle="#3f9a4b",ctx.beginPath(),ctx.moveTo(0,h*.56),ctx.quadraticCurveTo(w*.22,h*.26,w*.5,h*.56),ctx.quadraticCurveTo(w*.76,h*.3,w,h*.56),ctx.lineTo(w,h*.6),ctx.lineTo(0,h*.6),ctx.closePath(),ctx.fill();
  ctx.fillStyle="#66c762",ctx.beginPath(),ctx.moveTo(0,h*.58),ctx.quadraticCurveTo(w*.34,h*.38,w*.68,h*.58),ctx.quadraticCurveTo(w*.86,h*.44,w,h*.58),ctx.lineTo(w,h*.62),ctx.lineTo(0,h*.62),ctx.closePath(),ctx.fill();
  // Pond water
  const wat=ctx.createLinearGradient(0,h*.55,0,h);
  wat.addColorStop(0,"#36b8c9"),wat.addColorStop(1,"#136885");
  ctx.fillStyle=wat,ctx.fillRect(0,h*.55,w,h*.45);
  // Ripples
  ctx.strokeStyle="rgba(215,252,255,.32)",ctx.lineWidth=1.4;
  for(let i=0;i<5;i++){
    const rx=((i*67+t*14)%(w+40))-20,ry=h*(.64+(i%3)*.1);
    ctx.beginPath(),ctx.ellipse(rx,ry,18+Math.sin(t*2+i)*4,4,0,0,7),ctx.stroke();
  }
  // Floating lily pad + lotus blossom
  const lx=w*.34,ly=h*.76+Math.sin(t*2.1)*1.5;
  ctx.fillStyle="#1f6e3f",ctx.beginPath(),ctx.ellipse(lx,ly+3,30,10,0,0,7),ctx.fill();
  ctx.fillStyle="#38a65c",ctx.beginPath(),ctx.ellipse(lx,ly,28,9,0,.22,Math.PI*2-.22),ctx.lineTo(lx,ly),ctx.closePath(),ctx.fill();
  for(let a=-1;a<=1;a++){
    ctx.save(),ctx.translate(lx-6,ly-5),ctx.rotate(a*.55);
    ctx.fillStyle=a?"#ff8ac2":"#ffc4df",ctx.beginPath(),ctx.ellipse(0,-6,4.5,8,0,0,7),ctx.fill(),ctx.restore();
  }
  // Live Sakura Fox or Panda peeking from hill if drawLandAnimal exists
  if(typeof drawLandAnimal==="function"){
    ctx.save(),ctx.translate(w*.22,h*.57),ctx.scale(1.18,1.18),drawLandAnimal(ctx,4,0,0,t,1.2),ctx.restore();
  }
  // Tiny leaping koi & dragonfly
  const dx=w*.62+Math.sin(t*2.2)*26,dy=h*.34+Math.cos(t*4.1)*7;
  ctx.strokeStyle="rgba(220,255,255,.85)",ctx.lineWidth=2;
  ctx.beginPath(),ctx.ellipse(dx-4,dy-4,7,2.6,-.4+Math.sin(t*28)*.25,0,7),ctx.ellipse(dx+4,dy-4,7,2.6,.4-Math.sin(t*28)*.25,0,7),ctx.stroke();
  ctx.fillStyle="#22d3ee",ctx.beginPath(),ctx.ellipse(dx,dy,7,2.4,0,0,7),ctx.fill();
  const kx=w*.74,ky=h*.76+Math.sin(t*2.6)*4;
  ctx.fillStyle="#ff7b2e",ctx.beginPath(),ctx.ellipse(kx,ky,16,6.5,Math.sin(t*2.6)*.08,0,7),ctx.fill();
  ctx.fillStyle="#fff",ctx.beginPath(),ctx.ellipse(kx+3,ky,5,4.5,0,0,7),ctx.fill();
  ctx.fillStyle="#ff7b2e",ctx.beginPath(),ctx.moveTo(kx-14,ky),ctx.lineTo(kx-24,ky-7+Math.sin(t*8)*2),ctx.lineTo(kx-24,ky+7+Math.sin(t*8)*2),ctx.closePath(),ctx.fill();
};

const drawUnderwaterCardArt=(ctx,w,h,t)=>{
  const bg=ctx.createLinearGradient(0,0,0,h);
  bg.addColorStop(0,"#0d4e7a"),bg.addColorStop(.55,"#062846"),bg.addColorStop(1,"#020c18");
  ctx.fillStyle=bg,ctx.fillRect(0,0,w,h);
  // God rays
  for(let i=0;i<3;i++){
    const rx=w*(.22+i*.28)+Math.sin(t*.7+i)*12;
    const rg=ctx.createLinearGradient(rx,0,rx+30,h);
    rg.addColorStop(0,"rgba(110,235,255,.22)"),rg.addColorStop(1,"rgba(110,235,255,0)");
    ctx.fillStyle=rg,ctx.beginPath(),ctx.moveTo(rx-14,0),ctx.lineTo(rx+14,0),ctx.lineTo(rx+52,h),ctx.lineTo(rx+4,h),ctx.closePath(),ctx.fill();
  }
  // Bubbles
  ctx.strokeStyle="rgba(165,240,255,.45)",ctx.lineWidth=1.2;
  for(let i=0;i<9;i++){
    const bx=(i*37+Math.sin(t*1.8+i)*8)%w,by=h-((t*20+i*23)%h);
    ctx.beginPath(),ctx.arc(bx,by,2+(i%3)*1.6,0,7),ctx.stroke();
  }
  // Live Abyssal Octopus silhouette/preview + glowing jellyfish
  const oldG=g;g=ctx;
  try{
    ctx.save();
    octo(w*.62,h*.56,22,0,0,t,1);
    ctx.restore();
    // Mini glowing moon jelly
    ctx.save(),ctx.translate(w*.22,h*.48+Math.sin(t*2.4)*7);
    const p=Math.sin(t*3.5);ctx.scale(1+p*.07,1-p*.07);
    for(let i=-2;i<=2;i++)path("rgba(155,215,255,.6)",1.5,i*4,6,i*5+Math.sin(t*3+i)*4,18,i*3,30);
    ell(0,0,14,11,"rgba(150,210,255,.82)"),ell(-3,-3,4.5,3,"rgba(255,255,255,.55)");
    ctx.restore();
  }finally{g=oldG}
};

const drawOverworldBg=(ctx,ent,w,h,known,t)=>{
  if(!known){
    const bg=ctx.createRadialGradient(w*.5,h*.45,10,w*.5,h*.5,Math.max(w,h)*.65);
    bg.addColorStop(0,"#143d36"),bg.addColorStop(1,"#061816");
    ctx.fillStyle=bg,ctx.fillRect(0,0,w,h);
    return;
  }
  if(ent&&ent.cat==="biome"){
    const pal={
      1:["#eb7872","#ffd699","#5f8c4c","#325730"],
      2:["#0b1a2f","#204a5e","#1b4a36","#0e2b20"],
      3:["#9e74f0","#ffc8ee","#67c7aa","#3e8f77"],
      4:["#f59eb8","#ffe6ef","#6cb577","#437a4e"],
      5:["#589186","#c8ebe0","#2c7858","#1a4a36"],
      6:["#e07a5f","#ffd8a8","#b85a2a","#6f3018"],
      7:["#62a8d4","#e2f4ff","#8ac0de","#4d7c99"],
      8:["#133d28","#4f8c5a","#1d5734","#0d301c"]
    }[ent.scId]||["#3ea5f0","#d2f1ff","#4cb354","#2d7833"];
    const sky=ctx.createLinearGradient(0,0,0,h*.66);
    sky.addColorStop(0,pal[0]),sky.addColorStop(1,pal[1]);
    ctx.fillStyle=sky,ctx.fillRect(0,0,w,h*.68);
    ctx.fillStyle=pal[2],ctx.beginPath(),ctx.moveTo(0,h*.68),ctx.quadraticCurveTo(w*.5,h*.52,w,h*.68),ctx.lineTo(w,h),ctx.lineTo(0,h),ctx.closePath(),ctx.fill();
    ctx.fillStyle=pal[3],ctx.fillRect(0,h*.74,w,h*.26);
    if(ent.scId===2){
      ctx.fillStyle="rgba(255,250,210,.8)";
      for(let i=0;i<10;i++)ctx.beginPath(),ctx.arc((i*29+14)%w,(i*17+10)%(h*.48),1.1+(i%2)*.6,0,7),ctx.fill();
    }else if(ent.scId===4){
      ctx.fillStyle="rgba(255,205,228,.85)";
      for(let i=0;i<7;i++){
        const px=(i*41+t*14)%w,py=(i*27+t*9)%(h*.75);
        ctx.beginPath(),ctx.ellipse(px,py,3.2,1.8,t+i,0,7),ctx.fill();
      }
    }
    return;
  }
  if(ent&&ent.id==="o_firefly"){
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,"#09172b"),bg.addColorStop(1,"#133a44");
    ctx.fillStyle=bg,ctx.fillRect(0,0,w,h);
    return;
  }
  if(ent&&ent.id==="o_whirl"){
    const bg=ctx.createRadialGradient(w*.5,h*.52,6,w*.5,h*.52,Math.max(w,h)*.6);
    bg.addColorStop(0,"#021324"),bg.addColorStop(.55,"#0f5e7f"),bg.addColorStop(1,"#1996ad");
    ctx.fillStyle=bg,ctx.fillRect(0,0,w,h);
    return;
  }
  // Sunlit pond backdrop
  const bg=ctx.createLinearGradient(0,0,0,h);
  bg.addColorStop(0,"#36a8de"),bg.addColorStop(.55,"#2494ad"),bg.addColorStop(1,"#115870");
  ctx.fillStyle=bg,ctx.fillRect(0,0,w,h);
  ctx.strokeStyle="rgba(215,252,255,.26)",ctx.lineWidth=1.5;
  for(let i=0;i<3;i++)ctx.beginPath(),ctx.ellipse(w*.5+Math.sin(t+i)*18,h*(.35+i*.22),36+i*14,6,0,0,7),ctx.stroke();
};

const drawOverworldEntity=(ctx,ent,cx,cy,s,t)=>{
  const id=ent.id;
  if(ent.cat==="biome"&&typeof drawLandAnimal==="function"){
    ctx.translate(cx,cy+s*1.25),ctx.scale(s*.115,s*.115);
    drawLandAnimal(ctx,ent.scId,0,0,t,1.3);
    return;
  }
  ctx.translate(cx,cy);
  const k=s/30;
  ctx.scale(k,k);
  if(id==="o_koi"||id==="o_goldkoi"){
    const gold=id==="o_goldkoi";
    const swim=Math.sin(t*5.5);
    ctx.rotate(Math.sin(t*2.8)*.06);
    ctx.fillStyle="rgba(0,30,45,.25)",ctx.beginPath(),ctx.ellipse(2,18,32,9,0,0,7),ctx.fill();
    // Tail & side fins
    ctx.fillStyle=gold?"#fde047":"#fff4ec";
    ctx.beginPath(),ctx.moveTo(-26,0),ctx.lineTo(-44,-14+swim*5),ctx.quadraticCurveTo(-36,0,-44,14+swim*5),ctx.closePath(),ctx.fill();
    ctx.beginPath(),ctx.ellipse(4,-14,10,5,-.6+swim*.1,0,7),ctx.ellipse(4,14,10,5,.6-swim*.1,0,7),ctx.fill();
    // Body
    const bd=ctx.createLinearGradient(-28,-12,28,12);
    if(gold){bd.addColorStop(0,"#ca8a04"),bd.addColorStop(.45,"#fde047"),bd.addColorStop(.8,"#f59e0b"),bd.addColorStop(1,"#fef08a");}
    else{bd.addColorStop(0,"#fff7ed"),bd.addColorStop(.4,"#ff7828"),bd.addColorStop(.78,"#fff7ed"),bd.addColorStop(1,"#ea580c");}
    ctx.fillStyle=bd,ctx.beginPath(),ctx.ellipse(0,0,30,13,0,0,7),ctx.fill();
    if(!gold){
      ctx.fillStyle="#ea580c",ctx.beginPath(),ctx.ellipse(-6,-4,9,6,-.2,0,7),ctx.ellipse(12,3,7,4.5,.3,0,7),ctx.fill();
    }else{
      ctx.fillStyle="rgba(255,255,255,.55)",ctx.beginPath(),ctx.ellipse(6,-5,12,3.2,-.1,0,7),ctx.fill();
    }
    // Eyes & barbels
    ctx.fillStyle="#111827",ctx.beginPath(),ctx.arc(21,-5,2.5,0,7),ctx.arc(21,5,2.5,0,7),ctx.fill();
    ctx.fillStyle="#fff",ctx.beginPath(),ctx.arc(20.2,-5.8,1,0,7),ctx.arc(20.2,4.2,1,0,7),ctx.fill();
    ctx.strokeStyle=gold?"#fde68a":"#fdba74",ctx.lineWidth=1.4;
    ctx.beginPath(),ctx.moveTo(28,-4),ctx.quadraticCurveTo(36,-10,39,-6),ctx.moveTo(28,4),ctx.quadraticCurveTo(36,10,39,6),ctx.stroke();
  }else if(id==="o_snap"){
    const snap=Math.sin(t*5)*.14;
    ctx.rotate(-.25+Math.sin(t*2.6)*.1);
    ctx.fillStyle="#0f766e",ctx.beginPath(),ctx.moveTo(-26,0),ctx.lineTo(-42,-15),ctx.lineTo(-34,0),ctx.lineTo(-42,15),ctx.closePath(),ctx.fill();
    ctx.fillStyle="#0d9488",ctx.beginPath(),ctx.moveTo(-10,-15),ctx.lineTo(-2,-28),ctx.lineTo(12,-14),ctx.closePath(),ctx.fill();
    const bd=ctx.createLinearGradient(0,-16,0,16);
    bd.addColorStop(0,"#115e59"),bd.addColorStop(.55,"#14b8a6"),bd.addColorStop(1,"#ccfbf1");
    ctx.fillStyle=bd,ctx.beginPath(),ctx.ellipse(0,0,28,16,0,0,7),ctx.fill();
    // Open jaw & teeth
    ctx.save(),ctx.translate(18,2),ctx.rotate(-snap);
    ctx.fillStyle="#7f1d1d",ctx.beginPath(),ctx.moveTo(0,-7),ctx.lineTo(22,-11),ctx.lineTo(22,11),ctx.lineTo(0,7),ctx.closePath(),ctx.fill();
    ctx.fillStyle="#fff";
    for(let i=0;i<3;i++)ctx.beginPath(),ctx.moveTo(5+i*5,-7),ctx.lineTo(7.5+i*5,-1),ctx.lineTo(10+i*5,-7),ctx.fill(),ctx.beginPath(),ctx.moveTo(5+i*5,7),ctx.lineTo(7.5+i*5,1),ctx.lineTo(10+i*5,7),ctx.fill();
    ctx.restore();
    ctx.fillStyle="#fef08a",ctx.beginPath(),ctx.arc(14,-6,4,0,7),ctx.fill();
    ctx.fillStyle="#0f172a",ctx.beginPath(),ctx.ellipse(14.5,-6,1.5,3,0,0,7),ctx.fill();
  }else if(id==="o_dolphin"){
    ctx.translate(0,Math.sin(t*3)*4),ctx.rotate(-.22+Math.sin(t*3)*.12);
    ctx.fillStyle="#0284c7",ctx.beginPath(),ctx.moveTo(-6,-14),ctx.quadraticCurveTo(-18,-30,-22,-11),ctx.closePath(),ctx.fill();
    ctx.beginPath(),ctx.moveTo(-30,2),ctx.lineTo(-44,-12),ctx.lineTo(-37,2),ctx.lineTo(-44,14),ctx.closePath(),ctx.fill();
    const bd=ctx.createLinearGradient(0,-16,0,16);
    bd.addColorStop(0,"#0369a1"),bd.addColorStop(.55,"#38bdf8"),bd.addColorStop(1,"#e0f2fe");
    ctx.fillStyle=bd,ctx.beginPath(),ctx.ellipse(0,0,32,14,0,0,7),ctx.fill();
    ctx.beginPath(),ctx.ellipse(30,3,13,5,.08,0,7),ctx.fill();
    ctx.fillStyle="#0284c7",ctx.beginPath(),ctx.moveTo(2,8),ctx.quadraticCurveTo(-4,24,-14,16),ctx.lineTo(-4,6),ctx.closePath(),ctx.fill();
    ctx.fillStyle="#0f172a",ctx.beginPath(),ctx.arc(20,-3,2.4,0,7),ctx.fill();
    ctx.fillStyle="#fff",ctx.beginPath(),ctx.arc(19.2,-3.8,.9,0,7),ctx.fill();
  }else if(id==="o_turtle"){
    const fl=Math.sin(t*3.2)*.2;
    ctx.fillStyle="#4d7c0f";
    ctx.beginPath(),ctx.ellipse(12,-14,11,5.5,.7+fl,0,7),ctx.ellipse(12,14,11,5.5,-.7-fl,0,7),ctx.fill();
    ctx.beginPath(),ctx.ellipse(-18,-12,8,4,-.6,0,7),ctx.ellipse(-18,12,8,4,.6,0,7),ctx.fill();
    ctx.beginPath(),ctx.ellipse(27,0,10,7,0,0,7),ctx.fill();
    const sh=ctx.createRadialGradient(-4,-5,3,-2,0,24);
    sh.addColorStop(0,"#84cc16"),sh.addColorStop(.65,"#3f6212"),sh.addColorStop(1,"#1a2e05");
    ctx.fillStyle=sh,ctx.beginPath(),ctx.ellipse(-2,0,24,18,0,0,7),ctx.fill();
    ctx.strokeStyle="rgba(217,249,157,.45)",ctx.lineWidth=1.5;
    ctx.beginPath(),ctx.ellipse(-2,0,12,9,0,0,7),ctx.stroke();
    ctx.fillStyle="#111827",ctx.beginPath(),ctx.arc(30,-2.6,1.8,0,7),ctx.arc(30,2.6,1.8,0,7),ctx.fill();
  }else if(id==="o_duck"){
    const bob=Math.sin(t*3.5)*2;
    // Mom duck
    ctx.save(),ctx.translate(10,bob);
    ctx.fillStyle="#fef3c7",ctx.beginPath(),ctx.ellipse(0,6,20,11,0,0,7),ctx.fill();
    ctx.fillStyle="#a16207",ctx.beginPath(),ctx.ellipse(-2,3,13,6.5,-.1,0,7),ctx.fill();
    ctx.fillStyle="#047857",ctx.beginPath(),ctx.arc(14,-8,9,0,7),ctx.fill();
    ctx.fillStyle="#f59e0b",ctx.beginPath(),ctx.moveTo(21,-9),ctx.lineTo(31,-6),ctx.lineTo(21,-3),ctx.closePath(),ctx.fill();
    ctx.fillStyle="#fff",ctx.beginPath(),ctx.arc(16,-10,2,0,7),ctx.fill();
    ctx.fillStyle="#111",ctx.beginPath(),ctx.arc(16.6,-10,1.1,0,7),ctx.fill(),ctx.restore();
    // 2 ducklings
    [-16,-30].forEach((ox,i)=>{
      ctx.save(),ctx.translate(ox,8+Math.sin(t*4+i)*2);
      ctx.fillStyle="#fde047",ctx.beginPath(),ctx.ellipse(0,4,8,5,0,0,7),ctx.arc(6,-3,4.8,0,7),ctx.fill();
      ctx.fillStyle="#f97316",ctx.beginPath(),ctx.moveTo(10,-4),ctx.lineTo(14,-2.5),ctx.lineTo(10,-1),ctx.closePath(),ctx.fill();
      ctx.fillStyle="#111",ctx.beginPath(),ctx.arc(7,-4,1,0,7),ctx.fill(),ctx.restore();
    });
  }else if(id==="o_dragonfly"){
    ctx.translate(0,Math.sin(t*6)*4);
    const fl=Math.sin(t*30)*.18;
    ctx.fillStyle="rgba(215,252,255,.72)",ctx.strokeStyle="rgba(103,232,249,.8)",ctx.lineWidth=1;
    [[-10,-9,-1.1],[10,-9,1.1],[-8,9,-2],[8,9,2]].forEach(([wx,wy,ang])=>{
      ctx.save(),ctx.rotate(ang*(0.8+fl*0.3)),ctx.beginPath(),ctx.ellipse(14,0,18,5,0,0,7),ctx.fill(),ctx.stroke(),ctx.restore();
    });
    ctx.fillStyle="#0891b2",ctx.beginPath(),ctx.ellipse(-16,0,18,3,0,0,7),ctx.fill();
    ctx.fillStyle="#22d3ee",ctx.beginPath(),ctx.ellipse(6,0,11,5.5,0,0,7),ctx.fill();
    ctx.fillStyle="#fef08a",ctx.beginPath(),ctx.arc(17,-2.5,3,0,7),ctx.arc(17,2.5,3,0,7),ctx.fill();
  }else if(id==="o_butterfly"){
    const flap=.55+.45*Math.abs(Math.sin(t*7.5));
    ctx.translate(0,Math.sin(t*3.2)*5);
    [-1,1].forEach(dir=>{
      ctx.save(),ctx.scale(dir*flap,1);
      ctx.fillStyle="#f472b6",ctx.beginPath(),ctx.ellipse(16,-10,18,12,-.35,0,7),ctx.fill();
      ctx.fillStyle="#c084fc",ctx.beginPath(),ctx.ellipse(13,9,13,9,.3,0,7),ctx.fill();
      ctx.fillStyle="#fef08a",ctx.beginPath(),ctx.arc(18,-10,4.5,0,7),ctx.arc(14,9,3,0,7),ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle="#3b0764",ctx.beginPath(),ctx.ellipse(0,0,3,15,0,0,7),ctx.fill();
    ctx.strokeStyle="#3b0764",ctx.lineWidth=1.4;
    ctx.beginPath(),ctx.moveTo(-1,-13),ctx.quadraticCurveTo(-7,-22,-10,-20),ctx.moveTo(1,-13),ctx.quadraticCurveTo(7,-22,10,-20),ctx.stroke();
  }else if(id==="o_firefly"){
    const pulse=.75+.25*Math.sin(t*5);
    ctx.translate(0,Math.sin(t*2.8)*5);
    const gl=ctx.createRadialGradient(-8,4,2,-8,4,34*pulse);
    gl.addColorStop(0,"rgba(255,244,140,.95)"),gl.addColorStop(.4,"rgba(250,204,21,.45)"),gl.addColorStop(1,"rgba(250,204,21,0)");
    ctx.fillStyle=gl,ctx.beginPath(),ctx.arc(-8,4,34*pulse,0,7),ctx.fill();
    ctx.fillStyle="rgba(220,248,255,.55)",ctx.beginPath(),ctx.ellipse(2,-12,13,5,-.4+Math.sin(t*22)*.25,0,7),ctx.ellipse(-6,-11,11,4.5,.45-Math.sin(t*22)*.25,0,7),ctx.fill();
    ctx.fillStyle="#1e293b",ctx.beginPath(),ctx.ellipse(4,0,13,6,0,0,7),ctx.fill();
    ctx.fillStyle="#fef08a",ctx.beginPath(),ctx.ellipse(-9,2,8.5,6.5,0,0,7),ctx.fill();
  }else if(id==="o_strider"){
    ctx.strokeStyle="rgba(215,252,255,.5)",ctx.lineWidth=1.3;
    [[-24,-10],[24,-10],[-20,16],[20,16]].forEach(([rx,ry])=>{ctx.beginPath(),ctx.ellipse(rx,ry,7+Math.sin(t*4)*2,3,0,0,7),ctx.stroke()});
    ctx.strokeStyle="#0f172a",ctx.lineWidth=2;
    ctx.beginPath(),ctx.moveTo(-6,0),ctx.lineTo(-24,-10),ctx.moveTo(6,0),ctx.lineTo(24,-10),ctx.moveTo(-5,2),ctx.lineTo(-20,16),ctx.moveTo(5,2),ctx.lineTo(20,16),ctx.moveTo(-3,-4),ctx.lineTo(-10,-14),ctx.moveTo(3,-4),ctx.lineTo(10,-14),ctx.stroke();
    ctx.fillStyle="#1e293b",ctx.beginPath(),ctx.ellipse(0,0,14,4.2,0,0,7),ctx.fill();
    ctx.fillStyle="#38bdf8",ctx.beginPath(),ctx.arc(10,-1,1.6,0,7),ctx.fill();
  }else if(id==="o_log"){
    const L=32,h=11;
    ctx.fillStyle="rgba(0,25,35,.3)",ctx.beginPath(),ctx.ellipse(0,h+2,L+2,6,0,0,7),ctx.fill();
    const lg=ctx.createLinearGradient(0,-h,0,h);
    lg.addColorStop(0,"#b07d4e"),lg.addColorStop(.35,"#8a5a33"),lg.addColorStop(1,"#3a210f");
    ctx.fillStyle=lg,ctx.beginPath(),ctx.moveTo(-L,-h),ctx.lineTo(L,-h),ctx.ellipse(L,0,6,h,0,-1.57,1.57),ctx.lineTo(-L,h),ctx.ellipse(-L,0,6,h,0,1.57,4.71),ctx.fill();
    ctx.fillStyle="#d4a373",ctx.beginPath(),ctx.ellipse(-L,0,5.5,h-1,0,0,7),ctx.fill();
    ctx.strokeStyle="#5c3718",ctx.lineWidth=1.2,ctx.beginPath(),ctx.ellipse(-L,0,3,6,0,0,7),ctx.stroke();
    ctx.fillStyle="#65a30d",ctx.beginPath(),ctx.ellipse(-6,-h+1,9,3.5,0,0,7),ctx.ellipse(14,-h+2,6,2.5,0,0,7),ctx.fill();
  }else if(id==="o_whirl"){
    ctx.scale(1,.58);
    const rg=ctx.createRadialGradient(0,0,3,0,0,40);
    rg.addColorStop(0,"#00101d"),rg.addColorStop(.32,"#033452"),rg.addColorStop(.72,"rgba(34,211,238,.78)"),rg.addColorStop(1,"rgba(140,240,255,0)");
    ctx.fillStyle=rg,ctx.beginPath(),ctx.arc(0,0,40,0,7),ctx.fill();
    for(let i=0;i<5;i++){
      const r=34-i*6,ang=t*(2.2+i*.3)+i*1.2;
      ctx.strokeStyle=i%2?"rgba(180,250,255,.72)":"rgba(10,60,92,.7)",ctx.lineWidth=2.6-i*.25;
      ctx.beginPath(),ctx.arc(0,0,r,ang,ang+Math.PI*1.35),ctx.stroke();
    }
  }
};

const drawPreviewEntity=(ctx,id,w,h,known,t)=>{
  ctx.setTransform(1,0,0,1,0,0),ctx.clearRect(0,0,w,h);
  const ent=CODEX_LIST.find(e=>e.id===id);
  if(ent&&ent.world==="overworld"){
    drawOverworldBg(ctx,ent,w,h,known,t);
    ctx.save();
    if(!known){ctx.filter="brightness(0) opacity(.75)"}
    drawOverworldEntity(ctx,ent,w*.5,h*.52,Math.min(w,h)*.34,t);
    ctx.restore();
    if(!known){
      ctx.filter="none";
      ctx.fillStyle="rgba(210,255,220,.9)",ctx.font="900 40px Fredoka,system-ui,sans-serif",ctx.textAlign="center",ctx.fillText("?",w*.5,h*.62);
    }
    return;
  }
  const bg=ctx.createRadialGradient(w*.5,h*.45,10,w*.5,h*.5,Math.max(w,h)*.65);
  bg.addColorStop(0,known?"#135b6d":"#071b24"),bg.addColorStop(1,"#031018");
  ctx.fillStyle=bg,ctx.fillRect(0,0,w,h);
  const oldG=g;g=ctx;
  try{
  ctx.save();
  if(!known){ctx.filter="brightness(0) opacity(.75)"}
  const cx=w*.5,cy=h*.54;
  if(id==="octo")octo(cx,cy+4,36,0,0,t,1);
  else if(id==="crab")drawKingCrab(cx,cy+10,34,0,0,t,Math.sin(t*1.8)>.2?1:0,1);
  else if(id==="serpent")drawSerpent(cx-26,cy+4,26,0,0,t,Math.sin(t*2.4)>.4?1:0);
  else if(id==="empress")drawEmpress(cx,cy-4,33,0,0,t,0);
  else if(id==="angler")drawAngler(cx+10,cy+4,34,0,0,t,Math.sin(t*2)>.2?.9:.2);
  else if(id==="c_crab")drawKingCrab(cx,cy+12,22,0,0,t,0,0);
  else if(id==="c_viper")fish({x:cx,y:cy,v:t});
  else if(id==="c_mini_octo")octo(cx,cy+4,26,0,0,t,0);
  else if(id==="c_mini_serpent")drawMiniSerpent(cx-18,cy+2,19,t,Math.sin(t*3)>.3);
  else if(id==="c_mini_angler")drawMiniAngler(cx+6,cy+4,24,t,Math.sin(t*2.4)>.2?.9:0);
  else if(id==="c_jelly"){
    ctx.translate(cx,cy-6);const p=Math.sin(t*3.5);ctx.scale(1+p*.08,1-p*.08);
    for(let i=-3;i<=3;i++)path("rgba(155,215,255,.65)",2,i*7,8,i*9+Math.sin(t*3+i)*8,30,i*5,52);
    ell(0,0,26,22,"rgba(150,210,255,.82)"),ell(-6,-6,8,6,"rgba(255,255,255,.55)");
  }else if(id==="c_clown"){
    ctx.translate(cx,cy),ctx.scale(2.1,2.1);
    ell(-16,Math.sin(t*8)*2,9,7,"#e85b18"),ell(0,0,16,9,"#f76714"),ctx.fillStyle="#fffaf2",ctx.fillRect(-5,-8,4,16),ctx.fillRect(5,-7,3.5,14),ell(10,-2,2.2,2.2,"#fff"),ell(10.5,-2,1.2,1.2,"#081018");
  }else if(id==="c_tang"){
    ctx.translate(cx,cy),ctx.scale(2.1,2.1);
    ell(-16,Math.sin(t*8)*2,9,7,"#ffd836"),ell(0,0,16,9.5,"#1a54d1"),ctx.strokeStyle="#0c1f4f",ctx.lineWidth=2.5,ctx.beginPath(),ctx.moveTo(-10,-2),ctx.quadraticCurveTo(0,-8,9,-1),ctx.stroke(),ell(10,-2,2.2,2.2,"#fff7c8"),ell(10.5,-2,1.2,1.2,"#081018");
  }
  ctx.restore();
  if(!known){
    ctx.filter="none";
    ctx.fillStyle="rgba(160,245,230,.88)",ctx.font="900 44px Fredoka,system-ui,sans-serif",ctx.textAlign="center",ctx.fillText("?",w*.5,h*.62);
  }
  }finally{g=oldG;}
};

const renderCodexDetail=id=>{
  cxSel=id;
  const ent=CODEX_LIST.find(e=>e.id===id)||CODEX_LIST[0];
  const seen=Array.isArray(S.codexSeen)&&S.codexSeen.includes(ent.id);
  const isOW=ent.world==="overworld";
  const kills=ent.cat==="boss"?bossKillsOf(ent.id):0;
  const isNextBoss=ent.cat==="boss"&&pickNextBoss()===ent.id;
  const bIdx=ent.cat==="boss"?BOSS_ORDER.indexOf(ent.id):-1;
  const reqBoss=bIdx>0&&!bossUnlocked(ent.id)?BOSS_DEFS[BOSS_ORDER[bIdx-1]].name:null;
  const stage=$("cx-stage");stage&&stage.classList.toggle("overworld",isOW);
  document.querySelectorAll("#cx-list .cx-tile").forEach(b=>b.classList.toggle("on",b.dataset.cid===ent.id));
  $("cx-name").textContent=seen?ent.name:"???";
  $("cx-role").textContent=seen?ent.role+" • "+ent.habitat:(reqBoss?"🔒 Defeat "+reqBoss+" first":(isOW?"??? • Overworld Zone":"??? • Underwater Zone"));
  $("cx-desc").textContent=seen?ent.desc:(reqBoss?"Defeat "+reqBoss+" to unlock this boss encounter!":(isOW?"??? — Explore this biome or spot this pond friend to unlock its entry!":"??? — Face this underwater creature to unlock its codex entry!"));
  const threatChip=ent.threat?`<span class="cx-chip">Threat ${"★".repeat(ent.threat)}</span>`:`<span class="cx-chip">Peaceful</span>`;
  $("cx-stats").innerHTML=seen
    ?threatChip+(ent.badge?`<span class="cx-chip cx-kill">${ent.badge}</span>`:"")+(ent.cat==="boss"?`<span class="cx-chip cx-hp">HP ${ent.hp} / ${ent.hHp} HC</span><span class="cx-chip cx-kill">Defeated ×${kills}</span>`+(isNextBoss?`<span class="cx-chip cx-kill">⚔️ Next Boss</span>`:""):"")
    :`<span class="cx-chip">Threat ???</span>`+(isNextBoss?`<span class="cx-chip cx-kill">⚔️ Next Boss</span>`:`<span class="cx-chip">${isOW?"Overworld":"Underwater"}</span>`);
  $("cx-meta").innerHTML=seen
    ?`<div><b>${isOW?"Behavior":"Attacks"}:</b> ${ent.attacks}</div><div><b>Tip:</b> ${ent.weak}</div>`+(ent.loot?`<div class="cx-loot"><b>Boss Loot:</b> ${ent.loot} ${kills>0?"✅ Unlocked":"🔒 Defeat to unlock"}</div>`:"")
    :`<div><b>${isOW?"Behavior":"Attacks"}:</b> ???</div><div><b>Tip:</b> ???</div>`+(ent.cat==="boss"?`<div><b>Loot:</b> ???</div>`:"");
};

const refreshCodexCounts=()=>{
  const seenArr=Array.isArray(S.codexSeen)?S.codexSeen:[];
  const owDone=OVERWORLD_LIST.filter(e=>seenArr.includes(e.id)).length;
  const uwDone=UNDERWATER_LIST.filter(e=>seenArr.includes(e.id)).length;
  const totDone=owDone+uwDone;
  $("cx-ow-cnt")&&($("cx-ow-cnt").textContent=owDone+" / "+OVERWORLD_LIST.length);
  $("cx-uw-cnt")&&($("cx-uw-cnt").textContent=uwDone+" / "+UNDERWATER_LIST.length);
  $("cx-ow-bar")&&($("cx-ow-bar").style.width=Math.round(owDone/OVERWORLD_LIST.length*100)+"%");
  $("cx-uw-bar")&&($("cx-uw-bar").style.width=Math.round(uwDone/UNDERWATER_LIST.length*100)+"%");
  $("cx-tab-ow")&&($("cx-tab-ow").textContent="🌿 Overworld ("+owDone+"/"+OVERWORLD_LIST.length+")");
  $("cx-tab-uw")&&($("cx-tab-uw").textContent="🌊 Underwater ("+uwDone+"/"+UNDERWATER_LIST.length+")");
  if(cxView==="worlds")$("cx-sub").textContent="Choose a World • Discovered: "+totDone+" / "+CODEX_LIST.length;
  else if(cxView==="overworld")$("cx-sub").textContent="🌿 Overworld • Discovered: "+owDone+" / "+OVERWORLD_LIST.length;
  else $("cx-sub").textContent="🌊 Underwater World • Discovered: "+uwDone+" / "+UNDERWATER_LIST.length;
  updateCodexBadge();
};

const showCodexWorld=view=>{
  cxView=view;
  const worlds=$("cx-worlds"),tabs=$("cx-tabs"),body=$("cx-body"),list=$("cx-list"),back=$("cx-back");
  if(!worlds||!tabs||!body||!list)return;
  const picking=view==="worlds";
  worlds.classList.toggle("hide",!picking);
  tabs.classList.toggle("hide",picking);
  body.classList.toggle("hide",picking);
  $("cx-tab-ow")&&$("cx-tab-ow").classList.toggle("on",view==="overworld");
  $("cx-tab-uw")&&$("cx-tab-uw").classList.toggle("on",view==="underwater");
  back&&(back.textContent=picking?"← Close":"← Worlds");
  const ov=$("codex-ov");ov&&ov.classList.toggle("cx-in-worlds",picking);
  refreshCodexCounts();
  if(picking)return;
  const seenArr=Array.isArray(S.codexSeen)?S.codexSeen:[];
  const nextB=pickNextBoss();
  const mkGroup=(label,items,cls)=>{
    const h=document.createElement("div");h.className="cx-sec",h.textContent=label,list.append(h);
    const grid=document.createElement("div");grid.className="cx-grid"+(cls?" "+cls:"");
    items.forEach(ent=>{
      const known=seenArr.includes(ent.id),kills=ent.cat==="boss"?bossKillsOf(ent.id):0;
      const b=document.createElement("button");b.type="button",b.className="cx-tile"+(known?" known":" locked")+(cxSel===ent.id?" on":""),b.dataset.cid=ent.id;
      const cv2=document.createElement("canvas");cv2.width=116,cv2.height=64;
      drawPreviewEntity(cv2.getContext("2d"),ent.id,116,64,known,1.2);
      const sp=document.createElement("span");sp.textContent=known?ent.name:"???";
      b.append(cv2,sp);
      if(ent.cat==="boss"&&kills>0){const kb=document.createElement("em");kb.textContent="×"+kills,b.append(kb)}
      else if(ent.cat==="boss"&&ent.id===nextB){const kb=document.createElement("em");kb.textContent="NEXT",b.append(kb)}
      b.onclick=()=>{au(),renderCodexDetail(ent.id)};
      grid.append(b);
    });
    list.append(grid);
  };
  list.innerHTML="";
  list.classList.toggle("is-ow",view==="overworld");
  list.classList.toggle("is-uw",view==="underwater");
  if(view==="overworld"){
    mkGroup("Pond Wildlife ("+OVERWORLD_LIST.filter(e=>e.cat==="pond").length+")",OVERWORLD_LIST.filter(e=>e.cat==="pond"),"cx-g5");
    mkGroup("Biome Animals ("+OVERWORLD_LIST.filter(e=>e.cat==="biome").length+")",OVERWORLD_LIST.filter(e=>e.cat==="biome"),"cx-g8");
    mkGroup("Hazards & Portals ("+OVERWORLD_LIST.filter(e=>e.cat==="hazard").length+")",OVERWORLD_LIST.filter(e=>e.cat==="hazard"),"cx-g2");
    if(!OVERWORLD_LIST.some(e=>e.id===cxSel))cxSel=OVERWORLD_LIST[0].id;
  }else{
    mkGroup("Abyssal Bosses (5) — Sequential",UNDERWATER_LIST.filter(e=>e.cat==="boss"),"cx-g5");
    mkGroup("Cavern Creatures ("+UNDERWATER_LIST.filter(e=>e.cat==="npc").length+")",UNDERWATER_LIST.filter(e=>e.cat==="npc"),"cx-g4");
    if(!UNDERWATER_LIST.some(e=>e.id===cxSel))cxSel=UNDERWATER_LIST[0].id;
  }
  renderCodexDetail(cxSel);
};

const openCodex=()=>{
  au();
  const ov=$("codex-ov");
  if(!ov)return;
  syncOverworldCodex();
  // Always show the Overworld / Underwater World category picker first!
  showCodexWorld("worlds");
  ov.classList.remove("hide");
  cancelAnimationFrame(cxRaf);
  const tick=()=>{
    if(ov.classList.contains("hide"))return;
    const t=performance.now()/1000;
    if(cxView==="worlds"){
      const owc=$("cx-wcvs-ow"),uwc=$("cx-wcvs-uw");
      owc&&drawOverworldCardArt(owc.getContext("2d"),owc.width,owc.height,t);
      uwc&&drawUnderwaterCardArt(uwc.getContext("2d"),uwc.width,uwc.height,t);
    }else{
      const c=$("cx-cvs");
      if(c){
        const stg=$("cx-stage"),rw=stg?Math.round(stg.clientWidth):460,rh=stg?Math.round(stg.clientHeight):168;
        if(rw>=80&&rh>=60&&(c.width!==rw||c.height!==rh)){c.width=rw;c.height=rh}
        const ent=CODEX_LIST.find(e=>e.id===cxSel)||CODEX_LIST[0];
        const known=Array.isArray(S.codexSeen)&&S.codexSeen.includes(ent.id);
        drawPreviewEntity(c.getContext("2d"),ent.id,c.width,c.height,known,t);
      }
    }
    cxRaf=requestAnimationFrame(tick);
  };
  cxRaf=requestAnimationFrame(tick);
};
const closeCodex=()=>{const ov=$("codex-ov");ov&&ov.classList.add("hide"),cancelAnimationFrame(cxRaf)};
window.openCodex=openCodex;
setTimeout(()=>{
  const db=$("dock-codex"),bx=$("cx-back"),xx=$("cx-x"),ov=$("codex-ov");
  const po=$("cx-pick-ow"),pu=$("cx-pick-uw"),tw=$("cx-tab-worlds"),to=$("cx-tab-ow"),tu=$("cx-tab-uw");
  db&&(db.onclick=openCodex);
  po&&(po.onclick=()=>{au(),showCodexWorld("overworld")});
  pu&&(pu.onclick=()=>{au(),showCodexWorld("underwater")});
  tw&&(tw.onclick=()=>{au(),showCodexWorld("worlds")});
  to&&(to.onclick=()=>{au(),showCodexWorld("overworld")});
  tu&&(tu.onclick=()=>{au(),showCodexWorld("underwater")});
  bx&&(bx.onclick=()=>{au(),cxView==="worlds"?closeCodex():showCodexWorld("worlds")});
  xx&&(xx.onclick=()=>{au(),closeCodex()});
  ov&&(ov.addEventListener("click",e=>{e.target===ov&&(au(),closeCodex())}),addEventListener("keydown",e=>{e.code==="Escape"&&!ov.classList.contains("hide")&&closeCodex()}));
  syncOverworldCodex();
  updateCodexBadge();
  setInterval(()=>{if(typeof st!=="undefined"&&st!=="dive")syncOverworldCodex()},2500);
},0);
})();
