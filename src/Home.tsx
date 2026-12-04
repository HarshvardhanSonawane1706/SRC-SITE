import {lazy,Suspense,useLayoutEffect,useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {motion} from 'motion/react'
import {progress} from './progress'
import {useDB} from './store'

gsap.registerPlugin(ScrollTrigger)
const Scene=lazy(()=>import('./Scene'))

const Fallback=()=>(
  <div style={{display:'grid',placeItems:'center',height:'100%',padding:'18vh 2.5rem'}}>
    <div style={{display:'grid',gap:'0.85rem',placeItems:'center',maxWidth:'18rem'}}>
      <img src="images/src-crest.png" alt="Jhulelal Institute of Technology — Students' Representative Council" style={{width:'100%',height:'auto',filter:'drop-shadow(0 18px 32px rgba(0,0,0,0.6))'}}/>
      <img src="images/src-motto.png" alt="शौर्यं तेजो धृतिर्दाक्ष्यं" style={{width:'94%',height:'auto'}}/>
    </div>
  </div>
)

function hasGL(){
  try{
    const c=document.createElement('canvas')
    return !!(c.getContext('webgl2')||c.getContext('webgl'))
  }catch{
    return false
  }
}

export default function Home(){
  const root=useRef<HTMLDivElement>(null)
  const db=useDB()
  const gl=hasGL()

  useLayoutEffect(()=>{
    const st=ScrollTrigger.create({
      trigger:root.current,
      start:'top top',
      end:'bottom bottom',
      scrub:true,
      onUpdate:s=>{progress.v=s.progress}
    })
    return()=>{st.kill();progress.v=0}
  },[])

  const totalEvents=db.competitions.length+db.sports.length+db.jallosh.length

  return (
    <div ref={root} className="story">
      <div className="story-bg" aria-hidden="true"/>
      <div className="stage" aria-hidden="true">
        {gl?<Suspense fallback={null}><Scene/></Suspense>:<Fallback/>}
      </div>

      {/* Beat 1: Hero */}
      <section className="beat">
        <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.85}}>
          <div className="home-kicker"><span className="home-kdot"/>STUDENTS&apos; REPRESENTATIVE COUNCIL</div>
          <h1>Where Campus Ideas Become <span className="home-accent">Arenas.</span></h1>
          <p className="lead">{db.intro}</p>

          <div className="home-metrics">
            <div className="home-metric"><strong>3</strong><span>Flagship Fests</span></div>
            <div className="home-metric"><strong>{totalEvents}+</strong><span>Events &amp; Tracks</span></div>
            <div className="home-metric"><strong>2026</strong><span>Season Open</span></div>
          </div>

          <div className="home-cta-row">
            <a className="btn" href="#/competitions">Explore Competitions</a>
            <a className="btn-ghost" href="#/sports">Sports Arena 3.0</a>
            <a className="btn-ghost" href="#/jallosh">Jallosh 2k26</a>
          </div>
          <p className="home-scroll-hint">Scroll to inspect the SRC Crest &amp; campus arenas ↓</p>
        </motion.div>
      </section>

      {/* Beat 2: Three Arenas */}
      <section className="beat">
        <div>
          <span className="home-section-tag">THREE ARENAS • ONE CAMPUS</span>
          <h2>Choose Your Stage</h2>
          <p className="muted">From high-stakes robotics and AI challenges to floodlit turf battles and mainstage cultural showcases.</p>

          <div className="home-arenas">
            <a className="home-arena-card acc-cyan" href="#/competitions">
              <div className="home-arena-head">
                <strong>Technical Competitions</strong>
                <span>{db.competitions.length} Tracks</span>
              </div>
              <p>AI security, combat robotics, drones, smart grids, quant trading, and campus innovation challenges.</p>
              <em>Open Portal →</em>
            </a>

            <a className="home-arena-card acc-amber" href="#/sports">
              <div className="home-arena-head">
                <strong>Sports Arena 3.0</strong>
                <span>{db.sports.length} Sports</span>
              </div>
              <p>Floodlit cricket, football, kabaddi, indoor court showdowns, chess, and 100m track sprints.</p>
              <em>Open Arena →</em>
            </a>

            <a className="home-arena-card acc-purple" href="#/jallosh">
              <div className="home-arena-head">
                <strong>Jallosh 2k26</strong>
                <span>{db.jallosh.length} Showcases</span>
              </div>
              <p>Choreography, solo &amp; duet vocals, stage drama, themed ramp walk, stand-up, and live bands.</p>
              <em>Open Stage →</em>
            </a>
          </div>
        </div>
      </section>

      <div className="home-glide-gap" aria-hidden="true"/>

      {/* Beat 3: Exploded Crest Anatomy */}
      <section className="beat beat-right">
        <div>
          <span className="home-section-tag">COUNCIL ARCHITECTURE</span>
          <h2>The Parts of a Thriving Campus</h2>
          <p className="muted">As you scroll, the SRC Orbital Crest separates into the four pillars that hold institute life together.</p>

          <div className="home-pillars">
            <div className="home-pillar">
              <span className="home-pillar-num">01 · BASE</span>
              <h3>Students First</h3>
              <p>Every tournament, hack, and cultural night starts with students proposing something bolder.</p>
            </div>
            <div className="home-pillar">
              <span className="home-pillar-num">02 · SPIRE</span>
              <h3>Staff, Parents &amp; Governance</h3>
              <p>Institutional mentorship, transparent scheduling, and Dean Student Affairs backing keep execution steady.</p>
            </div>
            <div className="home-pillar">
              <span className="home-pillar-num">03 · CHALICE</span>
              <h3>Culture &amp; Expression</h3>
              <p>Jallosh unites music, theatre, fashion, and storytelling under volunteer-driven production.</p>
            </div>
            <div className="home-pillar">
              <span className="home-pillar-num">04 · CROWN</span>
              <h3>Sport &amp; Technical Mastery</h3>
              <p>Squads representing departments and colleges across courts, arenas, and engineering labs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Beat 4: Season Milestones & Holistic Growth */}
      <section className="beat beat-right">
        <div>
          <span className="home-section-tag">HOLISTIC GROWTH • DSA PARTNERSHIP</span>
          <h2>Season 2026 Roadmap</h2>
          <p>The Office of the Dean Student Affairs backs co-curricular life because leadership, teamwork, and craft are forged outside the lecture hall.</p>

          <ol className="home-timeline">
            <li>
              <span>PHASE 01 • DEC 2026</span>
              <strong>Squad &amp; Entry Registrations</strong>
              <p>Pick your sport, cultural showcase, or technical track online and generate an instant verification ID.</p>
            </li>
            <li>
              <span>PHASE 02 • EARLY JAN</span>
              <strong>Qualifiers, Abstracts &amp; Fixtures</strong>
              <p>League fixtures, Round 1 technical screenings, and stage audition slots go live by email.</p>
            </li>
            <li>
              <span>PHASE 03 • FINALE WEEK</span>
              <strong>Championships &amp; Cultural Nights</strong>
              <p>Floodlit finals, mainstage showcases, and prize distribution ceremonies across campus.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* Beat 5: Team SRC & Footer */}
      <section className="beat beat-right">
        <div>
          <span className="home-section-tag">STUDENT LEADERSHIP</span>
          <h2>Meet the People Behind It</h2>
          <p className="lead">From ground operations and technical juries to stage lighting and participant support, SRC is powered by elected student representatives.</p>

          <div className="home-cta-row">
            <a className="btn" href="#/team">Meet Team SRC</a>
            <a className="btn-ghost" href="#/admin">Council Admin</a>
          </div>

          <footer className="home-footer">
            <div>
              <strong>Students&apos; Representative Council</strong>
              <p className="muted">Office of the Dean Student Affairs • Season 2026</p>
            </div>
            <div className="home-footer-links">
              <a href="#/competitions">Competitions</a>
              <a href="#/sports">Sports Arena</a>
              <a href="#/jallosh">Jallosh</a>
              <a href="#/team">Team</a>
              <a href="#/admin">Admin</a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  )
}
