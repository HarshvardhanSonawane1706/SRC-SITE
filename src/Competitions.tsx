import {FormEvent,useEffect,useMemo,useState} from 'react'
import {motion} from 'motion/react'
import {CompCategory,Competition,setDB,useDB} from './store'
import {Reveal} from './Reveal'

const CATEGORIES:('All'|CompCategory)[]=['All','AI & Tech','Robotics','Engineering','Fintech & Coding','Innovation']
const MODES:('All'|'Hybrid'|'On-Campus'|'Online')[]=['All','Hybrid','On-Campus','Online']

const FAQS=[
  {
    q:'Who can participate in these competitions?',
    a:'Any student currently enrolled in a college or university program with a valid student ID card can enter. Teams can include members from different departments or colleges.'
  },
  {
    q:'How do I get my Team ID?',
    a:'As soon as your team leader submits the registration form here, a Team ID (such as SRC-TF-4821) is generated on screen. Keep that code for Round 1 submissions and check-in.'
  },
  {
    q:'Can I join more than one track?',
    a:'Yes, as long as the finale schedules do not overlap. You can only be part of one team within any single track.'
  },
  {
    q:'How are prizes awarded?',
    a:'Prize money is transferred directly to winning teams after result verification, and all Round 2 finalists receive participation certificates.'
  }
]

function genTeamId(){
  return `SRC-TF-${Math.floor(1000+Math.random()*9000)}`
}

