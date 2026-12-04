import {FormEvent,useEffect,useMemo,useState} from 'react'
import {motion} from 'motion/react'
import {CompCategory,Competition,setDB,useDB} from './store'

const CATEGORIES:('All'|CompCategory)[]=['All','AI & Tech','Robotics','Engineering','Fintech & Coding','Innovation']
const MODES:('All'|'Hybrid'|'On-Campus'|'Online')[]=['All','Hybrid','On-Campus','Online']

const FAQS=[
  {
    q:'Who is eligible to participate in these competitions?',
    a:'All students currently enrolled in a recognized undergraduate, postgraduate, or diploma program with a valid institutional ID card are eligible. Cross-college and interdisciplinary teams are welcome unless restricted in a specific rulebook.'
  },
  {
    q:'How does Team ID generation work?',
    a:'As soon as your team leader submits the registration form, a unique Team ID (for example SRC-TF-4821) is generated immediately. Keep this ID handy for Round 1 abstract submissions, hardware check-ins, and finale verification.'
  },
  {
    q:'Can one student register for multiple tracks?',
    a:'Yes, you may participate in multiple competitions as long as your finale time slots do not overlap. However, you cannot be part of two different teams within the same competition.'
  },
  {
    q:'How are cash prizes and certificates disbursed?',
    a:'Winning teams receive cash awards via bank transfer (NEFT) after completing post-event verification and submitting bank details within the stipulated window. All Round 2 finalists receive merit certificates.'
  }
]

function TrackGlyph({cat}:{cat:CompCategory}){
  if(cat==='AI & Tech'){
    return <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="7" y="7" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6"/>
      <rect x="12" y="12" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M12 3v4M20 3v4M12 25v4M20 25v4M3 12h4M3 20h4M25 12h4M25 20h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  }
  if(cat==='Robotics'){
    return <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 3"/>
      <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M16 2v4M16 26v4M2 16h4M26 16h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  }
  if(cat==='Engineering'){
    return <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3l11 6.5v13L16 29 5 22.5v-13L16 3z" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M16 10l5.5 3.2v6.6L16 23l-5.5-3.2v-6.6L16 10z" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  }
  if(cat==='Fintech & Coding'){
    return <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 23l6.5-7 5 4L26 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M21 9h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 27h22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity=".5"/>
    </svg>
  }
  return <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M16 3v5M16 24v5M5 16H3M29 16h-2M7.8 7.8l3.2 3.2M21 21l3.2 3.2M24.2 7.8L21 11M11 21l-3.2 3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1.6"/>
  </svg>
}

