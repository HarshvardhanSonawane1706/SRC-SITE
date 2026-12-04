import {FormEvent,useEffect,useMemo,useState} from 'react'
import {motion} from 'motion/react'
import {Item,setDB,useDB} from './store'

const FAQS:{sports:{q:string;a:string}[];jallosh:{q:string;a:string}[]}={
  sports:[
    {
      q:'Do I need to bring my institute ID card on match day?',
      a:'Yes. Every registered player must carry their valid Institute ID card during ground check-in 30 minutes prior to fixture kick-off.'
    },
    {
      q:'Can students from different departments form one team?',
      a:'Yes, unless a fixture is explicitly marked inter-department. Check the Explore modal for squad composition rules per sport.'
    },
    {
      q:'What happens if a match is delayed due to weather?',
      a:'Revised floodlit schedules and turf allocations are sent directly to registered team leaders via email and posted on the SRC notice desk.'
    },
    {
      q:'Are sports kits and equipment provided?',
      a:'Match balls, shuttlecocks, nets, chess boards, and timers are provided by SRC. Players must bring their own racquets, non-marking shoes, and personal protective gear.'
    }
  ],
  jallosh:[
    {
      q:'How do we submit audio tracks or stage scripts?',
      a:'Once registered, you will receive a confirmation email link to upload MP3 backing tracks, script synopses, or lighting cues at least 24 hours before Round 1.'
    },
    {
      q:'Can a participant perform in more than one Jallosh event?',
      a:'Yes, you may enter multiple categories provided your audition and finale call times do not clash.'
    },
    {
      q:'What technical gear is available on the Mainstage?',
      a:'Main Amphitheatre and Auditorium stages include wireless handheld/headset mics, stage monitors, drum kit, basic guitar/bass amps, and programmable DMX lighting.'
    },
    {
      q:'Are props and special effects allowed?',
      a:'Portable hand props are welcome. Open flames, pyrotechnics, water, confetti cannons, or anything that damages the stage floor are strictly prohibited.'
    }
  ]
}