export default function Competitions(){
  const db=useDB()
  const [cat,setCat]=useState<'All'|CompCategory>('All')
  const [mode,setMode]=useState<'All'|'Hybrid'|'On-Campus'|'Online'>('All')
  const [query,setQuery]=useState('')
  const [detail,setDetail]=useState<Competition|null>(null)
  const [regTarget,setRegTarget]=useState<Competition|null>(null)
  const [regOpen,setRegOpen]=useState(false)
  const [confirmed,setConfirmed]=useState<{teamId:string;teamName:string;compTitle:string}|null>(null)
  const [openFaq,setOpenFaq]=useState<number|null>(0)

  const totalPool=useMemo(()=>db.competitions.reduce((sum,c)=>sum+(c.prizeValue||0),0),[db.competitions])
  const filtered=useMemo(()=>{
    const q=query.trim().toLowerCase()
    return db.competitions.filter(c=>{
      if(cat!=='All'&&c.category!==cat)return false
      if(mode!=='All'&&c.mode!==mode)return false
      if(!q)return true
      return (
        c.title.toLowerCase().includes(q)||
        c.subtitle.toLowerCase().includes(q)||
        c.summary.toLowerCase().includes(q)||
        c.category.toLowerCase().includes(q)
      )
    })
  },[db.competitions,cat,mode,query])

  const counts=useMemo(()=>{
    const map:Record<string,number>={All:db.competitions.length}
    for(const c of db.competitions)map[c.category]=(map[c.category]||0)+1
    return map
  },[db.competitions])

  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{
      if(e.key==='Escape'){
        setDetail(null)
        setRegOpen(false)
      }
    }
    addEventListener('keydown',onKey)
    return()=>removeEventListener('keydown',onKey)
  },[])

  function openRegister(comp:Competition|null){
    setDetail(null)
    setConfirmed(null)
    setRegTarget(comp||db.competitions[0]||null)
    setRegOpen(true)
  }

  function handleRegister(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const f=new FormData(e.currentTarget)
    const v=(k:string)=>String(f.get(k)||'').trim()
    const compId=v('compId')
    const comp=db.competitions.find(c=>c.id===compId)||regTarget
    if(!comp)return
    const teamId=genTeamId()
    const teamName=v('teamName')
    setDB(d=>({
      ...d,
      compRegs:[
        ...d.compRegs,
        {
          id:crypto.randomUUID(),
          teamId,
          compId:comp.id,
          compTitle:comp.title,
          teamName,
          leaderName:v('leaderName'),
          roll:v('roll'),
          email:v('email'),
          phone:v('phone'),
          members:v('members'),
          ts:Date.now()
        }
      ]
    }))
    setConfirmed({teamId,teamName,compTitle:comp.title})
    e.currentTarget.reset()
  }

  return (
    <motion.main className="ed-page" initial={{opacity:0}} animate={{opacity:1}}>
      {/* Editorial Header */}
      <header className="ed-head">
        <div>
          <Reveal immediate delay={0}><p className="eyebrow">Technical Conclave • Season 2026</p></Reveal>
          <Reveal immediate delay={0.07}><h1>Technical <em>Competitions</em></h1></Reveal>
          <Reveal immediate delay={0.14}><p className="lead">{db.info.competitions}</p></Reveal>
          <Reveal immediate delay={0.2}>
            <p className="ed-summary">
              {db.competitions.length} tracks · ₹{totalPool.toLocaleString('en-IN')} total prize pool · {db.compRegs.length} registered {db.compRegs.length===1?'team':'teams'}
            </p>
          </Reveal>
        </div>
        <div className="ed-head-actions">
          <button type="button" className="btn" onClick={()=>openRegister(null)}>
            Register a team
          </button>
        </div>
      </header>

      {/* Filters */}
      <section className="ed-section">
        <div className="ed-toolbar">
          <div className="ed-tabs" role="tablist" aria-label="Competition domains">
            {CATEGORIES.map(c=>(
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat===c}
                className={cat===c?'ed-tab on':'ed-tab'}
                onClick={()=>setCat(c)}
              >
                {c} <span>{counts[c]||0}</span>
              </button>
            ))}
          </div>

          <div className="ed-filters">
            <input
              type="search"
              className="ed-search"
              placeholder="Search challenges..."
              aria-label="Search competitions"
              value={query}
              onChange={e=>setQuery(e.target.value)}
            />
            <select
              className="ed-select"
              aria-label="Filter by mode"
              value={mode}
              onChange={e=>setMode(e.target.value as 'All'|'Hybrid'|'On-Campus'|'Online')}
            >
              {MODES.map(m=><option key={m} value={m}>{m==='All'?'All modes':m}</option>)}
            </select>
          </div>
        </div>

        {filtered.length?(
          <div className="ed-grid">
            {filtered.map(c=>(
              <article key={c.id} className="ed-card">
                <div>
                  <div className="ed-card-kicker">
                    <span>{c.category}</span>
                    <span>{c.mode}</span>
                  </div>
                  <h2>{c.title}</h2>
                  <p className="ed-subtitle">{c.subtitle}</p>
                  <p className="ed-desc">{c.summary}</p>
                </div>

                <div>
                  <div className="ed-card-meta">
                    <strong>{c.prize}</strong>
                    <span>{c.teamSize} · {c.rounds} rounds · Due {c.deadline}</span>
                  </div>
                  <div className="ed-card-actions">
                    <button type="button" className="ed-btn-sec" onClick={()=>setDetail(c)}>
                      Details
                    </button>
                    <button type="button" className="ed-btn-pri" onClick={()=>openRegister(c)}>
                      Register
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ):(
          <div className="ed-empty">
            <p>No competitions match those filters.</p>
            <button type="button" className="ed-btn-sec" onClick={()=>{setCat('All');setMode('All');setQuery('')}}>
              Show all competitions
            </button>
          </div>
        )}
      </section>

      {/* Common Questions */}
      <section className="ed-section ed-faq-section">
        <div className="ed-faq-intro">
          <Reveal delay={0}><p className="eyebrow">Before you enter</p></Reveal>
          <Reveal delay={0.07}><h2>Common questions</h2></Reveal>
          <Reveal delay={0.14}><p className="muted">Everything you need to know about team sizes, submissions, and certificates.</p></Reveal>
        </div>

        <div className="ed-faq-list">
          {FAQS.map((item,i)=>{
            const isOpen=openFaq===i
            return (
              <div key={item.q} className="ed-faq-item">
                <button
                  type="button"
                  className="ed-faq-q"
                  aria-expanded={isOpen}
                  onClick={()=>setOpenFaq(isOpen?null:i)}
                >
                  <span>{item.q}</span>
                  <span aria-hidden="true">{isOpen?'−':'+'}</span>
                </button>
                {isOpen&&<p className="ed-faq-a">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </section>

      {/* Details Modal */}
      {detail&&(
        <div className="ed-backdrop" role="dialog" aria-modal="true" aria-labelledby="ed-detail-title" onClick={()=>setDetail(null)}>
          <div className="ed-modal" onClick={e=>e.stopPropagation()}>
            <div className="ed-modal-head">
              <div>
                <p className="eyebrow">{detail.category} · {detail.mode}</p>
                <h2 id="ed-detail-title">{detail.title}</h2>
                <p className="ed-subtitle">{detail.subtitle}</p>
              </div>
              <button type="button" className="ed-close" aria-label="Close details" onClick={()=>setDetail(null)}>✕</button>
            </div>

            <div className="ed-modal-grid">
              <div className="ed-modal-main">
                <section>
                  <h3>Problem statement</h3>
                  <p>{detail.problem}</p>
                </section>
                <section>
                  <h3>Rounds &amp; submissions</h3>
                  <ul>{detail.deliverables.map(d=><li key={d}>{d}</li>)}</ul>
                </section>
                <section>
                  <h3>Rules &amp; judging</h3>
                  <ul>{detail.rules.map(r=><li key={r}>{r}</li>)}</ul>
                </section>
              </div>

              <aside className="ed-modal-side">
                <div className="ed-side-card">
                  <p className="eyebrow">Prizes</p>
                  <div className="ed-side-prize">{detail.prize}</div>
                  <ul>{detail.prizesSplit.map(p=><li key={p}>{p}</li>)}</ul>
                </div>
                <div className="ed-side-card">
                  <p className="eyebrow">Format</p>
                  <dl className="ed-side-dl">
                    <div><dt>Team size</dt><dd>{detail.teamSize}</dd></div>
                    <div><dt>Rounds</dt><dd>{detail.rounds} stages</dd></div>
                    <div><dt>Mode</dt><dd>{detail.mode}</dd></div>
                    <div><dt>Deadline</dt><dd>{detail.deadline}</dd></div>
                  </dl>
                </div>
                <button type="button" className="ed-btn-pri ed-full" onClick={()=>openRegister(detail)}>
                  Register for {detail.title}
                </button>
              </aside>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {regOpen&&(
        <div className="ed-backdrop" role="dialog" aria-modal="true" aria-labelledby="ed-reg-title" onClick={()=>setRegOpen(false)}>
          <div className="ed-modal ed-modal-narrow" onClick={e=>e.stopPropagation()}>
            <div className="ed-modal-head">
              <div>
                <p className="eyebrow">Team registration</p>
                <h2 id="ed-reg-title">{confirmed?'You are registered':'Register your team'}</h2>
              </div>
              <button type="button" className="ed-close" aria-label="Close registration" onClick={()=>setRegOpen(false)}>✕</button>
            </div>

            {confirmed?(
              <div className="ed-confirmed">
                <p><strong>{confirmed.teamName}</strong> is entered in <strong>{confirmed.compTitle}</strong>.</p>
                <div className="ed-id-box">
                  <span>Your Team ID</span>
                  <strong>{confirmed.teamId}</strong>
                </div>
                <p className="muted">Keep this Team ID for Round 1 submission and venue check-in.</p>
                <div className="ed-card-actions">
                  <button type="button" className="ed-btn-sec" onClick={()=>setConfirmed(null)}>Register another team</button>
                  <button type="button" className="ed-btn-pri" onClick={()=>setRegOpen(false)}>Done</button>
                </div>
              </div>
            ):(
              <form className="ed-form" onSubmit={handleRegister}>
                <label>
                  Competition
                  <select name="compId" defaultValue={regTarget?.id||db.competitions[0]?.id} required>
                    {db.competitions.map(c=>(
                      <option key={c.id} value={c.id}>{c.title} ({c.prize})</option>
                    ))}
                  </select>
                </label>
                <label>
                  Team name
                  <input name="teamName" placeholder="e.g., Team Horizon" required/>
                </label>
                <div className="ed-form-row">
                  <label>
                    Team leader
                    <input name="leaderName" required autoComplete="name"/>
                  </label>
                  <label>
                    Roll no. / ID
                    <input name="roll" required/>
                  </label>
                </div>
                <div className="ed-form-row">
                  <label>
                    Email
                    <input name="email" type="email" required autoComplete="email"/>
                  </label>
                  <label>
                    Phone
                    <input name="phone" type="tel" pattern="[0-9+ ]{10,14}" title="10 to 14 digits" required autoComplete="tel"/>
                  </label>
                </div>
                <label>
                  Other team members (optional)
                  <input name="members" placeholder="Comma-separated names"/>
                </label>
                <button className="ed-btn-pri ed-full" type="submit">Submit registration</button>
              </form>
            )}
          </div>
        </div>
      )}
    </motion.main>
  )
}
