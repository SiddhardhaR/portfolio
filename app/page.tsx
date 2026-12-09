import Image from "next/image";
import { ArrowDown, ArrowUpRight, Cpu, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { certifications, education, experiences, highlights, profile, skillGroups } from "@/data/portfolio";
import { WorkIndex } from "@/components/work-index";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const resumeName = "Siddhardha_Ravi_AI_Engineering_Resume.docx";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="shell navigation" aria-label="Main navigation">
          <a href="#top" className="brand" aria-label="Siddhardha Ravi, home"><Cpu size={18} /> <span>SR<span className="accent">.</span></span></a>
          <div className="nav-links">
            <a href="#projects">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Stack</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-resume" href={`${basePath}/${resumeName}`} download={resumeName} aria-label="Download Word resume"><Download size={15} /> <span>Résumé</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="name">
          <Image className="hero-image" src={`${basePath}/ai-processor.webp`} alt="" fill priority sizes="100vw" />
          <div className="shell hero-content">
            <p className="eyebrow"><span className="status-dot" /> AI &amp; Data Engineering</p>
            <h1 id="name">{profile.name}</h1>
            <p className="hero-lede">I build AI systems<br className="desktop-break" /> that can be measured.</p>
            <p className="hero-description">LLM evaluation, applied machine learning, and the data pipelines that make them reliable.</p>
            <div className="actions">
              <a className="action primary" href="#projects">Explore my work <ArrowDown size={17} /></a>
              <a className="action secondary" href={`${basePath}/${resumeName}`} download={resumeName}><Download size={17} /> Download résumé</a>
            </div>
          </div>
        </section>

        <section aria-label="Selected outcomes" className="outcomes">
          <dl className="shell outcomes-grid">
            {highlights.map(({ value, label }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>

        <section className="shell section" id="projects">
          <p className="eyebrow">Portfolio</p>
          <h2>Selected work</h2>
          <WorkIndex />
        </section>

        <section className="band" id="experience">
          <div className="shell section split">
            <div>
              <p className="eyebrow">Career</p>
              <h2>Experience</h2>
              <p className="section-description">Data engineering in industry, with a research background in human-AI collaboration.</p>
            </div>
            <div className="experience-list">
              {experiences.map(({ company, role, period, location, impact, bullets }) => (
                <article key={role} className="experience">
                  <p className="meta">{[period, location].filter(Boolean).join(" / ")}</p>
                  <h3>{role}</h3>
                  <p className="employer">{company}</p>
                  <p className="result">{impact}</p>
                  <ul>{bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shell section" id="skills">
          <p className="eyebrow">Capabilities</p>
          <h2>Engineering stack</h2>
          <div className="stack-grid">
            {[skillGroups[3], skillGroups[4], skillGroups[5], skillGroups[2], skillGroups[1], skillGroups[0], skillGroups[6], skillGroups[7]].map(({ title, icon: Icon, items }) => (
              <article className="stack-group" key={title}>
                <Icon size={20} className="accent" aria-hidden />
                <h3>{title}</h3>
                <p>{items.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="band" id="about">
          <div className="shell section split">
            <div><p className="eyebrow">Background</p><h2>About me</h2></div>
            <div>
              <p className="section-description about-copy">My work sits at the intersection of data infrastructure and applied AI. At Montclair State, I built an evaluation platform to study how developers collaborate with language models. That research informs how I build data and ML systems today.</p>
              <h3 className="education-heading">Education</h3>
              {education.map(({ degree, school, detail }) => <article className="education" key={degree}><h4>{degree}</h4><p>{school}</p><p>{detail}</p></article>)}
              <details className="credentials">
                <summary>Certifications and awards</summary>
                <ul>{certifications.map(item => <li key={item}>{item}</li>)}</ul>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="shell section">
          <p className="eyebrow">Contact</p>
          <h2>Get in touch</h2>
          <p className="section-description"><MapPin size={16} aria-hidden /> {profile.location}</p>
          <div className="actions">
            <a className="action primary" href={`mailto:${profile.email}`}><Mail size={17} /> Email me</a>
            <a className="action secondary" href={profile.linkedin}><Linkedin size={17} /> LinkedIn <ArrowUpRight size={15} /></a>
            <a className="action secondary" href="https://github.com/SiddhardhaR"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
            <a className="action secondary" href={`${basePath}/${resumeName}`} download={resumeName}><Download size={17} /> Download résumé</a>
          </div>
        </div>
      </footer>
    </>
  );
}
