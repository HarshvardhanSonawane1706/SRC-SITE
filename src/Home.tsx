import {FormEvent,useLayoutEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {motion,useReducedMotion} from 'motion/react'
import {setDB,useDB} from './store'
import {Reveal} from './Reveal'

gsap.registerPlugin(ScrollTrigger)

const EASE:[number,number,number,number]=[0.22,1,0.36,1]

const MARQUEE_PRIMARY:[string,boolean][]=[
  ['Student Voice',false],
  ['Sports Arena 3.0',true],
  ['Campus Leadership',false],
  ['Jallosh 2k26',true],
  ['Technical Conclave',false],
  ['Floodlit Finals',true],
  ['Stage & Theatre',false],
  ['Teamwork',true]
]

const MARQUEE_SECONDARY:[string,boolean][]=[
  ['Jhulelal Institute of Technology',false],
  ['Elected Student Body',true],
  ['Office of the Dean Student Affairs',false],
  ['Season 2026',true],
  ['Fair Play & Craft',false],
  ['Campus Community',true]
]

const MANIFESTO='Every tournament on the turf, every play under auditorium lights, and every engineering build in the lab begins with students stepping forward to shape campus life together.'

export default function Home(){
  const root=useRef<HTMLDivElement>(null)
  const manifestoRef=useRef<HTMLParagraphElement>(null)
  const ruleRef=useRef<HTMLDivElement>(null)
  const db=useDB()
  const reduce=useReducedMotion()
  const [sentBy,setSentBy]=useState('')

  function submitProposal(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const f=new FormData(e.currentTarget)
    const v=(k:string)=>String(f.get(k)||'').trim()
    const name=v('name')
    setDB(d=>({
      ...d,
      proposals:[
        ...d.proposals,
        {id:crypto.randomUUID(),topic:v('topic'),name,message:v('message'),ts:Date.now()}
      ]
    }))
    setSentBy(name)
    e.currentTarget.reset()
  }

  useLayoutEffect(()=>{
    if(reduce)return
    const ctx=gsap.context(()=>{
      if(manifestoRef.current){
        const words=manifestoRef.current.querySelectorAll('.mf-word')
        gsap.fromTo(
          words,
          {opacity:0.18,y:6},
          {
            opacity:1,
            y:0,
            stagger:0.06,
            ease:'none',
            scrollTrigger:{
              trigger:manifestoRef.current,
              start:'top 82%',
              end:'bottom 45%',
              scrub:true
            }
          }
        )
      }
      if(ruleRef.current){
        gsap.fromTo(
          ruleRef.current,
          {scaleX:0},
          {
            scaleX:1,
            ease:'power2.out',
            scrollTrigger:{
              trigger:ruleRef.current,
              start:'top 86%',
              end:'top 45%',
              scrub:true
            }
          }
        )
      }
    },root)
    return()=>ctx.revert()
  },[reduce])

  const totalEvents=db.competitions.length+db.sports.length+db.jallosh.length
  const manifestoWords=MANIFESTO.split(' ')

  return (
    <main ref={root} className="hm-page">
      {/* Editorial Full-Width Hero */}
      <section className="hm-hero">
        <div className="hm-dateline">
          <span>Jhulelal Institute of Technology</span>
          <span>Students&apos; Representative Council</span>
          <span>Season 2026</span>
        </div>

        <h1 className="hm-title">
          <Reveal immediate delay={0}><span>Students&apos;</span></Reveal>
          <Reveal immediate delay={0.09}><span><em>Representative</em> Council</span></Reveal>
        </h1>

        <div className="hm-hero-grid">
          <div className="hm-hero-copy">
            <Reveal immediate delay={0.18}><p className="lead">{db.intro}</p></Reveal>
            <motion.div
              className="home-cta-row"
              initial={reduce?undefined:{opacity:0,y:14}}
              animate={{opacity:1,y:0}}
              transition={{duration:0.65,delay:0.26,ease:EASE}}
            >
              <a className="btn" href="#/competitions">Explore Competitions</a>
              <a className="btn-ghost" href="#/sports">Sports Arena 3.0</a>
              <a className="btn-ghost" href="#/jallosh">Jallosh 2k26</a>
            </motion.div>
          </div>

          <motion.aside
            className="ed-card hm-index-card"
            initial={reduce?undefined:{opacity:0,y:20}}
            animate={{opacity:1,y:0}}
            transition={{duration:0.75,delay:0.22,ease:EASE}}
          >
            <p className="eyebrow">Campus Directory</p>
            <dl className="hm-index-list">
              <div>
                <dt>Annual Fests</dt>
                <dd>03 Portals</dd>
              </div>
              <div>
                <dt>Active Tracks &amp; Events</dt>
                <dd>{totalEvents} Open</dd>
              </div>
              <div>
                <dt>Governance</dt>
                <dd>Student-Led</dd>
              </div>
              <div>
                <dt>Oversight</dt>
                <dd>Dean Student Affairs</dd>
              </div>
            </dl>
          </motion.aside>
        </div>
      </section>

      {/* Rolling Horizontal SRC Marquee 1 */}
      <section className="hm-marquee-wrap" aria-label="SRC Highlights">
        <div className="hm-marquee">
          <div className="hm-marquee-track">
            {MARQUEE_PRIMARY.map(([word,italic],i)=>(
              <span key={`a-${i}`} className={italic?'hm-mq-it':'hm-mq-sans'}>
                {word} <i aria-hidden="true">·</i>
              </span>
            ))}
          </div>
          <div className="hm-marquee-track" aria-hidden="true">
            {MARQUEE_PRIMARY.map(([word,italic],i)=>(
              <span key={`b-${i}`} className={italic?'hm-mq-it':'hm-mq-sans'}>
                {word} <i>·</i>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Three Annual Fests — Staggered Floating Cards */}
      <section className="hm-section">
        <div className="hm-section-head">
          <Reveal delay={0}><p className="eyebrow">Annual Programs</p></Reveal>
          <Reveal delay={0.07}><h2>Three fests across <em>one campus</em></h2></Reveal>
          <Reveal delay={0.14}><p className="muted">Choose where you want to participate this semester—from engineering challenges to floodlit grounds and stage nights.</p></Reveal>
        </div>

        <div className="hm-fests-grid">
          {[
            {
              num:'01',
              title:'Technical Competitions',
              count:`${db.competitions.length} tracks`,
              desc:'AI security, combat robotics, drone sprints, smart grids, quant trading, and campus innovation challenges.',
              href:'#/competitions',
              cta:'Open competitions'
            },
            {
              num:'02',
              title:'Sports Arena 3.0',
              count:`${db.sports.length} sports`,
              desc:'Floodlit cricket, 7-a-side football, indoor volleyball, mat kabaddi, badminton, table tennis, chess, and track.',
              href:'#/sports',
              cta:'Enter sports arena'
            },
            {
              num:'03',
              title:'Jallosh 2k26',
              count:`${db.jallosh.length} events`,
              desc:'Choreography battles, solo & duet vocals, stage drama, themed runway walks, stand-up sets, and live bands.',
              href:'#/jallosh',
              cta:'Explore Jallosh'
            }
          ].map((fest,idx)=>(
            <motion.a
              key={fest.num}
              href={fest.href}
              className="ed-card hm-fest-card"
              initial={reduce?undefined:{opacity:0,y:28}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true,amount:0.2}}
              transition={{duration:0.65,delay:idx*0.1,ease:EASE}}
            >
              <div>
                <div className="ed-card-kicker">
                  <span>{fest.num}</span>
                  <span>{fest.count}</span>
                </div>
                <h3>{fest.title}</h3>
                <p className="ed-desc">{fest.desc}</p>
              </div>
              <span className="hm-fest-link">{fest.cta} →</span>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Scroll-Scrubbed Word Reveal Manifesto */}
      <section className="hm-manifesto-band">
        <Reveal delay={0}><p className="eyebrow">Council Ethos</p></Reveal>
        <p ref={manifestoRef} className="hm-manifesto">
          {manifestoWords.map((w,i)=>(
            <span key={i} className="mf-word">{w} </span>
          ))}
        </p>
      </section>

      {/* Council Pillars — Sticky Intro + Cascading Framed Cards */}
      <section className="hm-section hm-pillars-split">
        <div className="hm-sticky-col">
          <Reveal delay={0}><p className="eyebrow">How It Works</p></Reveal>
          <Reveal delay={0.07}><h2>Built by students, <em>backed</em> by the institute</h2></Reveal>
          <Reveal delay={0.14}>
            <p className="muted">Every bracket, stage cue, and technical review is coordinated by elected student secretaries alongside faculty advisors.</p>
          </Reveal>

          <ol className="hm-how-steps">
            <li>
              <span>01</span>
              <div>
                <strong>Choose an arena &amp; check rules</strong>
                <p>Browse track problem statements, match formats, and stage timings before entering.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Register &amp; save your pass ID</strong>
                <p>Submit your team or solo details to generate an instant verification code.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Report on campus &amp; compete</strong>
                <p>Fixtures, Round 1 reviews, and reporting slots arrive straight to your inbox.</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="hm-pillars-grid">
          {[
            {
              num:'01',
              tag:'Base',
              title:'Students First',
              body:'Ideas, rulebooks, registrations, and day-of-event operations begin with elected student representatives.',
              scope:'Proposals · Volunteer Desk · Check-in'
            },
            {
              num:'02',
              tag:'Support',
              title:'Faculty & DSA',
              body:'Guidance, campus ground permissions, safety oversight, and steady administrative backing.',
              scope:'Approvals · Venues · Safety'
            },
            {
              num:'03',
              tag:'Stage',
              title:'Cultural Desk',
              body:'Sound, lighting cues, auditions, and rehearsal schedules managed for Jallosh performers.',
              scope:'Sound · DMX Lighting · Backstage'
            },
            {
              num:'04',
              tag:'Field & Lab',
              title:'Sports & Tech Leads',
              body:'Fair fixtures, qualified referees, hardware safety checks, and transparent jury scoring.',
              scope:'Fixtures · Referees · Juries'
            }
          ].map((p,idx)=>(
            <motion.div
              key={p.tag}
              className="ed-card hm-pillar-card"
              initial={reduce?undefined:{opacity:0,y:24}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true,amount:0.2}}
              transition={{duration:0.6,delay:idx*0.08,ease:EASE}}
            >
              <div>
                <div className="hm-pillar-head">
                  <span className="hm-pillar-tag">{p.tag}</span>
                  <span className="hm-pillar-num" aria-hidden="true">{p.num}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
              <span className="hm-pillar-scope">{p.scope}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Counter-Rolling Secondary Marquee */}
      <section className="hm-marquee-wrap hm-marquee-alt" aria-label="Campus Spirit">
        <div className="hm-marquee hm-marquee-reverse">
          <div className="hm-marquee-track">
            {MARQUEE_SECONDARY.map(([word,italic],i)=>(
              <span key={`c-${i}`} className={italic?'hm-mq-it':'hm-mq-sans'}>
                {word} <i aria-hidden="true">·</i>
              </span>
            ))}
          </div>
          <div className="hm-marquee-track" aria-hidden="true">
            {MARQUEE_SECONDARY.map(([word,italic],i)=>(
              <span key={`d-${i}`} className={italic?'hm-mq-it':'hm-mq-sans'}>
                {word} <i>·</i>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Season 2026 Calendar with Scroll-Drawn Rule */}
      <section className="hm-section">
        <div className="hm-section-head">
          <Reveal delay={0}><p className="eyebrow">2026 Calendar</p></Reveal>
          <Reveal delay={0.07}><h2>From sign-up to <em>finals week</em></h2></Reveal>
        </div>

        <div className="hm-cal-rail">
          <div ref={ruleRef} className="hm-cal-progress" aria-hidden="true"/>
        </div>

        <div className="hm-cal-grid">
          {[
            {
              when:'December',
              title:'Registrations Open',
              body:'Pick your sport, stage act, or technical challenge online and save your confirmation code.'
            },
            {
              when:'Early January',
              title:'Prelims, Abstracts & Fixtures',
              body:'Match brackets, Round 1 technical reviews, and stage rehearsal slots are shared by email.'
            },
            {
              when:'Late January',
              title:'Finals & Mainstage Nights',
              body:'Evening finals on the turf, live engineering demos, and Jallosh performances in the amphitheatre.'
            }
          ].map((step,idx)=>(
            <motion.div
              key={step.when}
              className="ed-card hm-cal-card"
              initial={reduce?undefined:{opacity:0,y:22}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true,amount:0.2}}
              transition={{duration:0.6,delay:idx*0.1,ease:EASE}}
            >
              <span className="tl-when">{step.when}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Student Body Executive Showcase & Footer */}
      <section className="hm-section">
        <div className="hm-body-head">
          <div>
            <Reveal delay={0}><p className="eyebrow">Student Body</p></Reveal>
            <Reveal delay={0.07}><h2>Meet the people <em>behind</em> the council</h2></Reveal>
            <Reveal delay={0.14}>
              <p className="lead">Elected student secretaries and committee heads running governance, fixtures, stage production, and campus events.</p>
            </Reveal>
          </div>
          <div className="home-cta-row">
            <a className="btn" href="#/team">Full Team Directory</a>
            <a className="btn-ghost" href="#/admin">Admin Panel</a>
          </div>
        </div>

        <div className="hm-council-grid">
          {db.team.slice(0,6).map((m,idx)=>{
            const initials=m.name.split(' ').map(s=>s[0]).join('').slice(0,2)
            const duties=[
              'Council Operations & DSA Liaison',
              'Technical Conclave & Juries',
              'Grounds, Fixtures & Referees',
              'Mainstage & Performing Arts',
              'Grants, Prizes & Partner Desk',
              'Editorial, Design & Media'
            ]
            return (
              <motion.a
                key={m.id}
                href="#/team"
                className="ed-card hm-member-card"
                initial={reduce?undefined:{opacity:0,y:22}}
                whileInView={{opacity:1,y:0}}
                viewport={{once:true,amount:0.2}}
                transition={{duration:0.58,delay:idx*0.06,ease:EASE}}
              >
                <div className="hm-member-top">
                  <div className="hm-avatar">
                    {m.photo?<img src={m.photo} alt={m.name} loading="lazy"/>:<span>{initials}</span>}
                  </div>
                  <span className="hm-seat-num">{String(idx+1).padStart(2,'0')}</span>
                </div>
                <div>
                  <span className="hm-pillar-tag">{m.post}</span>
                  <h3>{m.name}</h3>
                  <p className="hm-member-duty">{duties[idx%duties.length]}</p>
                </div>
              </motion.a>
            )
          })}
        </div>

        <div className="ed-card hm-desk-card">
          <div className="hm-desk-info">
            <p className="eyebrow">Open Door • Student Helpdesk</p>
            <h3>Have an idea or need <em>a hand?</em></h3>
            <p className="muted">Pitch a new campus workshop, sign up to volunteer backstage, raise a student issue, or ask about fixtures and rulebooks.</p>
          </div>

          <form className="hm-desk-form" onSubmit={submitProposal}>
            {sentBy&&(
              <p className="ok" role="status" style={{margin:0}}>
                Received — thank you, {sentBy}. Your note is queued for the SRC desk.
              </p>
            )}
            <div className="ed-form-row">
              <label>
                Topic
                <select name="topic" defaultValue="New Event Idea">
                  <option value="New Event Idea">New Event Idea</option>
                  <option value="Student Issues">Student Issues</option>
                  <option value="Volunteer Sign-up">Volunteer Sign-up</option>
                  <option value="Sports / Stage Query">Sports / Stage Query</option>
                  <option value="Campus Feedback">Campus Feedback</option>
                </select>
              </label>
              <label>
                Your Name
                <input name="name" placeholder="Full name" required/>
              </label>
            </div>
            <label>
              Message or Proposal
              <textarea name="message" rows={3} placeholder="Share your idea, club request, or question for the council..." required/>
            </label>
            <button type="submit" className="btn">Send to SRC Desk</button>
          </form>
        </div>

        <footer className="home-footer">
          <div>
            <strong>Students&apos; Representative Council</strong>
            <p className="muted">Jhulelal Institute of Technology • Office of the Dean Student Affairs</p>
          </div>
          <div className="home-footer-links">
            <a href="#/competitions">Competitions</a>
            <a href="#/sports">Sports Arena</a>
            <a href="#/jallosh">Jallosh</a>
            <a href="#/team">Team</a>
            <a href="#/admin">Admin</a>
          </div>
        </footer>
      </section>
    </main>
  )
}
