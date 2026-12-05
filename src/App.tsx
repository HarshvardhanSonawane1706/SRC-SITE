import {useEffect,useState} from 'react'
import Home from './Home'
import Event from './Event'
import Competitions from './Competitions'
import Team from './Team'
import Admin from './Admin'

const links:[string,string][]=[
  ['/','Home'],
  ['/competitions','Competitions'],
  ['/sports','Sports Arena'],
  ['/jallosh','Jallosh'],
  ['/team','Team SRC']
]

export default function App(){
  const get=()=>location.hash.replace('#','')||'/'
  const [r,setR]=useState(get())
  const [menuOpen,setMenuOpen]=useState(false)

  useEffect(()=>{
    const onHash=()=>{setR(get());setMenuOpen(false);scrollTo(0,0)}
    const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenuOpen(false)}
    addEventListener('hashchange',onHash)
    addEventListener('keydown',onKey)
    return()=>{
      removeEventListener('hashchange',onHash)
      removeEventListener('keydown',onKey)
    }
  },[])

  return <>
    <header className="nav">
      <a className="brand" href="#/" onClick={()=>setMenuOpen(false)}>
        JIT <span>SRC</span>
      </a>

      <nav id="primary-nav" aria-label="Primary" className={menuOpen?'open':undefined}>
        {links.map(([p,l])=>(
          <a
            key={p}
            href={'#'+p}
            aria-current={r===p?'page':undefined}
            onClick={()=>setMenuOpen(false)}
          >
            {l}
          </a>
        ))}
      </nav>

      <a className="nav-cta" href="#/competitions">Register</a>

      <button
        type="button"
        className="nav-toggle"
        aria-label={menuOpen?'Close navigation menu':'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-nav"
        onClick={()=>setMenuOpen(o=>!o)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          {menuOpen?(
            <path d="M6 6l12 12M18 6L6 18"/>
          ):(
            <path d="M4 7h16M4 12h16M4 17h16"/>
          )}
        </svg>
      </button>
    </header>

    {menuOpen&&<div className="nav-backdrop" aria-hidden="true" onClick={()=>setMenuOpen(false)}/>}

    {r==='/'&&<Home/>}
    {r==='/competitions'&&<Competitions/>}
    {r==='/sports'&&<Event kind="sports"/>}
    {r==='/jallosh'&&<Event kind="jallosh"/>}
    {r==='/team'&&<Team/>}
    {r==='/admin'&&<Admin/>}

    {r!=='/'&&<footer className="foot">
      <div className="foot-inner">
        <div>
          <strong>Students&apos; Representative Council</strong>
          <span className="muted"> — Jhulelal Institute of Technology</span>
        </div>
        <div className="foot-links">
          <a href="#/">Home</a>
          <a href="#/competitions">Competitions</a>
          <a href="#/sports">Sports Arena</a>
          <a href="#/jallosh">Jallosh</a>
          <a href="#/team">Team</a>
          <a href="#/admin">Admin</a>
        </div>
      </div>
    </footer>}
  </>
}
