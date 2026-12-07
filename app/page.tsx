import CertTabs from "@/components/CertTabs";
import EmailLink from "@/components/EmailLink";
import Hero from "@/components/Hero";
import { Icon } from "@/components/Icons";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import SectionHead from "@/components/SectionHead";
import SkillTabs from "@/components/SkillTabs";
import { about, certIssuers, certs, education, experience, profile, projects, skills } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Navbar name={profile.name} />

      <main className="wrap" id="top">
        <Hero profile={profile} />

        <section id="about" className="about">
          <aside className="glance" aria-label="At a glance">
            <p className="glance-title"><Icon name="spark" />At a glance</p>
            <ul>
              {about.glance.map((g) => (
                <li key={g.label} className="glance-row">
                  <span className="glance-icon"><Icon name={g.icon} size={18} /></span>
                  <span>
                    <span className="glance-label">{g.label}</span>
                    <span className="glance-value">{g.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="about-main">
            <h2>{about.heading}</h2>
            <p className="about-text">{about.paragraph}</p>
            <ul className="focus-grid">
              {about.focus.map((f) => (
                <li key={f.title} className="focus-card">
                  <span className="focus-icon"><Icon name={f.icon} size={20} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects">
          <SectionHead title="Projects" note="Built during my internship at Carsem and used by its shipping and purchasing teams." />
          <div className="projects">
            {projects.filter((p) => !p.hidden).map((p) => <ProjectCard key={p.title} project={p} />)}
          </div>
        </section>

        <section id="experience">
          <SectionHead title="Experience" />
          {experience.map((job) => (
            <article key={job.title + job.company} className="job">
              <div className={`logoBox${job.logo ? " img" : ""}`}>
                {job.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={job.logo} alt={`${job.company} logo`} width={28} height={28} />
                ) : (
                  job.initial
                )}
              </div>
              <div>
                <div className="job-head">
                  <h3>{job.title}</h3>
                  <span className="date">{job.date}</span>
                </div>
                <p className="co">{job.company}</p>
                <p className="job-summary">{job.summary}</p>
                <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section id="certifications">
          <SectionHead title="Certifications" />
          <CertTabs certs={certs} issuers={certIssuers} />
        </section>

        <section id="education">
          <SectionHead title="Education" />
          <div className="schools">
            {education.map((e) => (
              <article key={e.name} className="school">
                <div className={`logoBox${e.logo ? " img" : " text"}`}>
                  {e.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={e.logo} alt={`${e.name} logo`} width={30} height={30} />
                  ) : (
                    e.initial
                  )}
                </div>
                <div>
                  <div className="job-head">
                    <h3>{e.name}</h3>
                    <span className="date">{e.date}</span>
                  </div>
                  <p className="program">{e.program}</p>
                  <p className="school-note">{e.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <SectionHead title="Skills" />
          <SkillTabs groups={skills} />
        </section>

        <section id="contact">
          <div className="contact">
            <h2>Get in touch.</h2>
            <p>{profile.availability}</p>
            <EmailLink email={profile.email} phone={profile.phone} />
          </div>
        </section>

        <footer>
          <a href="#top" className="footlogo">{profile.name}</a>
          <span>{profile.location}</span>
          <nav aria-label="Social profiles and contact" className="social">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
              <Icon name="github" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <Icon name="linkedin" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
              <Icon name="mail" />
            </a>
            {profile.phone && (
              <a
                href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <Icon name="whatsapp" />
              </a>
            )}
          </nav>
        </footer>
      </main>
    </>
  );
}
