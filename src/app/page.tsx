import Experience from './Experience'
const profile={"@context":"https://schema.org","@type":"Person","name":"Arunod Manohara","sameAs":["https://github.com/arunodmanoharaofficial","https://www.linkedin.com/in/arunod-manohara-7613b6230/"],"knowsAbout":["Web development","Cybersecurity","Electronics"]}
export default function Page(){return <>
<script type='application/ld+json' dangerouslySetInnerHTML={{__html:JSON.stringify(profile)}}/>
<svg width="0" height="0" style={{position:"absolute"}} aria-hidden="true"><defs><path id="am" pathLength="1" d="M186 138 C126 129 71 91 38 136 C-2 195 61 225 98 156 C129 99 140 30 181 30 C219 30 186 119 194 172 C204 241 243 119 266 76 C307 0 288 156 317 151 C343 148 363 37 400 39 C432 41 418 113 424 196"/></defs></svg>
<div className="studio" aria-hidden="true"><div className="grid"></div></div>
<header><a href="#home" className="brand"><svg viewBox="0 0 460 230"><use href="#am"/></svg>Arunod Manohara</a>
<nav aria-label="Main"><a href="#home" aria-current="location">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#playlist">Playlist</a><a href="#contact">Contact</a></nav></header>
<div id="model" aria-hidden="true"><canvas></canvas><svg viewBox="0 0 460 230"><use href="#am"/></svg></div>
<main>
<section id="home">
<div className="intro"><div className="tag">Sri Lanka</div><h1>Arunod<br/>Manohara</h1>
<p>Web Developer &amp; Cybersecurity Student</p>
<div className="actions"><a className="button" href="#projects">View projects <span>↓</span></a><a href="mailto:contact@arunod.us?subject=Resume%20request">Request résumé ↗</a></div></div>
<div id="slot"></div></section>
<section id="about">
<img className="portrait" src="/v411/portrait.webp" loading="lazy" width="699" height="613" decoding="async" alt="Illustrated profile of Arunod Manohara with Dev and Cyber badges"/>
<div className="bio"><div className="tag">About me</div><h2>Hi, I’m Arunod.</h2>
<p>I build websites, study cybersecurity and experiment with connected hardware in Sri Lanka.</p>
<ol><li>Web development</li><li>Cybersecurity</li><li>Electronics &amp; IoT</li></ol></div></section>
<section id="projects"><div className="work"><h2>Selected projects</h2><div className="cards">
<button data-id="0"><span className="visual"></span><span>TrackerOS <em>↗</em></span><small>ESP32-C3 &nbsp; / &nbsp; GPS &nbsp; / &nbsp; IoT</small></button>
<button data-id="1"><span className="visual"></span><span>Secure VPN Orchestrator <em>↗</em></span><small>Python &nbsp; / &nbsp; Docker &nbsp; / &nbsp; WireGuard</small></button></div></div></section>
<section id="playlist">
<div className="record" aria-hidden="true"><div className="label"><svg viewBox="0 0 460 230"><use href="#am"/></svg></div></div>
<div className="music"><div className="tag">My playlist</div><h2>Sri Lankan<br/>Sounds</h2>
<div className="actions"><a className="button" href="https://open.spotify.com/playlist/0JPOU2cabJD7ebgLceMKgL" target="_blank" rel="noopener">Open in Spotify ↗</a><a href="https://open.spotify.com/user/31o6pgalotkdzvbczitx56mghigi" target="_blank" rel="noopener">My profile ↗</a></div></div></section>
<section id="contact"><div><div className="tag">Contact</div><h2>Let’s<br/>connect.</h2>
<a className="email" href="mailto:contact@arunod.us">contact@arunod.us ↗</a>
<div className="actions"><a className="button" href="mailto:contact@arunod.us">Email me ↗</a><a href="https://github.com/arunodmanoharaofficial">GitHub ↗</a><a href="https://www.linkedin.com/in/arunod-manohara-7613b6230/">LinkedIn ↗</a></div></div>
<svg className="sign" viewBox="0 0 460 230" aria-hidden="true"><use href="#am"/></svg></section>
</main>
<footer><span><b>01</b> / 05</span><a id="next" href="#about">Scroll to explore ↓</a></footer>
<dialog aria-labelledby="title"><form method="dialog"><button aria-label="Close">×</button></form><div className="tag" id="category"></div><h2 id="title"></h2><p id="summary"></p><small id="stack"></small><div id="tracker"><canvas id="device" width="900" height="500" aria-label="Conceptual GPS tracker in four layers"></canvas>
<div className="sliders"><label>Rotate<input type="range" id="angle" min="-180" max="180" defaultValue="-28"/></label><label>Explode<input type="range" id="spread" min="0" max="100" defaultValue="78"/></label></div></div>
<div id="vpn"><div className="halo"></div><svg viewBox="0 0 130 140" aria-label="WireGuard shield"><path d="M65 7Q95 24 117 24V64Q115 105 65 132Q13 105 13 64V24Q35 24 65 7Z" fill="#16e7ad24"/><rect x="45" y="60" width="40" height="32" rx="4"/><path d="M53 60V51A12 12 0 0 1 77 51V60M65 74V81"/></svg></div>
</dialog><div className="cursor" aria-hidden="true"></div>
<Experience/></>}