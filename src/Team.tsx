import {motion} from 'motion/react'
import {useDB} from './store'
import {Reveal} from './Reveal'

export default function Team(){
  const {team}=useDB()
  return (
    <motion.main className="ed-page" initial={{opacity:0}} animate={{opacity:1}}>
      <header className="ed-head">
        <div>
          <Reveal immediate delay={0}><p className="eyebrow">Students&apos; Representative Council</p></Reveal>
          <Reveal immediate delay={0.07}><h1>Team <em>SRC</em></h1></Reveal>
          <Reveal immediate delay={0.14}><p className="lead">The elected student secretaries and coordinators organizing campus governance, sports, cultural nights, and technical challenges.</p></Reveal>
        </div>
      </header>

      <section className="ed-section">
        {!team.length?(
          <div className="ed-empty">
            <p>No council members added yet. Add members from the Admin panel.</p>
            <a className="ed-btn-sec" href="#/admin">Open Admin</a>
          </div>
        ):(
          <div className="team-grid">
            {team.map(m=>(
              <figure key={m.id} className="team-card">
                <div className="team-photo">
                  {m.photo?(
                    <img src={m.photo} alt={m.name} loading="lazy"/>
                  ):(
                    <div className="team-ph">{m.name.split(' ').map(s=>s[0]).join('').slice(0,2)}</div>
                  )}
                </div>
                <figcaption className="team-cap">
                  <span className="team-role">{m.post}</span>
                  <strong>{m.name}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    </motion.main>
  )
}