export default function Event({kind}:{kind:'sports'|'jallosh'}){
  const db=useDB()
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
  const kicker=isSports?'SRC ATHLETICS • INTER-CAMPUS TOURNAMENT':'SRC CULTURAL FEST • STAGE & ARTS'
  const accentClass=isSports?'cmp-acc-amber':'cmp-acc-purple'
  const themeClass=isSports?'cmp-theme-sports':'cmp-theme-jallosh'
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
    items.forEach(i=>set.add(i.category||(isSports?'General Sport':'Showcase')))
    return ['All',...Array.from(set)]
  },[items,isSports])

  const counts=useMemo(()=>{
    const map:Record<string,number>={All:items.length}
    for(const i of items){
      const c=i.category||(isSports?'General Sport':'Showcase')
      map[c]=(map[c]||0)+1
    }
    return map
  },[items,isSports])

  const totalPool=useMemo(()=>items.reduce((s,i)=>s+(i.prizeValue||15000),0),[items])
  const regCount=useMemo(()=>db.regs.filter(r=>r.event===kind).length,[db.regs,kind])

  const filtered=useMemo(()=>{
    const q=query.trim().toLowerCase()
    return items.filter(i=>{
      const c=i.category||(isSports?'General Sport':'Showcase')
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
    <motion.main className={`cmp-page ${themeClass}`} initial={{opacity:0}} animate={{opacity:1}}>
      {/* Hero Banner */}
      <section className="cmp-hero">
        <div className="cmp-grid-bg" aria-hidden="true"/>
        <div className="cmp-orb cmp-orb-a" aria-hidden="true"/>
        <div className="cmp-orb cmp-orb-b" aria-hidden="true"/>

        <div className="cmp-hero-inner">
          <div className="cmp-kicker">
            <span className="cmp-dot"/>
            <span>{kicker}</span>
          </div>
          <h1>
            {title} <span className="cmp-glow">{titleAccent}</span>
          </h1>
          <p className="cmp-hero-lead">{db.info[kind]}</p>

          <div className="cmp-hero-actions">
            <a
              className="cmp-btn-primary"
              href="#evt-tracks"
              onClick={e=>{e.preventDefault();document.getElementById('evt-tracks')?.scrollIntoView({behavior:'smooth'})}}
            >
              {isSports?'Explore Sports':'Explore Lineup'}
            </a>
            <button type="button" className="cmp-btn-ghost" onClick={()=>openRegister(null)}>
              Quick Register
            </button>
          </div>

          <div className="cmp-stats" role="list" aria-label={`${title} highlights`}>
            <div className="cmp-stat" role="listitem">
              <span className="cmp-stat-val">₹{totalPool.toLocaleString('en-IN')}+</span>
              <span className="cmp-stat-lbl">Prize &amp; Trophy Pool</span>
            </div>
            <div className="cmp-stat" role="listitem">
              <span className="cmp-stat-val">{items.length}</span>
              <span className="cmp-stat-lbl">{isSports?'Active Sports':'Stage Events'}</span>
            </div>
            <div className="cmp-stat" role="listitem">
              <span className="cmp-stat-val">{Math.max(1,categories.length-1)}</span>
              <span className="cmp-stat-lbl">Categories</span>
            </div>
            <div className="cmp-stat" role="listitem">
              <span className="cmp-stat-val">{regCount}</span>
              <span className="cmp-stat-lbl">Registered Entries</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Photo Cards Grid */}
      <section id="evt-tracks" className="cmp-shell">
        <div className="cmp-controls">
          <div className="cmp-cats" role="tablist" aria-label="Event categories">
            {categories.map(c=>(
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
              placeholder={isSports?'Search sport, venue, or format...':'Search dance, music, drama...'}
              aria-label="Search events"
              value={query}
              onChange={e=>setQuery(e.target.value)}
            />
          </div>
        </div>

        {filtered.length?(
          <div className="cmp-grid">
            {filtered.map((item,idx)=>{
              const itemCat=item.category||(isSports?'General Sport':'Showcase')
              const itemVenue=item.venue||(isSports?'Main Campus Ground':'Main Auditorium')
              const itemPrize=item.prize||'Trophy & Merit'
              const itemSize=item.teamSize||'Squad / Solo'
              const itemRounds=item.rounds||2
              return (
                <motion.article
                  key={item.id}
                  className={`cmp-card evt-card ${accentClass}`}
                  initial={{opacity:0,y:14}}
                  animate={{opacity:1,y:0}}
                  transition={{duration:0.28,delay:Math.min(idx*0.04,0.24)}}
                >
                  <div className="evt-media">
                    {item.image?(
                      <img src={item.image} alt={`${item.name} — ${title}`} loading="lazy"/>
                    ):(
                      <div className="evt-media-fallback" aria-hidden="true">
                        <span>{item.name.slice(0,2).toUpperCase()}</span>
                      </div>
                    )}
                    <div className="evt-media-scrim" aria-hidden="true"/>
                    <div className="evt-media-badges">
                      <span className="cmp-cat-tag">{itemCat}</span>
                      <span className="cmp-mode-tag">{itemVenue}</span>
                    </div>
                  </div>

                  <div className="evt-card-content">
                    <div className="cmp-card-body">
                      <h2>{item.name}</h2>
                      <p className="cmp-subtitle">{item.subtitle||(isSports?'Championship Bracket':'Live Stage Showcase')}</p>
                      <p className="cmp-summary">{item.desc}</p>
                    </div>

                    <div className="cmp-meta-bar">
                      <div className="cmp-prize-pill">
                        <span>{isSports?'PRIZE POOL':'AWARD POOL'}</span>
                        <strong>{itemPrize}</strong>
                      </div>
                      <div className="cmp-meta-mini">
                        <span>{itemSize}</span>
                        <span>•</span>
                        <span>{itemRounds} Rounds</span>
                      </div>
                    </div>

                    <div className="cmp-card-actions">
                      <button type="button" className="cmp-btn-outline" onClick={()=>setDetail(item)}>
                        Explore
                      </button>
                      <button type="button" className="cmp-btn-fill" onClick={()=>openRegister(item)}>
                        Register
                      </button>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        ):(
          <div className="cmp-empty">
            <p>No {isSports?'sports':'events'} matched your filter.</p>
            <button type="button" className="cmp-btn-outline" onClick={()=>{setCat('All');setQuery('')}}>
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* 3-Step Pipeline */}
      <section className="cmp-shell cmp-pipeline-wrap">
        <div className="cmp-section-head">
          <span className="cmp-tag">HOW IT WORKS</span>
          <h2>{isSports?'From Registration to Match Day':'From Auditions to the Mainstage'}</h2>
        </div>
        <div className="cmp-pipeline">
          <div className="cmp-step">
            <span className="cmp-step-num">01</span>
            <h3>{isSports?'Lock Your Squad Entry':'Register Your Act'}</h3>
            <p>Choose your {isSports?'sport':'performance'}, submit participant details, and receive your instant <code>{prefix}</code> entry code.</p>
          </div>
          <div className="cmp-step">
            <span className="cmp-step-num">02</span>
            <h3>{isSports?'Fixtures & Ground Reporting':'Screening & Sound Check'}</h3>
            <p>{isSports?'Receive official match pools and turf timings by email; report 30 minutes early with your ID.':'Complete Round 1 screening and submit backing audio or script cues with the stage crew.'}</p>
          </div>
          <div className="cmp-step">
            <span className="cmp-step-num">03</span>
            <h3>{isSports?'Floodlit Finals & Trophies':'Spotlight Grand Finale'}</h3>
            <p>{isSports?'Battle through knockouts to claim the championship trophy, medals, and cash awards.':'Perform under full concert production in front of celebrity & faculty judges.'}</p>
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
          {FAQS[kind].map((f,i)=>{
            const isOpen=openFaq===i
            return (
              <div key={f.q} className={isOpen?'cmp-faq-item open':'cmp-faq-item'}>
                <button
                  type="button"
                  className="cmp-faq-q"
                  aria-expanded={isOpen}
                  onClick={()=>setOpenFaq(isOpen?null:i)}
                >
                  <span>{f.q}</span>
                  <span className="cmp-faq-icon" aria-hidden="true">{isOpen?'−':'+'}</span>
                </button>
                {isOpen&&<p className="cmp-faq-a">{f.a}</p>}
              </div>
            )
          })}
        </div>
      </section>

      {/* Explore Detail Modal */}
      {detail&&(
        <div className="cmp-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="evt-detail-title" onClick={()=>setDetail(null)}>
          <div className={`cmp-modal ${accentClass}`} onClick={e=>e.stopPropagation()}>
            <div className="cmp-modal-head">
              <div>
                <div className="cmp-badges">
                  <span className="cmp-cat-tag">{detail.category||(isSports?'Sport':'Showcase')}</span>
                  <span className="cmp-mode-tag">{detail.venue||'Main Campus'}</span>
                  {detail.deadline&&<span className="cmp-mode-tag">Deadline: {detail.deadline}</span>}
                </div>
                <h2 id="evt-detail-title">{detail.name}</h2>
                <p className="cmp-subtitle">{detail.subtitle||detail.desc}</p>
              </div>
              <button type="button" className="cmp-close" aria-label="Close details" onClick={()=>setDetail(null)}>✕</button>
            </div>

            {detail.image&&(
              <div className="evt-modal-banner">
                <img src={detail.image} alt={detail.name}/>
              </div>
            )}

            <div className="cmp-modal-grid">
              <div className="cmp-modal-main">
                <section>
                  <h3>Format &amp; Overview</h3>
                  <p>{detail.overview||detail.desc}</p>
                </section>
                <section>
                  <h3>Rules &amp; Guidelines</h3>
                  <ul>{(detail.rules||['Valid institute ID required for all participants','Schedule and reporting details will be sent via email']).map(r=><li key={r}>{r}</li>)}</ul>
                </section>
              </div>

              <aside className="cmp-modal-side">
                <div className="cmp-side-box">
                  <span className="cmp-tag">PRIZE BREAKDOWN</span>
                  <div className="cmp-side-prize">{detail.prize||'Trophy & Merit'}</div>
                  <ul>{(detail.prizesSplit||['1st Place: Winner Trophy + Award','2nd Place: Runner-up Medals']).map(p=><li key={p}>{p}</li>)}</ul>
                </div>
                <div className="cmp-side-box">
                  <span className="cmp-tag">EVENT SPECS</span>
                  <dl className="cmp-side-dl">
                    <div><dt>Participation</dt><dd>{detail.teamSize||'Solo / Team'}</dd></div>
                    <div><dt>Rounds</dt><dd>{detail.rounds||2} Stages</dd></div>
                    <div><dt>Venue</dt><dd>{detail.venue||'Campus Arena'}</dd></div>
                    <div><dt>Reg. Closes</dt><dd>{detail.deadline||'18 Dec 2026'}</dd></div>
                  </dl>
                </div>
                <button type="button" className="cmp-btn-fill cmp-full" onClick={()=>openRegister(detail)}>
                  Register for {detail.name}
                </button>
              </aside>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {regOpen&&(
        <div className="cmp-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="evt-reg-title" onClick={()=>setRegOpen(false)}>
          <div className={`cmp-modal cmp-modal-narrow ${accentClass}`} onClick={e=>e.stopPropagation()}>
            <div className="cmp-modal-head">
              <div>
                <span className="cmp-tag">{title.toUpperCase()} PORTAL</span>
                <h2 id="evt-reg-title">{confirmed?'Entry Confirmed':'Register Participant'}</h2>
              </div>
              <button type="button" className="cmp-close" aria-label="Close registration" onClick={()=>setRegOpen(false)}>✕</button>
            </div>

            {confirmed?(
              <div className="cmp-confirmed">
                <p><strong>{confirmed.name}</strong> is registered for <strong>{confirmed.item}</strong>.</p>
                <div className="cmp-team-id-box">
                  <span>YOUR ENTRY PASS ID</span>
                  <strong>{confirmed.passId}</strong>
                </div>
                <p className="muted">Our coordinating team will confirm fixture timings by email. You can also view entries in Admin.</p>
                <div className="cmp-card-actions">
                  <button type="button" className="cmp-btn-outline" onClick={()=>setConfirmed(null)}>Register Another</button>
                  <button type="button" className="cmp-btn-fill" onClick={()=>setRegOpen(false)}>Done</button>
                </div>
              </div>
            ):(
              <form className="cmp-reg-form" onSubmit={handleRegister}>
                <label>
                  Select {isSports?'Sport':'Event'}
                  <select name="itemId" defaultValue={regTarget?.id||items[0]?.id} required>
                    {items.map(i=><option key={i.id} value={i.id}>{i.name} — {i.desc}</option>)}
                  </select>
                </label>
                <label>
                  Full Name / Squad Captain
                  <input name="name" required autoComplete="name"/>
                </label>
                <label>
                  Roll Number or Class
                  <input name="roll" required/>
                </label>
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
                <button className="cmp-btn-fill cmp-full" type="submit">Confirm Registration</button>
              </form>
            )}
          </div>
        </div>
      )}
    </motion.main>
  )
}
