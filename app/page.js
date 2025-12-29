"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [expandedSections, setExpandedSections] = useState({
    desc: false,
    attrs: false,
    skills: false,
  });

  const descRef = useRef(null);
  const attrsRef = useRef(null);
  const skillsRef = useRef(null);

  useEffect(() => {
    // Set initial collapsed state
    if (descRef.current) {
      descRef.current.style.maxHeight = null;
    }
    if (attrsRef.current) {
      attrsRef.current.style.maxHeight = null;
    }
    if (skillsRef.current) {
      skillsRef.current.style.maxHeight = null;
    }
  }, []);

  const toggleSection = (section) => {
    setExpandedSections((prev) => {
      const newState = !prev[section];
      let ref;
      if (section === "desc") ref = descRef.current;
      if (section === "attrs") ref = attrsRef.current;
      if (section === "skills") ref = skillsRef.current;

      if (ref) {
        if (newState) {
          ref.style.maxHeight = ref.scrollHeight + "px";
          ref.classList.add("expanded");
        } else {
          ref.style.maxHeight = null;
          ref.classList.remove("expanded");
        }
      }

      return { ...prev, [section]: newState };
    });
  };

  const SkillRating = ({ rating }) => {
    return (
      <div className="skill-rating" aria-label={`Rating ${rating} out of 5`}>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`skill-dot ${i < rating ? "filled" : ""}`}
          />
        ))}
      </div>
    );
  };

  return (
    <main className="character-sheet">
      {/* Decorative corners */}
      <div className="corner-decoration top-left"></div>
      <div className="corner-decoration top-right"></div>
      <div className="corner-decoration bottom-left"></div>
      <div className="corner-decoration bottom-right"></div>

      {/* Header */}
      <header className="sheet-header">
        <div className="header-main">
          <h1>Jess Burton</h1>
          <div className="character-class">Tech Mage ⦿ Creative Innovator</div>
        </div>

        <div className="contact-info">
          <div className="contact-item">Phoenix, Arizona, United States</div>
          <div className="contact-item">
            <a
              href="https://www.linkedin.com/in/jessica-burton-4b776a49/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>
      </header>

      {/* Grid */}
      <div className="sheet-grid">
        {/* Profile */}
        <section className="grid-profile panel" aria-label="Profile">
          <div className="profile-wrap">
            <div className="profile-image" aria-label="Profile image">
              <Image
                src="https://static.wixstatic.com/media/b57f78_eafb76e731b54b69b739e98548b9561d~mv2.png"
                alt="A profile image in a semi-cartoon magical style illustrating Jess as the Tech Mage, surrounded by sparkles representing digital magic."
                width={210}
                height={210}
                unoptimized
              />
            </div>

            <div className="quick-links" aria-label="Quick links">
              <a className="pill" href="#work-experience">
                Adventure History
              </a>
              <a className="pill" href="#projects">
                Quest Log
              </a>
              <a className="pill" href="#contact">
                Contact
              </a>
            </div>
          </div>
        </section>

        {/* Description */}
        <section className="grid-description panel" aria-label="Character Description">
          <h2>Character Description</h2>
          <div className="character-description">
            <div className="character-description-title">
              The Digital Arcanum: Chronicles of Jess the Bug Slayer
            </div>

            <p>
              In the sprawling digital realms of the Codeweave, where logic and
              chaos dance in eternal balance, Jess is known by many titles: Bug
              Slayer, User&apos;s Shield, and most reverently, the Tech Mage of
              the Five Domains. Unlike traditional mages who channel elemental
              forces, Jess wields the ancient arts of QA Arcanum — a discipline
              requiring both meticulous precision and creative intuition to
              defend the fragile realms of User Experience.
            </p>

            <div
              ref={descRef}
              className="collapse-content"
              aria-hidden={!expandedSections.desc}
            >
              <p>
                With her enchanted debugging staff and a grimoire of test scripts
                that glow with arcane SQL runes, Jess traverses the treacherous
                landscapes between Backend Caverns and Frontend Kingdoms. Where
                others see merely broken functions, her trained eyes perceive the
                shadowy Bug Wraiths before they manifest — digital parasites that
                corrupt data streams and devour user satisfaction. Her most
                powerful incantation, the &quot;Regression Test Seal,&quot;
                creates protective barriers around newly healed code, preventing
                the return of vanquished bugs. The Database Dragons of the API
                Nexus respect her authority, yielding their secrets when she
                presents her carefully crafted query spells.
              </p>

              <p>
                What truly distinguishes Jess among the Techno-Mage Council is
                her unique ability to bridge realms. While most practitioners
                specialize in either Analytical Sorcery or Creative Enchantment,
                she weaves both disciplines into a harmonious whole. Her party of
                fellow specialists — developers, designers, and product wizards —
                rally behind her coordinated strategies, knowing her protection
                extends to all who serve the ultimate quest: crafting digital
                experiences that feel like magic to the mortal users beyond the
                screen.
          </p>
        </div>

            <button
              className="btn-link"
              type="button"
              onClick={() => toggleSection("desc")}
              aria-expanded={expandedSections.desc}
            >
              {expandedSections.desc ? "Read less..." : "Read more..."}
            </button>
          </div>
        </section>

        {/* Attributes */}
        <section className="grid-attributes panel" aria-label="Attributes">
          <h2>Attributes</h2>

          <div className="attributes-box" aria-label="Core attributes">
            <div className="attribute">
              <div className="attribute-name">Creativity</div>
              <div className="attribute-value">18</div>
            </div>
            <div className="attribute">
              <div className="attribute-name">Technical</div>
              <div className="attribute-value">17</div>
            </div>
            <div className="attribute">
              <div className="attribute-name">Problem&nbsp;Solving</div>
              <div className="attribute-value">19</div>
            </div>
          </div>

          <div
            ref={attrsRef}
            className="collapse-content"
            aria-hidden={!expandedSections.attrs}
          >
            <div className="attributes-box" aria-label="Additional attributes">
              <div className="attribute">
                <div className="attribute-name">Adaptability</div>
                <div className="attribute-value">16</div>
              </div>
              <div className="attribute">
                <div className="attribute-name">Collaboration</div>
                <div className="attribute-value">15</div>
              </div>
              <div className="attribute">
                <div className="attribute-name">Innovation</div>
                <div className="attribute-value">18</div>
              </div>
            </div>
          </div>

          <button
            className="btn-link"
            type="button"
            onClick={() => toggleSection("attrs")}
            aria-expanded={expandedSections.attrs}
          >
            {expandedSections.attrs
              ? "Show fewer attributes..."
              : "Show more attributes..."}
          </button>
        </section>

        {/* Skills */}
        <section className="grid-skills panel" aria-label="Skills">
          <h2>Skills</h2>

          <div className="skill-list" aria-label="Core skills">
            <div className="skill-item">
              <div className="skill-name">Software Testing</div>
              <SkillRating rating={5} />
            </div>

            <div className="skill-item">
              <div className="skill-name">Narrative Design</div>
              <SkillRating rating={5} />
            </div>

            <div className="skill-item">
              <div className="skill-name">Game Development</div>
              <SkillRating rating={4} />
            </div>

            <div className="skill-item">
              <div className="skill-name">AI Integration</div>
              <SkillRating rating={4} />
            </div>
          </div>

          <div
            ref={skillsRef}
            className="collapse-content"
            aria-hidden={!expandedSections.skills}
          >
            <div className="skill-list" aria-label="Additional skills">
              <div className="skill-item">
                <div className="skill-name">Web Development</div>
                <SkillRating rating={3} />
              </div>
              <div className="skill-item">
                <div className="skill-name">Project Management</div>
                <SkillRating rating={3} />
              </div>
              <div className="skill-item">
                <div className="skill-name">Creative Writing</div>
                <SkillRating rating={5} />
              </div>
              <div className="skill-item">
                <div className="skill-name">Programming</div>
                <SkillRating rating={3} />
              </div>
              <div className="skill-item">
                <div className="skill-name">Debugging</div>
                <SkillRating rating={2} />
              </div>
            </div>
          </div>

          <button
            className="btn-link"
            type="button"
            onClick={() => toggleSection("skills")}
            aria-expanded={expandedSections.skills}
          >
            {expandedSections.skills
              ? "Show fewer skills..."
              : "Show more skills..."}
          </button>
        </section>

        {/* Experience */}
        <section className="grid-experience panel" aria-label="Work Experience">
          <h2 id="work-experience">
            Adventure History
            <br />
            (Work Experience)
          </h2>

          <div className="experience-item">
            <div className="experience-title">QA Engineer</div>
            <div className="experience-company">CBTS</div>
            <div className="experience-date">March 2023 – March 2024</div>
            <p>
              Software Tester embedded on a scrum development team working on
              backend systems for customer billing.
            </p>
            <ul>
              <li>
                Embedded (contract) QA on a team working for Consumer Cellular
                alongside full-time employees and external team members.
              </li>
              <li>
                Handled test creation, defect tracking, reporting, and test
                execution for backend billing systems.
              </li>
              <li>
                Tested API endpoints and databases to verify correct data
                retrieval and transmission.
              </li>
              <li>
                Performed lighter web UI testing to validate customer/employee
                billing views.
              </li>
              <li>
                Primarily manual functional testing; wrote/modified SQL scripts
                to facilitate relational DB testing.
              </li>
            </ul>
          </div>

          <div className="experience-item">
            <div className="experience-title">QA Analyst</div>
            <div className="experience-company">Willis Towers Watson (WTW)</div>
            <div className="experience-date">May 2022 – December 2022</div>
            <p>
              Software Tester embedded on a cross-functional scrum team
              developing benefits election systems.
            </p>
            <ul>
              <li>
                Created and executed tests; tracked defects; reported results
                for backend benefits-election services.
              </li>
              <li>
                Tested API endpoints and the web frontend to ensure employees
                received correct information.
              </li>
              <li>
                Performed accessibility testing and some mobile testing.
              </li>
              <li>
                Used SQL scripts for test setup and test data in relational
                databases.
              </li>
            </ul>
          </div>

          <div className="experience-item">
            <div className="experience-title">QA Specialist</div>
            <div className="experience-company">Willis Towers Watson (WTW)</div>
            <div className="experience-date">June 2018 – May 2022</div>
            <p>
              Software tester on a team maintaining a proprietary CRM tool for
              Medicare health insurance agents.
            </p>
            <ul>
              <li>
                Embedded QA on a team creating and maintaining a proprietary CRM
                tool.
              </li>
              <li>
                Tested API endpoints and relational DB data for correctness.
              </li>
              <li>
                Performed web testing to ensure a unified customer/employee
                experience.
              </li>
              <li>
                Branched into test automation using Postman scripting;
                wrote/modified SQL scripts to facilitate testing.
              </li>
              <li>
                Created detailed documentation and training materials; supported
                releases through Dev → Prod.
              </li>
            </ul>
          </div>
        </section>

        {/* Side column: Education + Projects + Contact */}
        <aside className="grid-side panel" aria-label="Education and extras">
          <section style={{ marginBottom: "16px" }}>
            <h2>Training & Studies</h2>

            <div className="education-item">
              <div className="education-institution">Arizona State University</div>
              <div className="education-degree">
                Bachelor of Science, Earth and Space Exploration
              </div>
              <div className="education-date">In Progress</div>
              <p>An interdisciplinary science and engineering degree.</p>
            </div>

            <div className="education-item">
              <div className="education-institution">East Valley Academy</div>
              <div className="education-degree">Diploma</div>
              <div className="education-date">Graduated 2008</div>
              <p>High school of future tech mages.</p>
            </div>
          </section>

          <section style={{ marginBottom: "16px" }}>
            <h2 id="projects">Quest Log (Projects)</h2>
            <div className="education-item">
              <div className="education-institution">The Kethaneum (Alpha)</div>
              <div className="education-degree">Puzzle-Narrative Game • Unity</div>
              <div className="education-date">2025</div>
              <p>
                Magical library survival puzzle where story and mechanics
                intertwine. (Add your link / embed page here.)
              </p>
            </div>

            <div className="education-item">
              <div className="education-institution">ComfyCouchCare</div>
              <div className="education-degree">Full‑Stack App • Node/React</div>
              <div className="education-date">Portfolio</div>
              <p>
                Care management project used to demonstrate backend + database +
                UI integration. (Add link.)
              </p>
            </div>
          </section>

          <section>
            <h2 id="contact">Contact</h2>
            <p>
              <strong>Preferred:</strong> LinkedIn message
            </p>
            <p className="sr-only">If you add an email, place it here.</p>
          </section>
        </aside>
        </div>

      <footer className="sheet-footer">
        Created by the Everdream Collective
      </footer>
      </main>
  );
}
