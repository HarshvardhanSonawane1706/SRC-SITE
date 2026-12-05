import {FormEvent,useEffect,useMemo,useState} from 'react'
import {motion,useReducedMotion} from 'motion/react'
import {Item,setDB,useDB} from './store'
import {Reveal} from './Reveal'

const EASE:[number,number,number,number]=[0.22,1,0.36,1]

const FAQS:{sports:{q:string;a:string}[];jallosh:{q:string;a:string}[]}={
  sports:[
    {
      q:'Do we need college ID cards on match day?',
      a:'Yes. Every player needs their valid student ID card when checking in 30 minutes before kick-off.'
    },
    {
      q:'Can students from different classes or departments play together?',
      a:'Yes, unless a tournament bracket is marked inter-department. Open the Details modal on any sport for team composition notes.'
    },
    {
      q:'What happens if weather interrupts a match?',
      a:'Updated evening schedules and court changes are emailed to team captains and posted at the SRC sports desk.'
    },
    {
      q:'What gear do we need to bring?',
      a:'Balls, shuttlecocks, nets, and chess boards are provided. Players should bring their own racquets, non-marking court shoes, and personal kits.'
    }
  ],
  jallosh:[
    {
      q:'Where do we send audio tracks or scripts?',
      a:'After registering, we email a submission link for MP3 backing tracks, scripts, and lighting cues at least a day before prelims.'
    },
    {
      q:'Can I take part in more than one Jallosh event?',
      a:'Yes, you are welcome to join multiple events as long as your stage call times do not overlap.'
    },
    {
      q:'What equipment is provided on stage?',
      a:'The amphitheatre and auditorium stages include mics, monitors, a standard drum kit, basic amps, and stage lighting.'
    },
    {
      q:'Are props allowed?',
      a:'Handheld props are fine. Open flames, water, confetti cannons, or anything that stains the stage floor are not permitted.'
    }
  ]
}

