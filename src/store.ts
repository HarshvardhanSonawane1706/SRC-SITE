import {useSyncExternalStore} from 'react'
export type Item={
  id:string
  name:string
  desc:string
  subtitle?:string
  category?:string
  prize?:string
  prizeValue?:number
  teamSize?:string
  rounds?:number
  deadline?:string
  venue?:string
  image?:string
  overview?:string
  rules?:string[]
  prizesSplit?:string[]
}
export type Member={id:string;name:string;post:string;photo:string}
export type Reg={id:string;event:'sports'|'jallosh';item:string;name:string;roll:string;email:string;phone:string;ts:number}
export type CompCategory='AI & Tech'|'Robotics'|'Engineering'|'Fintech & Coding'|'Innovation'
export type CompAccent='cyan'|'purple'|'amber'|'emerald'
export type Competition={
  id:string
  title:string
  subtitle:string
  category:CompCategory
  prize:string
  prizeValue:number
  teamSize:string
  rounds:number
  deadline:string
  mode:'Hybrid'|'On-Campus'|'Online'
  summary:string
  problem:string
  deliverables:string[]
  prizesSplit:string[]
  rules:string[]
  accent:CompAccent
}
export type CompReg={
  id:string
  teamId:string
  compId:string
  compTitle:string
  teamName:string
  leaderName:string
  roll:string
  email:string
  phone:string
  members:string
  ts:number
}
export type Proposal={
  id:string
  topic:string
  name:string
  message:string
  ts:number
}
export type DB={
  intro:string
  info:{sports:string;jallosh:string;competitions:string}
  sports:Item[]
  jallosh:Item[]
  competitions:Competition[]
  team:Member[]
  regs:Reg[]
  compRegs:CompReg[]
  proposals:Proposal[]
}
const KEY='src-db-v1'
const seedSports:Item[]=[
  {
    id:'sp-cricket',name:'Cricket',desc:'Floodlit 10-over knockout & league matches on the main institute turf.',
    subtitle:'Inter-Department Box & Turf Championship',category:'Team Sports',
    prize:'₹40,000',prizeValue:40000,teamSize:'11 + 4 Subs',rounds:3,deadline:'16 Dec 2026',venue:'Main Turf Ground',
    image:'images/sports-cricket.jpg',
    overview:'Compete in high-intensity 10-over innings under stadium floodlights. League group stages feed into semi-finals and the championship final.',
    rules:['Valid institute ID mandatory for every squad member','Standard ICC white-ball powerplay rules adapted for 10 overs','Teams must report 30 minutes prior to toss at the Main Ground'],
    prizesSplit:['Winners: ₹25,000 + Trophy','Runners-up: ₹15,000 + Medals']
  },
  {
    id:'sp-football',name:'Football',desc:'7-a-side rapid turf tournament with rolling substitutions and floodlit finals.',
    subtitle:'7-a-Side Floodlit Turf Cup',category:'Team Sports',
    prize:'₹35,000',prizeValue:35000,teamSize:'7 + 3 Subs',rounds:3,deadline:'16 Dec 2026',venue:'Football Arena',
    image:'images/sports-football.jpg',
    overview:'Fast-paced 7-a-side matches played in two 20-minute halves. Knockout ties go straight to a 5-kick penalty shootout.',
    rules:['Turf studs or flat-sole sports shoes required (no metal spikes)','Rolling substitutions permitted from the technical zone','Yellow/Red card disciplinary rules strictly enforced'],
    prizesSplit:['Winners: ₹22,000 + Trophy','Runners-up: ₹13,000 + Medals']
  },
  {
    id:'sp-volleyball',name:'Volleyball',desc:'Best-of-three indoor & floodlit court clashes testing power spikes and defense.',
    subtitle:'6-a-Side Court Smash Series',category:'Team Sports',
    prize:'₹25,000',prizeValue:25000,teamSize:'6 + 4 Subs',rounds:3,deadline:'17 Dec 2026',venue:'Volleyball Court',
    image:'images/sports-volleyball.jpg',
    overview:'Standard 25-point sets (15-point decider) across knockout brackets leading to the championship court finale.',
    rules:['FIVB rally scoring system applies','Uniform team jerseys recommended for quarter-finals onward','Net-touch and rotation faults called by official referee'],
    prizesSplit:['Winners: ₹15,000 + Trophy','Runners-up: ₹10,000']
  },
  {
    id:'sp-kabaddi',name:'Kabaddi',desc:'High-octane mat raids and chain tackles in official weight-monitored bouts.',
    subtitle:'Pro-Mat Raid & Tackle Championship',category:'Team Sports',
    prize:'₹25,000',prizeValue:25000,teamSize:'7 + 3 Subs',rounds:3,deadline:'17 Dec 2026',venue:'Indoor Mat Arena',
    image:'images/sports-kabaddi.jpg',
    overview:'Two 15-minute halves of relentless mat kabaddi featuring bonus lines, super tackles, and do-or-die raid rules.',
    rules:['AKFI mat rules with 30-second raid clock','Mandatory weight check (under 80 kg) before first bout','Barefoot or mat-approved non-marking footwear only'],
    prizesSplit:['Winners: ₹15,000 + Trophy','Runners-up: ₹10,000']
  },
  {
    id:'sp-badminton',name:'Badminton',desc:'Men’s & Women’s Singles and Doubles brackets played with feather shuttles.',
    subtitle:'Indoor Court Feather-Shuttle Open',category:'Racquet & Court',
    prize:'₹20,000',prizeValue:20000,teamSize:'1–2 Players',rounds:4,deadline:'18 Dec 2026',venue:'Indoor Badminton Hall',
    image:'images/sports-badminton.jpg',
    overview:'Best-of-3 games of 21 points rally scoring. Separate pools for Singles and Doubles categories.',
    rules:['Non-marking indoor court shoes strictly compulsory','Participants must carry their own racquets; shuttles provided','10-minute walkover grace limit from match announcement'],
    prizesSplit:['Singles Champion: ₹10,000','Doubles Champions: ₹10,000']
  },
  {
    id:'sp-tabletennis',name:'Table tennis',desc:'Lightning-fast spin rallies across ITTF-grade tables in Singles and Doubles.',
    subtitle:'ITTF Spin & Rally Masters',category:'Racquet & Court',
    prize:'₹15,000',prizeValue:15000,teamSize:'1–2 Players',rounds:4,deadline:'18 Dec 2026',venue:'TT Pavilion',
    image:'images/sports-tabletennis.jpg',
    overview:'Best-of-5 sets (11 points each) from quarter-finals onward, testing reflexes, service deception, and counter-loops.',
    rules:['ITTF 3-star 40+ ABS balls supplied at the venue','White clothing is not permitted to maintain ball visibility','Standard toss service rules apply throughout'],
    prizesSplit:['Singles Winner: ₹8,000','Doubles Winners: ₹7,000']
  },
  {
    id:'sp-chess',name:'Chess',desc:'Swiss-system rapid tournament with digital clocks and tie-break precision.',
    subtitle:'6-Round FIDE-Style Rapid Open',category:'Track & Mind',
    prize:'₹15,000',prizeValue:15000,teamSize:'Individual',rounds:6,deadline:'19 Dec 2026',venue:'Seminar Hall A',
    image:'images/sports-chess.jpg',
    overview:'15 min + 5 sec increment Swiss rapid format across 6 rounds. Buchholz tie-breaks decide podium finishes.',
    rules:['Touch-move and clock-move rules strictly enforced','Electronic devices must be switched off and stored away','Arbiter decision on illegal moves is final'],
    prizesSplit:['1st: ₹7,500','2nd: ₹4,500','3rd: ₹3,000']
  },
  {
    id:'sp-sprint',name:'100 m sprint',desc:'Pure explosive speed on the 8-lane synthetic track under electronic timing.',
    subtitle:'Blue-Riband Track Dash',category:'Track & Mind',
    prize:'₹15,000',prizeValue:15000,teamSize:'Individual',rounds:2,deadline:'19 Dec 2026',venue:'Athletics Track',
    image:'images/sports-sprint.jpg',
    overview:'Timed qualification heats narrow down to the top 8 sprinters for the floodlit 100m grand final.',
    rules:['Separate Men’s and Women’s divisions','One false start results in immediate disqualification','Running spikes up to 6 mm or track trainers allowed'],
    prizesSplit:['Men’s & Women’s Gold: ₹5,000 each','Silver & Bronze: ₹5,000 pool']
  }
]
const seedJallosh:Item[]=[
  {
    id:'jl-dance',name:'Dance',desc:'Synchronized crew choreography and solo freestyle battles under concert lighting.',
    subtitle:'Mainstage Crew & Solo Choreography',category:'Dance & Movement',
    prize:'₹45,000',prizeValue:45000,teamSize:'1 or 5–14 Members',rounds:2,deadline:'19 Dec 2026',venue:'Main Amphitheatre',
    image:'images/jallosh-dance.jpg',
    overview:'From classical fusion to hip-hop and contemporary storytelling, light up the mainstage across Solo and Group Crew brackets.',
    rules:['Audio tracks in MP3 format must be submitted 24 hours prior','Time limit: 3–4 mins (Solo), 6–8 mins (Crew)','Fire, water, or stage-damaging props are strictly prohibited'],
    prizesSplit:['Crew Winners: ₹25,000','Solo Champion: ₹12,000','Best Choreography: ₹8,000']
  },
  {
    id:'jl-singing',name:'Singing',desc:'Acoustic solo vocals and harmonized duets judged on pitch, tone, and stage presence.',
    subtitle:'Voice of Campus — Solo & Duet',category:'Music & Vocals',
    prize:'₹25,000',prizeValue:25000,teamSize:'1–2 Performers',rounds:2,deadline:'19 Dec 2026',venue:'Auditorium Stage',
    image:'images/jallosh-singing.jpg',
    overview:'Showcase Indian classical, indie, pop, or Western vocals with a live accompanist or clean karaoke backing track.',
    rules:['Maximum 1 live acoustic accompanist or pre-submitted karaoke track','Pre-recorded lead vocals or auto-tune backing not permitted','Performance window: 4 minutes including mic check'],
    prizesSplit:['Solo Winner: ₹15,000','Duet Winners: ₹10,000']
  },
  {
    id:'jl-drama',name:'Drama',desc:'Original one-act stage plays and street theatre crafted with live sound and lighting.',
    subtitle:'One-Act Stage & Theatre Showcase',category:'Stage & Theatre',
    prize:'₹30,000',prizeValue:30000,teamSize:'4–12 Members',rounds:2,deadline:'18 Dec 2026',venue:'Main Auditorium',
    image:'images/jallosh-drama.jpg',
    overview:'Command the auditorium with sharp scripting, expressive blocking, and atmospheric lighting cues in up to 12 minutes.',
    rules:['Total stage time including set-up/clearance: 12 minutes','Pre-submit script synopsis and lighting cue sheet','Judged on acting, script depth, direction, and stagecraft'],
    prizesSplit:['Best Production: ₹18,000','Best Script & Acting: ₹12,000']
  },
  {
    id:'jl-rampwalk',name:'Ramp walk',desc:'High-concept themed runway collections celebrating couture, styling, and attitude.',
    subtitle:'Theme-Based Couture Runway',category:'Lifestyle & Comedy',
    prize:'₹35,000',prizeValue:35000,teamSize:'6–12 Members',rounds:2,deadline:'20 Dec 2026',venue:'Open-Air Runway',
    image:'images/jallosh-rampwalk.jpg',
    overview:'Present a cohesive fashion narrative combining costume design, formation walks, background score, and showstopper poise.',
    rules:['Slot limit: 8 minutes on ramp including narration','Each squad must declare its collection theme during Round 1','Judged on garment originality, choreography, and confidence'],
    prizesSplit:['Best Ensemble: ₹22,000','Best Showstopper & Design: ₹13,000']
  },
  {
    id:'jl-standup',name:'Stand-up comedy',desc:'Original 5-minute comedy sets testing timing, crowd work, and punchline craft.',
    subtitle:'Open-Mic Spotlights & Punchlines',category:'Lifestyle & Comedy',
    prize:'₹15,000',prizeValue:15000,teamSize:'Individual',rounds:2,deadline:'20 Dec 2026',venue:'Blackbox Studio',
    image:'images/jallosh-standup.jpg',
    overview:'Step up to the solo mic and win over the crowd with clean, sharp, original observational or storytelling comedy.',
    rules:['Strictly original material; plagiarism leads to disqualification','4–5 minute set window with light warning at 4:00','Avoid targeted slurs or offensive personal attacks'],
    prizesSplit:['1st: ₹9,000','2nd: ₹6,000']
  },
  {
    id:'jl-instrumental',name:'Instrumental',desc:'Solo virtuosos and fusion bands competing with guitar, percussion, keys, and winds.',
    subtitle:'Unplugged & Fusion Battle of Bands',category:'Music & Vocals',
    prize:'₹30,000',prizeValue:30000,teamSize:'1 or 3–7 Members',rounds:2,deadline:'19 Dec 2026',venue:'Main Amphitheatre',
    image:'images/jallosh-instrumental.jpg',
    overview:'Pure instrumental mastery—classical jugalbandi, progressive rock, synth-jazz, or percussive solo sets.',
    rules:['Standard drum kit and basic amps provided at venue','5-minute setup + 7-minute performance for bands','Zero pre-sequenced backing loops allowed'],
    prizesSplit:['Best Band: ₹20,000','Best Soloist: ₹10,000']
  }
]
const seedTeam:Member[]=[
  {id:'tm-1',name:'Aarav Kulkarni',post:'General Secretary',photo:''},
  {id:'tm-2',name:'Meera Nair',post:'Technical & Competitions Head',photo:''},
  {id:'tm-3',name:'Rohan Deshmukh',post:'Sports Arena Secretary',photo:''},
  {id:'tm-4',name:'Ananya Sharma',post:'Jallosh Cultural Convener',photo:''},
  {id:'tm-5',name:'Kabir Verma',post:'Finance & Sponsorship Lead',photo:''},
  {id:'tm-6',name:'Siddhi Joshi',post:'Design & Media Head',photo:''}
]
const seedCompetitions:Competition[]=[
  {
    id:'cmp-zerotrust-ai',
    title:'ZeroTrust AI',
    subtitle:'Securing the Agentic Enterprise',
    category:'AI & Tech',
    prize:'₹1,50,000',
    prizeValue:150000,
    teamSize:'1–4 Members',
    rounds:2,
    deadline:'20 Dec 2026',
    mode:'Hybrid',
    summary:'Design guardrails, sandboxing, and adversarial defense pipelines for autonomous multi-agent LLM workflows under live red-team attacks.',
    problem:'Autonomous tool-using AI agents are vulnerable to indirect prompt injection, privilege escalation, and data exfiltration. Build a lightweight runtime policy engine and detection harness that intercepts unsafe tool calls without breaking legitimate reasoning latency.',
    deliverables:['Round 1: Architecture whitepaper + GitHub PoC repository','Round 2 (Finale): Live red-team stress test & 8-minute jury demo'],
    prizesSplit:['1st Prize: ₹80,000','2nd Prize: ₹45,000','3rd Prize: ₹25,000'],
    rules:['Open to all UG/PG students with valid institutional ID','Pre-trained open-weight or API models allowed with full attribution','Solutions evaluated on detection recall (40%), latency overhead (30%), and architecture clarity (30%)'],
    accent:'cyan'
  },
  {
    id:'cmp-robowars',
    title:'Titan RoboWars',
    subtitle:'15kg Combat Robotics Showdown',
    category:'Robotics',
    prize:'₹1,20,000',
    prizeValue:120000,
    teamSize:'2–5 Members',
    rounds:3,
    deadline:'18 Dec 2026',
    mode:'On-Campus',
    summary:'Engineer custom high-torque combat bots with active kinetic weapons and battle inside a reinforced polycarbonate arena.',
    problem:'Build a remote-controlled wired or wireless combat robot weighing under 15 kg (excluding transmitter) capable of withstanding high-impact collisions, wedge flips, and spinner strikes across 3-minute knockout bouts.',
    deliverables:['Round 1: CAD assembly + safety & kill-switch inspection','Round 2: Group stage arena bouts','Round 3: Knockout finals under floodlights'],
    prizesSplit:['1st Prize: ₹65,000','2nd Prize: ₹35,000','Best Engineering Design: ₹20,000'],
    rules:['Strict 15 kg weight ceiling including batteries','Mandatory fail-safe kill switch and LiPo fire-safe charging bag','Flame, liquid, and entanglement weapons are strictly prohibited'],
    accent:'amber'
  },
  {
    id:'cmp-drone-soccer',
    title:'AeroStrike Drone',
    subtitle:'Autonomous & FPV Obstacle Sprint',
    category:'Robotics',
    prize:'₹90,000',
    prizeValue:90000,
    teamSize:'1–4 Members',
    rounds:2,
    deadline:'22 Dec 2026',
    mode:'On-Campus',
    summary:'Pilot or program micro-quadrotors through dynamic aerial gates, wind corridors, and precision payload drop zones.',
    problem:'Combine onboard optical flow / visual-inertial navigation or precision FPV control to clear a multi-elevation indoor obstacle course in the shortest time with zero gate penalties.',
    deliverables:['Round 1: Flight readiness video + spec sheet','Round 2: Timed heat runs & autonomous gate challenge'],
    prizesSplit:['1st Prize: ₹50,000','2nd Prize: ₹25,000','3rd Prize: ₹15,000'],
    rules:['Maximum frame wheelbase 250 mm with full prop guards','Both custom-built and modified open-source flight stacks permitted','Safety tether / kill-switch check required before takeoff'],
    accent:'purple'
  },
  {
    id:'cmp-smart-grid',
    title:'Smart DB Forge',
    subtitle:'Next-Gen Intelligent Distribution Board',
    category:'Engineering',
    prize:'₹1,00,000',
    prizeValue:100000,
    teamSize:'2–4 Members',
    rounds:2,
    deadline:'24 Dec 2026',
    mode:'Hybrid',
    summary:'Reimagine residential & campus electrical distribution boards with real-time arc-fault telemetry, load balancing, and edge predictive alerts.',
    problem:'Conventional distribution boards are passive safety boxes. Prototype a smart breaker/monitoring architecture capable of per-circuit current profiling, anomaly trip prediction, and a clean telemetry dashboard.',
    deliverables:['Round 1: Schematic, BOM & simulation abstract (PDF)','Round 2: Working hardware/HIL prototype presentation'],
    prizesSplit:['1st Prize: ₹55,000','2nd Prize: ₹30,000','3rd Prize: ₹15,000'],
    rules:['Cross-department teams strongly encouraged','Simulation-only entries qualify for Round 1; hardware or HIL rig required for finals','Evaluated on safety compliance, sensing accuracy, and cost viability'],
    accent:'emerald'
  },
  {
    id:'cmp-quant-rush',
    title:'QuantRush Alpha',
    subtitle:'Algorithmic Trading & Market Microstructure',
    category:'Fintech & Coding',
    prize:'₹75,000',
    prizeValue:75000,
    teamSize:'1–3 Members',
    rounds:2,
    deadline:'19 Dec 2026',
    mode:'Online',
    summary:'Build low-drawdown systematic trading strategies across simulated order books and multi-regime historical market feeds.',
    problem:'Develop a quantitative execution and alpha signal engine tested against out-of-sample tick data with realistic slippage, transaction fees, and volatility shocks.',
    deliverables:['Round 1: Backtest notebook + Sharpe/Calmar metrics report','Round 2: Live paper-trading sprint + strategy defense'],
    prizesSplit:['1st Prize: ₹40,000','2nd Prize: ₹22,000','3rd Prize: ₹13,000'],
    rules:['Python or C++ strategy submissions via provided sandbox API','Look-ahead bias or hardcoded future parameters lead to immediate disqualification','Ranked by risk-adjusted return (Sharpe, max drawdown) and code elegance'],
    accent:'cyan'
  },
  {
    id:'cmp-zerocode',
    title:'ZeroCode AI',
    subtitle:'Rapid Spec-Driven Software Sprint',
    category:'AI & Tech',
    prize:'₹60,000',
    prizeValue:60000,
    teamSize:'1–2 Members',
    rounds:2,
    deadline:'21 Dec 2026',
    mode:'Hybrid',
    summary:'Ship a production-ready full-stack tool in 6 hours using AI-native workflows, structured prompting, and live UX polish.',
    problem:'Given an undisclosed campus or civic problem statement on the spot, teams must architect, build, and deploy a working interactive web application within a strict 6-hour sprint window.',
    deliverables:['Round 1: 3-minute AI workflow portfolio screening','Round 2: 6-hour on-site build sprint + live deployment'],
    prizesSplit:['1st Prize: ₹35,000','2nd Prize: ₹15,000','3rd Prize: ₹10,000'],
    rules:['Participants bring their own laptops and preferred AI coding assistants','Must deploy to a live URL before timer expiry','Judged on completeness, UX craft, and reliability under edge cases'],
    accent:'purple'
  },
  {
    id:'cmp-future-cool',
    title:'FutureCool Retrofit',
    subtitle:'Low-Energy Sustainable Thermal Systems',
    category:'Engineering',
    prize:'₹85,000',
    prizeValue:85000,
    teamSize:'2–4 Members',
    rounds:2,
    deadline:'26 Dec 2026',
    mode:'Hybrid',
    summary:'Design zero-CFC, ultra-low-wattage cooling and dehumidification retrofits tailored for high-humidity urban classrooms and hostels.',
    problem:'Air conditioning drives peak campus power loads. Propose a scalable retrofit combining desiccant wheels, evaporative stages, or phase-change thermal buffering that cuts kWh consumption by at least 35%.',
    deliverables:['Round 1: Thermodynamic calculations & CAD concept deck','Round 2: Scale benchtop model or CFD validation pitch'],
    prizesSplit:['1st Prize: ₹45,000','2nd Prize: ₹25,000','3rd Prize: ₹15,000'],
    rules:['All energy balance assumptions must be cited and physically bounded','Bonus points for locally manufacturable bill of materials','Judged on COP improvement, capital payback, and feasibility'],
    accent:'emerald'
  },
  {
    id:'cmp-civic-pulse',
    title:'CampusPulse @ 2030',
    subtitle:'Civic Tech & Sustainability Challenge',
    category:'Innovation',
    prize:'₹65,000',
    prizeValue:65000,
    teamSize:'1–4 Members',
    rounds:2,
    deadline:'27 Dec 2026',
    mode:'Hybrid',
    summary:'Tackle real campus water, waste-sorting, accessibility, and commuter AQI challenges with deployable policy + hardware/software solutions.',
    problem:'Transform raw campus sensor and survey datasets into actionable, measurable sustainability interventions with a clear 90-day pilot roadmap for the Institute.',
    deliverables:['Round 1: Problem brief, field survey & pilot blueprint','Round 2: Prototype walkthrough before Dean & industry panel'],
    prizesSplit:['1st Prize: ₹35,000','2nd Prize: ₹20,000','3rd Prize: ₹10,000'],
    rules:['Cross-institutional teams welcome','Must include measurable KPIs and unit economics for campus rollout','Top winning proposal fast-tracked for SRC Pilot Grant consideration'],
    accent:'amber'
  }
]
const seed:DB={
intro:"The Students' Representative Council is the structure through which students take part in the affairs of the Institute, working with management, staff and parents for the benefit of the Institute and its students.",
info:{
  sports:'The Institute sports festival. Pick a sport, fill the form, and the team will confirm by email.',
  jallosh:'The annual cultural event of the college. Choose a performance and register.',
  competitions:'Flagship technical, robotics, AI, engineering, and innovation challenges hosted with industry partners. Explore problem statements, assemble your squad, and claim your Team ID.'
},
sports:seedSports,
jallosh:seedJallosh,
competitions:seedCompetitions,
team:seedTeam,regs:[],compRegs:[],proposals:[]}
function load():DB{
  try{
    const s=localStorage.getItem(KEY)
    if(s){
      const parsed=JSON.parse(s)
      const mergeItems=(existing:Item[]|undefined,fallback:Item[])=>{
        if(!Array.isArray(existing)||!existing.length)return fallback
        return existing.map(item=>{
          const match=fallback.find(f=>f.name.toLowerCase()===item.name.toLowerCase())
          return match?{...match,...item,image:item.image||match.image}:item
        })
      }
      return {
        ...seed,
        ...parsed,
        info:{...seed.info,...(parsed.info||{})},
        sports:mergeItems(parsed.sports,seedSports),
        jallosh:mergeItems(parsed.jallosh,seedJallosh),
        competitions:Array.isArray(parsed.competitions)&&parsed.competitions.length?parsed.competitions:seed.competitions,
        team:Array.isArray(parsed.team)&&parsed.team.length?parsed.team:seedTeam,
        compRegs:Array.isArray(parsed.compRegs)?parsed.compRegs:[],
        proposals:Array.isArray(parsed.proposals)?parsed.proposals:[]
      }
    }
  }catch{}
  return seed
}
let db:DB=load();const subs=new Set<()=>void>()
export const getDB=()=>db
export function setDB(fn:(d:DB)=>DB){db=fn(db);try{localStorage.setItem(KEY,JSON.stringify(db))}catch{alert('Storage is full. Use smaller photos or delete old registrations.')}subs.forEach(f=>f())}
export const useDB=()=>useSyncExternalStore(cb=>{subs.add(cb);return()=>{subs.delete(cb)}},getDB)
