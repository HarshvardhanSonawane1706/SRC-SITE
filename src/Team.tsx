import {motion} from 'motion/react'
import {useDB} from './store'

export default function Team(){
  const {team}=useDB()
  return (
    <motion.main className="cmp-page cmp-theme-team" initial={{opacity:0}} animate={{opacity:1}}>
      <section className="cmp-hero cmp-hero-compact">
        <div className="cmp-grid-bg" aria-hidden="true"/>
        <div className="cmp-orb cmp-orb-a" aria-hidden="true"/>
        <div className="cmp-hero-inner">
          <div className="cmp-kicker"><span className="cmp-dot"/>STUDENTS&apos; REPRESENTATIVE COUNCIL</div>
          <h1>Team <span className="cmp-glow">SRC</span></h1>
          <p className="cmp-hero-lead">The elected student office-bearers, conveners, and operations leads organizing campus governance, Sports Arena 3.0, Jallosh 2k26, and Technical Competitions.</p>
        </div>
      </section>

      <section className="cmp-shell">
        {!team.length?(
          <div className="cmp-empty">
            <p>No council members added yet. Add members and photos from the Admin panel.</p>
            <a className="cmp-btn-outline" href="#/admin">Open Admin Panel</a>
          </div>
        ):(
          <div className="team-grid">
            {team.map((m,idx)=>(
              <motion.figure
                key={m.id}
                className="team-card"
                initial={{opacity:0,y:12}}
                animate={{opacity:1,y:0}}
                transition={{duration:0.25,delay:Math.min(idx*0.04,0.2)}}
              >
                <div className="team-photo">
                  {m.photo?<img src={m.photo} alt={m.name} loading="lazy"/>:<div className="team-ph">{m.name.split(' ').map(s=>s[0]).join('').slice(0,2)}</div>}
                </div>
                <figcaption className="team-cap">
                  <span className="team-role">{m.post}</span>
                  <strong>{m.name}</strong>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}
      </section>
    </motion.main>
  )
}
