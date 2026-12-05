import {useState,FormEvent,ChangeEvent} from 'react'
import {useDB,setDB,Item,Competition,CompCategory,CompAccent} from './store'
const PK='src-admin-pass'
const pass=()=>localStorage.getItem(PK)||'admin123'
function shrink(file:File):Promise<string>{return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,360/Math.max(im.width,im.height)),w=Math.round(im.width*k),h=Math.round(im.height*k),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d')!.drawImage(im,0,0,w,h);res(c.toDataURL('image/jpeg',.8))};im.src=String(r.result)};r.readAsDataURL(file)})}
function Items({kind}:{kind:'sports'|'jallosh'}){
  const db=useDB()
  const add=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget);setDB(d=>({...d,[kind]:[...d[kind],{id:crypto.randomUUID(),name:String(f.get('n')),desc:String(f.get('d')),prize:String(f.get('p')||'').trim()||undefined}]}));e.currentTarget.reset()}
  const edit=(id:string,k:keyof Item,v:string)=>setDB(d=>({...d,[kind]:d[kind].map(i=>i.id===id?{...i,[k]:v}:i)}))
  return <div><textarea aria-label="Event description" value={db.info[kind]} onChange={e=>setDB(d=>({...d,info:{...d.info,[kind]:e.target.value}}))}/>
    {db[kind].map(i=><div className="line" key={i.id}><input aria-label="Name" value={i.name} onChange={e=>edit(i.id,'name',e.target.value)}/><input aria-label="Details" value={i.desc} onChange={e=>edit(i.id,'desc',e.target.value)}/><input aria-label="Prize" placeholder="Prize" value={i.prize||''} onChange={e=>edit(i.id,'prize',e.target.value)}/>
      <button onClick={()=>confirm(`Delete ${i.name}?`)&&setDB(d=>({...d,[kind]:d[kind].filter(x=>x.id!==i.id)}))}>Delete</button></div>)}
    <form className="line" onSubmit={add}><input name="n" placeholder="New name" required/><input name="d" placeholder="Details"/><input name="p" placeholder="Prize (e.g. ₹20,000)"/><button>Add</button></form></div>
}
function CompAdmin(){
  const db=useDB()
  const edit=(id:string,patch:Partial<Competition>)=>setDB(d=>({...d,competitions:d.competitions.map(c=>c.id===id?{...c,...patch}:c)}))
  const add=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    const f=new FormData(e.currentTarget),v=(k:string)=>String(f.get(k)||'').trim()
    const prizeNum=Number(v('prizeVal'))||50000
    const cat=v('category') as CompCategory
    const accents:Record<CompCategory,CompAccent>={'AI & Tech':'cyan','Robotics':'amber','Engineering':'emerald','Fintech & Coding':'cyan','Innovation':'purple'}
    const nc:Competition={
      id:crypto.randomUUID(),
      title:v('title'),
      subtitle:v('subtitle')||'Technical Challenge',
      category:cat,
      prize:`₹${prizeNum.toLocaleString('en-IN')}`,
      prizeValue:prizeNum,
      teamSize:v('teamSize')||'1–4 Members',
      rounds:2,
      deadline:v('deadline')||'30 Dec 2026',
      mode:(v('mode') as 'Hybrid'|'On-Campus'|'Online')||'Hybrid',
      summary:v('summary')||'Solve the problem statement and present your solution to the jury.',
      problem:v('summary')||'Detailed problem statement provided to registered squads.',
      deliverables:['Round 1: Concept abstract & prototype repository','Round 2: Live on-campus jury presentation'],
      prizesSplit:[`1st Prize: ₹${Math.round(prizeNum*0.55).toLocaleString('en-IN')}`,`2nd Prize: ₹${Math.round(prizeNum*0.3).toLocaleString('en-IN')}`,`3rd Prize: ₹${Math.round(prizeNum*0.15).toLocaleString('en-IN')}`],
      rules:['Open to all students with valid institutional ID','Evaluated on innovation, technical depth, and execution'],
      accent:accents[cat]||'cyan'
    }
    setDB(d=>({...d,competitions:[...d.competitions,nc]}))
    e.currentTarget.reset()
  }
  return <div>
    <textarea aria-label="Competitions description" value={db.info.competitions} onChange={e=>setDB(d=>({...d,info:{...d.info,competitions:e.target.value}}))}/>
    {db.competitions.map(c=><div className="line" key={c.id}>
      <input aria-label="Title" value={c.title} onChange={e=>edit(c.id,{title:e.target.value})}/>
      <input aria-label="Subtitle" value={c.subtitle} onChange={e=>edit(c.id,{subtitle:e.target.value})}/>
      <input aria-label="Prize" value={c.prize} onChange={e=>{const raw=e.target.value;const num=Number(raw.replace(/[^0-9]/g,''));edit(c.id,{prize:raw,...(num?{prizeValue:num}:{})})}}/>
      <button onClick={()=>confirm(`Delete ${c.title}?`)&&setDB(d=>({...d,competitions:d.competitions.filter(x=>x.id!==c.id)}))}>Delete</button>
    </div>)}
    <form className="line" onSubmit={add}>
      <input name="title" placeholder="Competition title" required/>
      <input name="subtitle" placeholder="Tagline"/>
      <select name="category" defaultValue="AI & Tech">
        <option value="AI & Tech">AI &amp; Tech</option>
        <option value="Robotics">Robotics</option>
        <option value="Engineering">Engineering</option>
        <option value="Fintech & Coding">Fintech &amp; Coding</option>
        <option value="Innovation">Innovation</option>
      </select>
      <input name="prizeVal" type="number" min="1000" step="1000" placeholder="Prize INR (e.g. 75000)" required/>
      <input name="summary" placeholder="Short summary"/>
      <button>Add track</button>
    </form>
  </div>
}
function Team(){
  const {team}=useDB()
  const add=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const f=new FormData(e.currentTarget),file=f.get('p') as File;const photo=file&&file.size?await shrink(file):''
    setDB(d=>({...d,team:[...d.team,{id:crypto.randomUUID(),name:String(f.get('n')),post:String(f.get('o')),photo}]}));e.currentTarget.reset()}
  const photo=async(id:string,e:ChangeEvent<HTMLInputElement>)=>{const f=e.target.files?.[0];if(f){const p=await shrink(f);setDB(d=>({...d,team:d.team.map(m=>m.id===id?{...m,photo:p}:m)}))}}
  const mv=(i:number,n:number)=>setDB(d=>{const t=[...d.team];const j=i+n;if(j<0||j>=t.length)return d;[t[i],t[j]]=[t[j],t[i]];return {...d,team:t}})
  return <div>{team.map((m,i)=><div className="line" key={m.id}>
    {m.photo?<img className="thumb" src={m.photo} alt=""/>:<span className="thumb"/>}
    <input aria-label="Name" value={m.name} onChange={e=>setDB(d=>({...d,team:d.team.map(x=>x.id===m.id?{...x,name:e.target.value}:x)}))}/>
    <input aria-label="Post" value={m.post} onChange={e=>setDB(d=>({...d,team:d.team.map(x=>x.id===m.id?{...x,post:e.target.value}:x)}))}/>
    <input aria-label="Change photo" type="file" accept="image/*" onChange={e=>photo(m.id,e)}/>
    <button onClick={()=>mv(i,-1)}>Up</button><button onClick={()=>mv(i,1)}>Down</button>
    <button onClick={()=>confirm(`Remove ${m.name}?`)&&setDB(d=>({...d,team:d.team.filter(x=>x.id!==m.id)}))}>Delete</button></div>)}
    <form className="line" onSubmit={add}><input name="n" placeholder="Name" required/><input name="o" placeholder="Post" required/><input name="p" type="file" accept="image/*"/><button>Add member</button></form></div>
}
function Regs(){
  const {regs,compRegs,proposals}=useDB()
  const csv=()=>{const q=(s:string)=>`"${s.replace(/"/g,'""')}"`;const rows=[['Event','Item','Name','Roll','Email','Phone','Time'],...regs.map(r=>[r.event,r.item,r.name,r.roll,r.email,r.phone,new Date(r.ts).toLocaleString()])]
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'}));a.download='registrations.csv';a.click()}
  const compCsv=()=>{const q=(s:string)=>`"${s.replace(/"/g,'""')}"`;const rows=[['TeamID','Competition','TeamName','Leader','Roll','Email','Phone','Members','Time'],...compRegs.map(r=>[r.teamId,r.compTitle,r.teamName,r.leaderName,r.roll,r.email,r.phone,r.members,new Date(r.ts).toLocaleString()])]
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'}));a.download='competition-squads.csv';a.click()}
  return <div>
    <p>{compRegs.length} competition squads <button onClick={compCsv} disabled={!compRegs.length}>Download Squads CSV</button></p>
    <div className="scroll"><table><thead><tr><th>Team ID</th><th>Track</th><th>Squad</th><th>Leader</th><th>Roll</th><th>Email</th><th>Phone</th><th>Members</th><th></th></tr></thead><tbody>
    {compRegs.map(r=><tr key={r.id}><td>{r.teamId}</td><td>{r.compTitle}</td><td>{r.teamName}</td><td>{r.leaderName}</td><td>{r.roll}</td><td>{r.email}</td><td>{r.phone}</td><td>{r.members||'—'}</td><td><button onClick={()=>setDB(d=>({...d,compRegs:d.compRegs.filter(x=>x.id!==r.id)}))}>Delete</button></td></tr>)}</tbody></table></div>
    <p style={{marginTop:'2rem'}}>{regs.length} sports &amp; cultural registrations <button onClick={csv} disabled={!regs.length}>Download CSV</button></p>
    <div className="scroll"><table><thead><tr><th>Event</th><th>Item</th><th>Name</th><th>Roll</th><th>Email</th><th>Phone</th><th></th></tr></thead><tbody>
    {regs.map(r=><tr key={r.id}><td>{r.event==='sports'?'Sports Arena':'Jallosh'}</td><td>{r.item}</td><td>{r.name}</td><td>{r.roll}</td><td>{r.email}</td><td>{r.phone}</td><td><button onClick={()=>setDB(d=>({...d,regs:d.regs.filter(x=>x.id!==r.id)}))}>Delete</button></td></tr>)}</tbody></table></div>
    <p style={{marginTop:'2rem'}}>{proposals.length} student proposals &amp; helpdesk notes</p>
    <div className="scroll"><table><thead><tr><th>Topic</th><th>Name</th><th>Message</th><th>Time</th><th></th></tr></thead><tbody>
    {proposals.map(p=><tr key={p.id}><td>{p.topic}</td><td>{p.name}</td><td>{p.message}</td><td>{new Date(p.ts).toLocaleString()}</td><td><button onClick={()=>setDB(d=>({...d,proposals:d.proposals.filter(x=>x.id!==p.id)}))}>Delete</button></td></tr>)}</tbody></table></div></div>
}
export default function Admin(){
  const db=useDB(),[ok,setOk]=useState(sessionStorage.getItem('src-auth')==='1'),[tab,setTab]=useState('home'),[err,setErr]=useState('')
  if(!ok)return <main className="page narrow"><h1>Admin sign in</h1>
    <form className="form" onSubmit={e=>{e.preventDefault();if(String(new FormData(e.currentTarget).get('p'))===pass()){sessionStorage.setItem('src-auth','1');setOk(true)}else setErr('Wrong password.')}}>
    <label>Password<input name="p" type="password" required autoFocus/></label>{err&&<p className="err" role="alert">{err}</p>}<button className="btn">Sign in</button></form></main>
  const tabs:[string,string][]=[['home','Home text'],['competitions','Competitions'],['sports','Sports Arena'],['jallosh','Jallosh'],['team','Team'],['regs','Registrations'],['pass','Password']]
  return <main className="page"><h1>Admin panel</h1>
    <div className="tabs" role="tablist">{tabs.map(([k,l])=><button key={k} role="tab" aria-selected={tab===k} className={tab===k?'on':''} onClick={()=>setTab(k)}>{l}</button>)}
      <button onClick={()=>{sessionStorage.removeItem('src-auth');setOk(false)}}>Sign out</button></div>
    {tab==='home'&&<textarea aria-label="Introduction" rows={6} value={db.intro} onChange={e=>setDB(d=>({...d,intro:e.target.value}))}/>}
    {tab==='competitions'&&<CompAdmin/>}{tab==='sports'&&<Items kind="sports"/>}{tab==='jallosh'&&<Items kind="jallosh"/>}{tab==='team'&&<Team/>}{tab==='regs'&&<Regs/>}
    {tab==='pass'&&<form className="form" onSubmit={e=>{e.preventDefault();const v=String(new FormData(e.currentTarget).get('p'));if(v.length>=6){localStorage.setItem(PK,v);alert('Password changed.');e.currentTarget.reset()}else alert('Use at least 6 characters.')}}><label>New password<input name="p" type="password" minLength={6} required/></label><button className="btn">Save password</button></form>}
    <p className="muted">Changes save automatically in this browser.</p></main>
}