export default function Event({kind}:{kind:'sports'|'jallosh'}){
  const db=useDB()
  const reduce=useReducedMotion()
  const items=db[kind]
  const [cat,setCat]=useState('All')
  const [query,setQuery]=useState('')
  const [detail,setDetail]=useState<Item|null>(null)
  const [regTarget,setRegTarget]=useState<Item|null>(null)
  const [regOpen,setRegOpen]=useState(false)
  const [confirmed,setConfirmed]=useState<{passId:string;name:string;item:string}|null>(null)
  const [openFaq,setOpenFaq]=useState<number|null>(0)

  const isSports=kind==='sports'
  const title=isSports?'Sports Arena':'Jallosh'
  const titleAccent=isSports?'3.0':'2k26'
  const eyebrow=isSports?'Annual Athletics & Turf Meet':'Annual Cultural Festival'
  const prefix=isSports?'SRC-SA':'SRC-JL'

  useEffect(()=>{
    setCat('All')
    setQuery('')
    setDetail(null)
    setRegOpen(false)
    setConfirmed(null)
    setOpenFaq(0)
  },[kind])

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

  const categories=useMemo(()=>{
    const set=new Set<string>()
    items.forEach(i=>set.add(i.category||(isSports?'Sports':'Showcase')))
    return ['All',...Array.from(set)]
  },[items,isSports])

  const counts=useMemo(()=>{
    const map:Record<string,number>={All:items.length}
    for(const i of items){
      const c=i.category||(isSports?'Sports':'Showcase')
      map[c]=(map[c]||0)+1
    }
    return map
  },[items,isSports])

  const totalPool=useMemo(()=>items.reduce((s,i)=>s+(i.prizeValue||15000),0),[items])
  const regCount=useMemo(()=>db.regs.filter(r=>r.event===kind).length,[db.regs,kind])

  const filtered=useMemo(()=>{
    const q=query.trim().toLowerCase()
    return items.filter(i=>{
      const c=i.category||(isSports?'Sports':'Showcase')
      if(cat!=='All'&&c!==cat)return false
      if(!q)return true
      return (
        i.name.toLowerCase().includes(q)||
        i.desc.toLowerCase().includes(q)||
        (i.subtitle||'').toLowerCase().includes(q)||
        c.toLowerCase().includes(q)
      )
    })
  },[items,cat,query,isSports])

  function openRegister(item:Item|null){
    setDetail(null)
    setConfirmed(null)
    setRegTarget(item||items[0]||null)
    setRegOpen(true)
  }

  function handleRegister(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const f=new FormData(e.currentTarget)
    const v=(k:string)=>String(f.get(k)||'').trim()
    const itemId=v('itemId')
    const chosen=items.find(i=>i.id===itemId)||regTarget
    if(!chosen)return
    const passId=`${prefix}-${Math.floor(1000+Math.random()*9000)}`
    const participantName=v('name')
    setDB(d=>({
      ...d,
      regs:[
        ...d.regs,
        {
          id:crypto.randomUUID(),
          event:kind,
          item:chosen.name,
          name:participantName,
          roll:v('roll'),
          email:v('email'),
          phone:v('phone'),
          ts:Date.now()
        }
      ]
    }))
    setConfirmed({passId,name:participantName,item:chosen.name})
    e.currentTarget.reset()
  }

  return (
    <motion.main className="ed-page" initial={{opacity:0}} animate={{opacity:1}}>
      {/* Editorial Header */}
      <header className="ed-head">
        <div>
          <Reveal immediate delay={0}><p className="eyebrow">{eyebrow}</p></Reveal>
          <Reveal immediate delay={0.07}><h1>{title} <em>{titleAccent}</em></h1></Reveal>
          <Reveal immediate delay={0.14}><p className="lead">{db.info[kind]}</p></Reveal>
          <Reveal immediate delay={0.2}>
            <p className="ed-summary">
              {items.length} {isSports?'sports':'events'} · ₹{totalPool.toLocaleString('en-IN')} prize pool · {regCount} {regCount===1?'entry':'entries'} so far
            </p>
          </Reveal>
        </div>
        <div className="ed-head-actions">
          <button type="button" className="btn" onClick={()=>openRegister(null)}>
            {isSports?'Register for a sport':'Register an act'}
          </button>
        </div>
      </header>

      {/* Filter & Photo Grid */}
      <section className="ed-section">
        <div className="ed-toolbar">
          <div className="ed-tabs" role="tablist" aria-label="Categories">
            {categories.map(c=>(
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
              placeholder={isSports?'Search sports or venues...':'Search events...'}
              aria-label="Search events"
              value={query}
              onChange={e=>setQuery(e.target.value)}
            />
          </div>
        </div>

        {filtered.length?(
          <div className="ed-grid">
            {filtered.map((item,idx)=>{
              const itemCat=item.category||(isSports?'Sport':'Showcase')
              const itemVenue=item.venue||(isSports?'Main Ground':'Auditorium')
              const colDelay=(idx%3)*0.08
              return (
                <motion.article
                  key={`${kind}-${item.id}`}
                  className="ed-card ed-photo-card"
                  initial={reduce?undefined:{opacity:0,y:26}}
                  whileInView={{opacity:1,y:0}}
                  viewport={{once:true,amount:0.05}}
                  transition={{duration:0.55,delay:colDelay,ease:EASE}}
                >
                  <div className="ed-photo">
                    {item.image?(
                      <img src={item.image} alt={`${item.name} — ${title}`} loading="lazy"/>
                    ):(
                      <div className="ed-photo-fallback" aria-hidden="true">
                        <span>{item.name.slice(0,2)}</span>
                      </div>
                    )}
                  </div>

                  <div className="ed-photo-body">
                    <div>
                      <div className="ed-card-kicker">
                        <span>{itemCat}</span>
                        <span>{itemVenue}</span>
                      </div>
                      <h2>{item.name}</h2>
                      <p className="ed-subtitle">{item.subtitle||(isSports?'Tournament':'Stage event')}</p>
                      <p className="ed-desc">{item.desc}</p>
                    </div>

                    <div>
                      <div className="ed-card-meta">
                        <strong>{item.prize||'Trophy & Merit'}</strong>
                        <span>{item.teamSize||'Open'} · {item.rounds||2} rounds</span>
                      </div>
                      <div className="ed-card-actions">
                        <button type="button" className="ed-btn-sec" onClick={()=>setDetail(item)}>
                          Details
                        </button>
                        <button type="button" className="ed-btn-pri" onClick={()=>openRegister(item)}>
                          Register
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        ):(
          <div className="ed-empty">
            <p>No {isSports?'sports':'events'} match your search.</p>
            <button type="button" className="ed-btn-sec" onClick={()=>{setCat('All');setQuery('')}}>
              Show all
            </button>
          </div>
        )}
      </section>

      {/* Guidelines FAQ */}
      <section className="ed-section ed-faq-section">
        <div className="ed-faq-intro">
          <Reveal delay={0}><p className="eyebrow">Match &amp; Stage Notes</p></Reveal>
          <Reveal delay={0.07}><h2>Common questions</h2></Reveal>
          <Reveal delay={0.14}><p className="muted">Quick answers before you lock in your entry.</p></Reveal>
        </div>

        <div className="ed-faq-list">
          {FAQS[kind].map((f,i)=>{
            const isOpen=openFaq===i
            return (
              <div key={f.q} className="ed-faq-item">
                <button
                  type="button"
                  className="ed-faq-q"
                  aria-expanded={isOpen}
                  onClick={()=>setOpenFaq(isOpen?null:i)}
                >
                  <span>{f.q}</span>
                  <span aria-hidden="true">{isOpen?'−':'+'}</span>
                </button>
                {isOpen&&<p className="ed-faq-a">{f.a}</p>}
              </div>
            )
          })}
        </div>
      </section>

      {/* Details Modal */}
      {detail&&(
        <div className="ed-backdrop" role="dialog" aria-modal="true" aria-labelledby="ev-detail-title" onClick={()=>setDetail(null)}>
          <div className="ed-modal" onClick={e=>e.stopPropagation()}>
            <div className="ed-modal-head">
              <div>
                <p className="eyebrow">{detail.category||(isSports?'Sport':'Showcase')} · {detail.venue||'Campus'}</p>
                <h2 id="ev-detail-title">{detail.name}</h2>
                <p className="ed-subtitle">{detail.subtitle||detail.desc}</p>
              </div>
              <button type="button" className="ed-close" aria-label="Close details" onClick={()=>setDetail(null)}>✕</button>
            </div>

            {detail.image&&(
              <div className="ed-modal-banner">
                <img src={detail.image} alt={detail.name}/>
              </div>
            )}

            <div className="ed-modal-grid">
              <div className="ed-modal-main">
                <section>
                  <h3>Format &amp; overview</h3>
                  <p>{detail.overview||detail.desc}</p>
                </section>
                <section>
                  <h3>Rules &amp; guidelines</h3>
                  <ul>{(detail.rules||['Valid student ID required on event day','Reporting timings will be shared via email']).map(r=><li key={r}>{r}</li>)}</ul>
                </section>
              </div>

              <aside className="ed-modal-side">
                <div className="ed-side-card">
                  <p className="eyebrow">Prizes</p>
                  <div className="ed-side-prize">{detail.prize||'Trophy & Merit'}</div>
                  <ul>{(detail.prizesSplit||['Winners: Trophy & Award','Runners-up: Medals']).map(p=><li key={p}>{p}</li>)}</ul>
                </div>
                <div className="ed-side-card">
                  <p className="eyebrow">Schedule &amp; venue</p>
                  <dl className="ed-side-dl">
                    <div><dt>Squad / format</dt><dd>{detail.teamSize||'Solo / Team'}</dd></div>
                    <div><dt>Rounds</dt><dd>{detail.rounds||2} stages</dd></div>
                    <div><dt>Venue</dt><dd>{detail.venue||'Main Campus'}</dd></div>
                    <div><dt>Closes</dt><dd>{detail.deadline||'18 Dec 2026'}</dd></div>
                  </dl>
                </div>
                <button type="button" className="ed-btn-pri ed-full" onClick={()=>openRegister(detail)}>
                  Register for {detail.name}
                </button>
              </aside>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {regOpen&&(
        <div className="ed-backdrop" role="dialog" aria-modal="true" aria-labelledby="ev-reg-title" onClick={()=>setRegOpen(false)}>
          <div className="ed-modal ed-modal-narrow" onClick={e=>e.stopPropagation()}>
            <div className="ed-modal-head">
              <div>
                <p className="eyebrow">{title} {titleAccent}</p>
                <h2 id="ev-reg-title">{confirmed?'Entry confirmed':'Register participant'}</h2>
              </div>
              <button type="button" className="ed-close" aria-label="Close registration" onClick={()=>setRegOpen(false)}>✕</button>
            </div>

            {confirmed?(
              <div className="ed-confirmed">
                <p><strong>{confirmed.name}</strong> is registered for <strong>{confirmed.item}</strong>.</p>
                <div className="ed-id-box">
                  <span>Entry pass code</span>
                  <strong>{confirmed.passId}</strong>
                </div>
                <p className="muted">Our coordinators will send reporting timings by email.</p>
                <div className="ed-card-actions">
                  <button type="button" className="ed-btn-sec" onClick={()=>setConfirmed(null)}>Register another</button>
                  <button type="button" className="ed-btn-pri" onClick={()=>setRegOpen(false)}>Done</button>
                </div>
              </div>
            ):(
              <form className="ed-form" onSubmit={handleRegister}>
                <label>
                  {isSports?'Sport':'Event'}
                  <select name="itemId" defaultValue={regTarget?.id||items[0]?.id} required>
                    {items.map(i=><option key={i.id} value={i.id}>{i.name} — {i.desc}</option>)}
                  </select>
                </label>
                <label>
                  Full name / captain
                  <input name="name" required autoComplete="name"/>
                </label>
                <label>
                  Roll number or class
                  <input name="roll" required/>
                </label>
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
                <button className="ed-btn-pri ed-full" type="submit">Confirm registration</button>
              </form>
            )}
          </div>
        </div>
      )}
    </motion.main>
  )
}