function genTeamId(){
  const code=Math.floor(1000+Math.random()*9000)
  return `SRC-TF-${code}`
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
    <motion.main className="cmp-page" initial={{opacity:0}} animate={{opacity:1}}>
      {/* Futuristic Hero Section */}
      <section className="cmp-hero">
        <div className="cmp-grid-bg" aria-hidden="true"/>
        <div className="cmp-orb cmp-orb-a" aria-hidden="true"/>
        <div className="cmp-orb cmp-orb-b" aria-hidden="true"/>

        <div className="cmp-hero-inner">
          <div className="cmp-kicker">
            <span className="cmp-dot"/>
            <span>SRC TECHNICAL CONCLAVE • 2026 EDITION</span>
          </div>
          <h1>
            BUILD. COMPETE. <span className="cmp-glow">DOMINATE.</span>
          </h1>
          <p className="cmp-hero-lead">{db.info.competitions}</p>

          <div className="cmp-hero-actions">
            <a className="cmp-btn-primary" href="#cmp-tracks" onClick={e=>{e.preventDefault();document.getElementById('cmp-tracks')?.scrollIntoView({behavior:'smooth'})}}>
              Explore Challenges
            </a>
            <button type="button" className="cmp-btn-ghost" onClick={()=>openRegister(null)}>
              Quick Register
            </button>
          </div>

          <div className="cmp-stats" role="list" aria-label="Competition highlights">
            <div className="cmp-stat" role="listitem">
              <span className="cmp-stat-val">₹{totalPool.toLocaleString('en-IN')}+</span>
              <span className="cmp-stat-lbl">Total Prize Pool</span>
            </div>
            <div className="cmp-stat" role="listitem">
              <span className="cmp-stat-val">{db.competitions.length}</span>
              <span className="cmp-stat-lbl">Active Challenges</span>
            </div>
            <div className="cmp-stat" role="listitem">
              <span className="cmp-stat-val">5</span>
              <span className="cmp-stat-lbl">Tech Domains</span>
            </div>
            <div className="cmp-stat" role="listitem">
              <span className="cmp-stat-val">{db.compRegs.length}</span>
              <span className="cmp-stat-lbl">Registered Squads</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Grid Section */}
      <section id="cmp-tracks" className="cmp-shell">
        <div className="cmp-controls">
          <div className="cmp-cats" role="tablist" aria-label="Competition domains">
            {CATEGORIES.map(c=>(
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat===c}
                className={cat===c?'cmp-chip on':'cmp-chip'}
                onClick={()=>setCat(c)}
              >
                <span>{c}</span>
                <small>{counts[c]||0}</small>
              </button>
            ))}
          </div>

          <div className="cmp-filters-right">
            <input
              type="search"
              className="cmp-search"
              placeholder="Search tracks, tech, or keywords..."
              aria-label="Search competitions"
              value={query}
              onChange={e=>setQuery(e.target.value)}
            />
            <select
              className="cmp-mode-select"
              aria-label="Filter by competition mode"
              value={mode}
              onChange={e=>setMode(e.target.value as 'All'|'Hybrid'|'On-Campus'|'Online')}
            >
              {MODES.map(m=><option key={m} value={m}>{m==='All'?'All Modes':m}</option>)}
            </select>
          </div>
        </div>

        {filtered.length?(
          <div className="cmp-grid">
            {filtered.map((c,idx)=>(
              <motion.article
                key={c.id}
                className={`cmp-card cmp-acc-${c.accent}`}
                initial={{opacity:0,y:14}}
                animate={{opacity:1,y:0}}
                transition={{duration:0.28,delay:Math.min(idx*0.04,0.24)}}
              >
                <div className="cmp-card-top">
                  <div className="cmp-glyph"><TrackGlyph cat={c.category}/></div>
                  <div className="cmp-badges">
                    <span className="cmp-cat-tag">{c.category}</span>
                    <span className="cmp-mode-tag">{c.mode}</span>
                  </div>
                </div>

                <div className="cmp-card-body">
                  <h2>{c.title}</h2>
                  <p className="cmp-subtitle">{c.subtitle}</p>
                  <p className="cmp-summary">{c.summary}</p>
                </div>

                <div className="cmp-meta-bar">
                  <div className="cmp-prize-pill">
                    <span>PRIZE POOL</span>
                    <strong>{c.prize}</strong>
                  </div>
                  <div className="cmp-meta-mini">
                    <span>{c.teamSize}</span>
                    <span>•</span>
                    <span>{c.rounds} Rounds</span>
                  </div>
                </div>

                <div className="cmp-card-actions">
                  <button type="button" className="cmp-btn-outline" onClick={()=>setDetail(c)}>
                    Explore
                  </button>
                  <button type="button" className="cmp-btn-fill" onClick={()=>openRegister(c)}>
                    Register
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        ):(
          <div className="cmp-empty">
            <p>No competitions matched your current filter.</p>
            <button type="button" className="cmp-btn-outline" onClick={()=>{setCat('All');setMode('All');setQuery('')}}>
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* 3-Step Pipeline */}
      <section className="cmp-shell cmp-pipeline-wrap">
        <div className="cmp-section-head">
          <span className="cmp-tag">HOW IT WORKS</span>
          <h2>From Registration to the Finale</h2>
        </div>
        <div className="cmp-pipeline">
          <div className="cmp-step">
            <span className="cmp-step-num">01</span>
            <h3>Assemble Squad &amp; Claim Team ID</h3>
            <p>Pick your track, register your team online, and receive a unique <code>SRC-TF</code> Team ID instantly.</p>
          </div>
          <div className="cmp-step">
            <span className="cmp-step-num">02</span>
            <h3>Round 1 Screening</h3>
            <p>Submit your architecture whitepaper, CAD files, or working repository before the track deadline.</p>
          </div>
          <div className="cmp-step">
            <span className="cmp-step-num">03</span>
            <h3>Live On-Campus Finale</h3>
            <p>Shortlisted squads pitch, race, or battle live in front of industry judges for cash prizes and grants.</p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="cmp-shell cmp-faq-wrap">
        <div className="cmp-section-head">
          <span className="cmp-tag">GUIDELINES</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="cmp-faq-list">
          {FAQS.map((item,i)=>{
            const isOpen=openFaq===i
            return (
              <div key={item.q} className={isOpen?'cmp-faq-item open':'cmp-faq-item'}>
                <button
                  type="button"
                  className="cmp-faq-q"
                  aria-expanded={isOpen}
                  onClick={()=>setOpenFaq(isOpen?null:i)}
                >
                  <span>{item.q}</span>
                  <span className="cmp-faq-icon" aria-hidden="true">{isOpen?'−':'+'}</span>
                </button>
                {isOpen&&<p className="cmp-faq-a">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </section>

      {/* Explore Detail Modal */}
      {detail&&(
        <div className="cmp-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cmp-detail-title" onClick={()=>setDetail(null)}>
          <div className={`cmp-modal cmp-acc-${detail.accent}`} onClick={e=>e.stopPropagation()}>
            <div className="cmp-modal-head">
              <div>
                <div className="cmp-badges">
                  <span className="cmp-cat-tag">{detail.category}</span>
                  <span className="cmp-mode-tag">{detail.mode}</span>
                  <span className="cmp-mode-tag">Deadline: {detail.deadline}</span>
                </div>
                <h2 id="cmp-detail-title">{detail.title}</h2>
                <p className="cmp-subtitle">{detail.subtitle}</p>
              </div>
              <button type="button" className="cmp-close" aria-label="Close details" onClick={()=>setDetail(null)}>✕</button>
            </div>

            <div className="cmp-modal-grid">
              <div className="cmp-modal-main">
                <section>
                  <h3>Problem Statement</h3>
                  <p>{detail.problem}</p>
                </section>
                <section>
                  <h3>Rounds &amp; Deliverables</h3>
                  <ul>{detail.deliverables.map(d=><li key={d}>{d}</li>)}</ul>
                </section>
                <section>
                  <h3>Rules &amp; Evaluation</h3>
                  <ul>{detail.rules.map(r=><li key={r}>{r}</li>)}</ul>
                </section>
              </div>

              <aside className="cmp-modal-side">
                <div className="cmp-side-box">
                  <span className="cmp-tag">PRIZE BREAKDOWN</span>
                  <div className="cmp-side-prize">{detail.prize}</div>
                  <ul>{detail.prizesSplit.map(p=><li key={p}>{p}</li>)}</ul>
                </div>
                <div className="cmp-side-box">
                  <span className="cmp-tag">FORMAT</span>
                  <dl className="cmp-side-dl">
                    <div><dt>Team Size</dt><dd>{detail.teamSize}</dd></div>
                    <div><dt>Rounds</dt><dd>{detail.rounds} Stages</dd></div>
                    <div><dt>Mode</dt><dd>{detail.mode}</dd></div>
                    <div><dt>Reg. Closes</dt><dd>{detail.deadline}</dd></div>
                  </dl>
                </div>
                <button type="button" className="cmp-btn-fill cmp-full" onClick={()=>openRegister(detail)}>
                  Register for {detail.title}
                </button>
              </aside>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {regOpen&&(
        <div className="cmp-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cmp-reg-title" onClick={()=>setRegOpen(false)}>
          <div className="cmp-modal cmp-modal-narrow" onClick={e=>e.stopPropagation()}>
            <div className="cmp-modal-head">
              <div>
                <span className="cmp-tag">SQUAD PORTAL</span>
                <h2 id="cmp-reg-title">{confirmed?'Registration Confirmed':'Register Your Squad'}</h2>
              </div>
              <button type="button" className="cmp-close" aria-label="Close registration" onClick={()=>setRegOpen(false)}>✕</button>
            </div>

            {confirmed?(
              <div className="cmp-confirmed">
                <p>Team <strong>{confirmed.teamName}</strong> is locked in for <strong>{confirmed.compTitle}</strong>.</p>
                <div className="cmp-team-id-box">
                  <span>YOUR OFFICIAL TEAM ID</span>
                  <strong>{confirmed.teamId}</strong>
                </div>
                <p className="muted">Save this Team ID for Round 1 submissions and on-campus verification. You can view all registrations in the Admin panel.</p>
                <div className="cmp-card-actions">
                  <button type="button" className="cmp-btn-outline" onClick={()=>setConfirmed(null)}>Register Another Team</button>
                  <button type="button" className="cmp-btn-fill" onClick={()=>setRegOpen(false)}>Done</button>
                </div>
              </div>
            ):(
              <form className="cmp-reg-form" onSubmit={handleRegister}>
                <label>
                  Competition Track
                  <select name="compId" defaultValue={regTarget?.id||db.competitions[0]?.id} required>
                    {db.competitions.map(c=>(
                      <option key={c.id} value={c.id}>{c.title} ({c.prize})</option>
                    ))}
                  </select>
                </label>
                <label>
                  Team Name
                  <input name="teamName" placeholder="e.g., CyberHawks" required/>
                </label>
                <div className="cmp-form-row">
                  <label>
                    Team Leader Name
                    <input name="leaderName" required autoComplete="name"/>
                  </label>
                  <label>
                    Roll No / Institute ID
                    <input name="roll" required/>
                  </label>
                </div>
                <div className="cmp-form-row">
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
                  Additional Team Members (optional)
                  <input name="members" placeholder="Comma-separated names, e.g., Aarav Shah, Diya Rao"/>
                </label>
                <button className="cmp-btn-fill cmp-full" type="submit">Generate Team ID &amp; Register</button>
              </form>
            )}
          </div>
        </div>
      )}
    </motion.main>
  )
}
