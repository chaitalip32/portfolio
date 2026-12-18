import React,{useState,useRef,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {motion,AnimatePresence,useScroll,useSpring,MotionConfig} from 'framer-motion';
import {profile as me,projects,education,certifications as certs} from './data.js';
import './styles.css';

const go=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
const Ext=({href,children,solid})=><a className={'btn'+(solid?' solid':'')} href={href} target="_blank" rel="noreferrer">{children}</a>;
const words="Hi, I’m Chaitali. Let me tell you how I learned to build things.".split(' ');

function Journey(){
  const ref=useRef(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start center','end center']});
  const scaleY=useSpring(scrollYProgress,{stiffness:90,damping:24});
  return <div className="path" ref={ref}><motion.i style={{scaleY}}/>
    {education.map(([year,title,place,score])=><motion.article key={title} initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
      <b>{year}</b><h3>{title}</h3><p>{place}</p><span className="score">{score}</span></motion.article>)}
  </div>;
}

function Projects(){
  const [cat,setCat]=useState('All');
  const list=projects.filter(p=>cat==='All'||p.cat===cat);
  return <>
    <div className="filters">{['All',...new Set(projects.map(p=>p.cat))].map(c=><button key={c} aria-pressed={c===cat} onClick={()=>setCat(c)}>{c}</button>)}</div>
    <motion.div layout className="grid"><AnimatePresence mode="popLayout">{list.map(p=>
      <motion.article layout key={p.name} className="card" initial={{opacity:0,y:70}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} exit={{opacity:0}} whileHover={{y:-6}}>
        <div className="art" style={{background:`linear-gradient(135deg,${p.c[0]},${p.c[1]})`}} role="img" aria-label={`Illustration for ${p.name}`}>
          <div className="win"><u/><u/><u/><span>{p.icon}</span></div></div>
        <div className="body"><h3>{p.name}</h3><p>{p.text}</p>{p.date&&<p>{p.date}</p>}{p.points&&<ol>{p.points.map(x=><li key={x}>{x}</li>)}</ol>}
          <ul>{p.tech.map(t=><li key={t}>{t}</li>)}</ul>
          <div className="row">{p.url&&<Ext href={p.url}>GitHub Repository</Ext>}{p.live&&<Ext solid href={p.live}>Live Demo</Ext>}</div></div>
      </motion.article>)}</AnimatePresence></motion.div></>;
}


function CurrentProject() {
  const features = [
    'User registration, login and JWT authentication',
    'Product catalog and product variant management',
    'Shopping cart and quantity management',
    'Order placement and order management',
    'User profile and address management',
    'REST API development and database integration'
  ];

  const technologies = [
    'Python',
    'Django',
    'Django REST Framework',
    'PostgreSQL',
    'React.js',
    'JWT',
    'REST APIs'
  ];

  return (
    <motion.div className="glass current-project" {...rise}>
      <div className="project-heading">
        <div>
          <span className="status">● In Progress</span>
          <h3>E-commerce Platform</h3>
        </div>
        <span className="project-icon">🛒</span>
      </div>

      <p>
        Developing a full-stack e-commerce application
        with secure authentication, product management,
        shopping cart functionality and order processing.
      </p>

      <h4>Key Features</h4>
      <ul>
        {features.map(feature => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <h4>Technologies Used</h4>
      <ul className="tech-list">
        {technologies.map(tech => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <p className="project-note">
        Currently under development.
      </p>
    </motion.div>
  );
}


function Contact(){
  const [note,setNote]=useState('');
  const send=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
    if(!me.email)return setNote('This form isn’t connected yet. Please reach me through GitHub.');
    location.href=`mailto:${me.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\n${f.name} (${f.email})`)}`;
    setNote('Your email app should open with the message ready to send.');};
  return <div className="contact"><div>
    <h2>Say hello</h2>
    {/* <p>If my journey sounds like a fit for your team, I’d love to hear from you.</p> */}
    {me.email&&<p><a href={'mailto:'+me.email}>{me.email}</a></p>}{me.phone&&<p><a href={'tel:'+me.phone.replace(/ /g,'')}>{me.phone}</a></p>}{me.location&&<p>{me.location}</p>}
    <div className="row"><Ext href={me.github}>GitHub</Ext>{me.linkedin&&<Ext href={me.linkedin}>Connect on LinkedIn</Ext>}</div></div>
    <form onSubmit={send}>
      {[['name','Name','text'],['email','Email','email'],['subject','Subject','text']].map(([n,l,t])=><label key={n}>{l}<input name={n} type={t} required/></label>)}
      <label>Message<textarea name="message" rows="4" required/></label>
      <button className="btn solid">Send message</button><p role="status">{note}</p></form></div>;
}

const rise={initial:{opacity:0,y:60},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.2},transition:{duration:.7}};
const Title=({children})=><motion.h2 initial={{opacity:0,x:-80}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.7}}>{children}</motion.h2>;
const about=[
['Who I am','I finished my MCA in 2026, after a B.Sc. in IT, and interned as a .NET developer at nGauge. I like turning everyday problems into software people can use.'],
['What I’ve worked with','.NET web apps, the MERN stack and Python tools.'],
['What I care about','Clear workflows, such as a leave request that moves smoothly from employee to HR.'],
['Where I’ve applied it','Privacy checks, legal help, expense tracking and alumni networking.']];
const stack=[['Programming languages',['Python','JavaScript','C#','Java']],['Frontend',['React.js','HTML','CSS','Bootstrap']],['Backend',['Django','ASP.NET','Node.js','Express.js']],['Databases',['PostgreSQL','SQL Server','MySQL']],['Tools',['Git','GitHub','Postman','Visual Studio','VS Code']],['Other',['Power BI','Tableau','AWS S3','AWS EC2']]];
const work=['Developed backend and web application features with C# and ASP.NET, improving functionality and user experience.','Optimized SQL Server stored procedures, improving query performance and efficiency.','Performed manual testing to validate application functionality and identify defects.', 'Debugged and resolved application issues, increasing system stability.','Built responsive UI components with Bootstrap for cross-device compatibility.','Collaborated with team members to deliver features on time.'];

function App(){
  const [intro,setIntro]=useState(true);
  useEffect(()=>{const t=setTimeout(()=>setIntro(false),1600);return()=>clearTimeout(t)},[]);
  return <MotionConfig reducedMotion="user">
    <AnimatePresence>{intro&&<motion.div className="intro" exit={{y:'-100%'}} transition={{duration:.7,ease:'easeInOut'}}>
      <motion.b initial={{letterSpacing:'.5em',opacity:0}} animate={{letterSpacing:'.04em',opacity:1}} transition={{duration:1.1}}>CHAITALI</motion.b></motion.div>}</AnimatePresence>
    <div className="bg" aria-hidden="true"><i/><i/><i/></div>
    <nav><strong>CP</strong><div>{[['about','About'],['projects','Work'],['experience','Experience'],['current-project','Current-Project'],['skills','Skills'],['education','Education'],['contact','Contact']].map(([id,l])=><button key={id} onClick={()=>go(id)}>{l}</button>)}</div></nav>
    {!intro&&<header>
     <p>Hi, I’m</p>

<h1>
  {me.name.split(' ').map((w,i)=>
    <motion.span
      key={w}
      initial={{y:'110%',opacity:0}}
      animate={{y:0,opacity:1}}
      transition={{delay:i*.2,duration:.8}}
    >
      {w}
    </motion.span>
  )}
</h1>

<motion.p
  initial={{opacity:0}}
  animate={{opacity:1}}
  transition={{delay:.7}}
>
  <strong>Full Stack Developer</strong><br/>
</motion.p>

  <div className="row">
    <button className="btn solid" onClick={()=>go('projects')}>
      See my work
    </button>

    <a href="/resume.pdf" download="Chaitali_Pednekar_Resume.pdf" className="btn">
      Resume
    </a>

    <Ext href={me.linkedin}>Connect on LinkedIn</Ext>
    <Ext href={me.github}>GitHub</Ext>

    <button className="btn" onClick={()=>go('contact')}>
      Contact me
    </button>
  </div>
    </header>}
    <main>
      <section id="about"><Title>My perspective</Title><div className="bento">{about.map(([t,d])=><motion.div className="glass" key={t} {...rise}><h3>{t}</h3><p>{d}</p></motion.div>)}</div></section>
      <section id="experience"><Title>Where I’ve worked</Title><motion.div className="glass" {...rise}><h3>.NET Developer Intern</h3><p>nGauge, Ghatkopar, Mumbai | Feb – Aug 2026</p><ol>{work.map(w=><li key={w}>{w}</li>)}</ol></motion.div></section>
      
      <section id="current-project">
        <Title>Currently Working On</Title>
        <p className='lead'>
          Exploring and building real-world applications.
        </p>
        <CurrentProject/>
      </section>
      <section id="skills"><Title>My skills</Title><div className="bento">{stack.map(([t,l])=><motion.div className="glass" key={t} {...rise}><h3>{t}</h3><ul>{l.map(s=><li key={s}>{s}</li>)}</ul></motion.div>)}</div></section>
      <section id="projects"><Title>Selected work</Title><p className="lead">Here’s what I’ve built. Open any one and read the code.</p><Projects/></section>
      <section id="education"><Title>My academic journey</Title><Journey/></section>
      <section id="certifications"><Title>Certifications</Title>{certs.length?<div className="bento">{certs.map(c=><motion.div className="glass" key={c.name} {...rise}><h3>{c.name}</h3><p>{c.date}</p></motion.div>)}</div>:<p className="lead">I’m adding my certificates here soon.</p>}</section>
      <motion.div className="finale" {...rise}>I’m only getting started. Let’s build what comes next.</motion.div>
      <section id="contact"><Contact/></section>
    </main>
    <footer>Designed and built by {me.name}.</footer>
  </MotionConfig>;
}
createRoot(document.getElementById('root')).render(<App/>);
