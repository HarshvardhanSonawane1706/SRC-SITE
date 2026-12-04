import {useEffect,useState} from 'react'
import Home from './Home'
import Event from './Event'
import Competitions from './Competitions'
import Team from './Team'
import Admin from './Admin'
const links:[string,string][]=[['/','Home'],['/competitions','Competitions'],['/sports','Sports Arena'],['/jallosh','Jallosh'],['/team','Team SRC']]
export default function App(){
  const get=()=>location.hash.replace('#','')||'/',[r,setR]=useState(get())
  useEffect(()=>{const f=()=>{setR(get());scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
  return <>
    <header className="nav">
      <a className="brand" href="#/"><span className="brand-dot" aria-hidden="true"/>SRC</a>
      <nav aria-label="Primary">{links.map(([p,l])=><a key={p} href={'#'+p} aria-current={r===p?'page':undefined}>{l}</a>)}</nav>
      <a className="nav-cta" href="#/competitions">Register</a>
    </header>
    {r==='/'&&<Home/>}{r==='/competitions'&&<Competitions/>}{r==='/sports'&&<Event kind="sports"/>}{r==='/jallosh'&&<Event kind="jallosh"/>}{r==='/team'&&<Team/>}{r==='/admin'&&<Admin/>}
    {r!=='/'&&<footer className="foot">
      <div className="foot-inner">
        <div><strong>Students&apos; Representative Council</strong><span className="muted"> • Office of the Dean Student Affairs</span></div>
        <div className="foot-links"><a href="#/">Home</a><a href="#/competitions">Competitions</a><a href="#/sports">Sports Arena</a><a href="#/jallosh">Jallosh</a><a href="#/team">Team</a><a href="#/admin">Admin</a></div>
      </div>
    </footer>}
  </>
}
