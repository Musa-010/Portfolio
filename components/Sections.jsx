import { ImageZoom } from "@/components/ui/image-zoom";
import DeafAlertGallery from "./DeafAlertGallery";
import BeamWordmarkFooter from "@/components/ui/beam-wordmark-footer";
import { ScrollWordReveal } from "@/components/ui/motion-scroll-word-reveal";
import { GlowCard } from "@/components/ui/spotlight-card";
import { FlowButton } from "@/components/ui/flow-button";
import Reveal from "./Reveal";
import Image from "next/image";
import { SITE } from "@/lib/site";
import styles from "./Sections.module.css";

/* =================================================================
   ABOUT
================================================================= */

const STATS = [
  { value: "3,000+", label: "PDFs automated" },
  { value: "500+", label: "Manual hours saved" },
  { value: "90%", label: "Lead research time cut" },
  { value: "10+", label: "Technologies mastered" },
];

const WORK_STYLE = [
  {
    title: "Clear communication",
    desc: "I share clear updates and recorded demos so you always know how your project is progressing.",
  },
  {
    title: "Weekly demos",
    desc: "You can review working software each week and share feedback as we build.",
  },
  {
    title: "Thoughtful use of AI",
    desc: "I use AI tools to support development, with careful review and testing of the final work.",
  },
];

export function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <p className={styles.tagline}>About Me</p>
          <ScrollWordReveal className={styles.title} text="Good software starts with understanding people." />
        </div>

        <div className={styles.aboutGrid}>
          <div className={styles.aboutBody}>
            <ScrollWordReveal as="p">
              I&apos;m a <strong>Computer Science graduate</strong> from COMSATS
              University Islamabad, focused on <strong>Flutter mobile development</strong>{" "}
              and <strong>n8n automation</strong>. I build apps that are easy to use
              and workflows that take repetitive tasks off people&apos;s hands.
              My projects include a blockchain crowdfunding platform and an
              accessibility app that uses AI to recognise sounds.
            </ScrollWordReveal>
            <ScrollWordReveal as="p">
              My automation work includes processing thousands of PDF documents,
              verifying contact data and connecting voice assistants to business
              systems. These workflows have helped clients save hundreds of hours
              of manual work. I also use <strong>Claude Code, Copilot and Cursor</strong>{" "}
              in my development process, alongside code review and testing.
            </ScrollWordReveal>
            <ScrollWordReveal as="p">
              I like to start by understanding how people work and what they need
              from the software. Whether you need a mobile app, an automated
              workflow or a way to connect the two, I can help turn your idea into
              a practical solution that fits your day to day work.
            </ScrollWordReveal>

            <div className={styles.workStyle}>
              {WORK_STYLE.map((item) => (
                <div key={item.title} className={styles.workStyleItem}>
                  <h4 className={styles.workStyleTitle}>{item.title}</h4>
                  <ScrollWordReveal as="p" className={styles.workStyleDesc} text={item.desc} />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.aboutSide}>
            <Reveal className={styles.portraitWrap} y={36}>
              <ImageZoom>
              <Image
                src="/images/musa-khan-portrait-new.jpg"
                alt="Musa Khan wearing a navy suit"
                width={1495}
                height={2048}
                className={styles.portrait}
                sizes="(max-width: 400px) 80vw, 320px"
              />
              </ImageZoom>
              <span className={styles.portraitBadge}>
                Musa Khan
              </span>
            </Reveal>

            <Reveal className={styles.statGrid} stagger={0.12}>
              {STATS.map((stat) => (
                <GlowCard key={stat.label} className={styles.statCard}>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </GlowCard>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =================================================================
   TECH MARQUEE — infinite scrolling strip
================================================================= */

const MARQUEE = [
  "Flutter",
  "React Native",
  "Next.js",
  "n8n",
  "Claude Code",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Solidity",
  "Firebase",
  "Supabase",
  "VAPI",
  "AWS",
];

export function TechMarquee() {
  return (
    <div className={styles.marquee}>
      <span className={styles.marqueeLabel}>Tools I work with</span>
      <div className={styles.marqueeGroup}>
        {MARQUEE.map((item) => (
          <span key={item} className={styles.marqueeItem}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* =================================================================
   SERVICES — what clients can hire me for
================================================================= */

const SERVICES = [
  {
    icon: "📱",
    name: "Mobile App Development",
    desc: "Cross-platform apps with Flutter and React Native — one codebase, native feel on iOS and Android. From MVP to app-store launch, with clean architecture that scales.",
    points: ["Flutter & React Native", "MVP to production", "App Store ready"],
  },
  {
    icon: "⚡",
    name: "AI & Workflow Automation",
    desc: "n8n pipelines, AI agents, and voice automation that eliminate repetitive work. I've saved clients 500+ manual hours with document processing and lead automation alone.",
    points: ["n8n & AI agents", "Voice AI (VAPI)", "CRM integrations"],
  },
  {
    icon: "🌐",
    name: "Full-Stack Web Development",
    desc: "Modern web apps with Next.js, React, and Node.js — fast, responsive, and built to convert. RESTful APIs, auth, databases, and cloud deployment included.",
    points: ["Next.js & React", "APIs & databases", "Vercel / AWS deploy"],
  },
];

const PROCESS = [
  {
    step: "01",
    name: "Discover",
    desc: "We define your goals, users, and scope — so we build the right thing.",
  },
  {
    step: "02",
    name: "Design",
    desc: "Architecture and UX planned upfront. No surprises mid-build.",
  },
  {
    step: "03",
    name: "Build",
    desc: "AI-accelerated development with weekly demos you can react to.",
  },
  {
    step: "04",
    name: "Launch",
    desc: "Deployment, handover, and support — shipped, not abandoned.",
  },
];

export function Services() {
  return (
    <section id="services" className={`${styles.section} ${styles.sectionAlt}`}>
      <div className={styles.inner}>
        <div>
          <p className={styles.tagline}>Services</p>
          <ScrollWordReveal className={styles.title} text="From an idea to something useful." />
        </div>

        <Reveal className={styles.serviceGrid} stagger={0.14}>
          {SERVICES.map((service) => (
            <GlowCard key={service.name} className={styles.serviceCard}>
              <div className={styles.serviceIcon} aria-hidden="true">
                {service.icon}
              </div>
              <h3 className={styles.serviceName}>{service.name}</h3>
              <ScrollWordReveal as="p" className={styles.serviceDesc} text={service.desc} />
              <ul className={styles.servicePoints}>
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </GlowCard>
          ))}
        </Reveal>

        <Reveal className={styles.processRow} stagger={0.12} y={36}>
          {PROCESS.map((item) => (
            <div key={item.step} className={styles.processStep}>
              <span className={styles.processNumber}>{item.step}</span>
              <h4 className={styles.processName}>{item.name}</h4>
              <ScrollWordReveal as="p" className={styles.processDesc} text={item.desc} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* =================================================================
   PROJECTS
================================================================= */

/* Proof links per project — fill in real repo/demo/case-study URLs.
   A link renders only when its value is non-empty. */
const PROJECTS = [
  {
    name: "Funderr",
    type: "Blockchain Crowdfunding Platform · FYP",
    desc: "Decentralized crowdfunding platform with a React Native mobile app. Three Solidity smart contracts deployed on Sepolia Testnet using a factory pattern for scalable campaign creation, with ethers.js wallet integration, MongoDB RESTful API, and IPFS decentralized storage across 9 mobile screens.",
    highlight: "3 smart contracts · 9 screens · fully decentralized",
    tags: ["React Native", "Solidity", "ethers.js", "IPFS", "MongoDB"],
    wide: true,
    repo: "https://github.com/Musa-010/funderr",
    demo: "",
    caseStudy: "",
  },
  {
    name: "DeafAlert AI",
    type: "AI Sound Detection App",
    desc: "Flutter interface for an AI-powered sound detection system built for hearing-impaired users. Integrated a trained machine learning model for real-time audio processing with fully on-device inference.",
    highlight: "Real-time on-device ML inference",
    tags: ["Flutter", "Dart", "Machine Learning", "On-device AI"],
    repo: "", // TODO: push repo to GitHub, then link it here
    demo: "",
    caseStudy: "",
  },
  {
    name: "LinkedIn Lead Automation",
    type: "Intelligent Data Workflow",
    desc: "Workflow that transforms outdated LinkedIn databases into verified contact lists with real-time profile and company data fetching, automated email validation, and website verification.",
    highlight: "90% reduction in lead research time",
    tags: ["n8n", "APIs", "Email Validation", "Web Scraping"],
    repo: "",
    demo: "",
    caseStudy: "", // TODO: link a workflow write-up / Loom demo
  },
  {
    name: "PDF Data Extraction Pipeline",
    type: "AI Document Processing",
    desc: "Automated extraction of contact details from 3,000+ PDF documents using AI agents and OCR with OpenAI and Mistral APIs. Validated, transformed, and synced data with CRM systems.",
    highlight: "500+ manual hours saved",
    tags: ["OpenAI", "Mistral", "OCR", "AI Agents", "CRM"],
    repo: "",
    demo: "",
    caseStudy: "",
  },
  {
    name: "AI Voice Agent",
    type: "Voice Automation · SharePoint",
    desc: "AI voice agent solution with SharePoint integration using VAPI and n8n workflow automation — enabling automated voice interactions with seamless document management and data synchronization.",
    highlight: "Voice AI meets enterprise documents",
    tags: ["VAPI", "n8n", "SharePoint", "Voice AI"],
    repo: "",
    demo: "",
    caseStudy: "",
  },
];

function ProjectLinks({ project }) {
  const links = [
    { href: project.demo, label: "Live Demo", primary: true },
    { href: project.caseStudy, label: "Case Study", primary: true },
    { href: project.repo, label: "GitHub ↗" },
  ].filter((l) => l.href);
  if (!links.length) return null;
  return (
    <div className={styles.projectLinks}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            link.primary ? styles.projectLinkPrimary : styles.projectLink
          }
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

const FLOWS = [
  ["Campaign", "Smart contract", "Contribution"],
  ["Sound", "On-device AI", "Alert"],
  ["Profile data", "Verification", "Contact list"],
  ["PDF documents", "AI + OCR", "CRM"],
  ["Voice", "VAPI + n8n", "SharePoint"],
];

function ProjectPreview({ index }) {
  if (index === 1) return <DeafAlertGallery className={styles.projectVisual} />;
  return (
    <GlowCard glowColor={index % 2 === 0 ? "green" : "orange"} className={`${styles.projectVisual} ${styles[`visual${index}`]}`}>
      <span className={styles.visualLabel}>How it works</span>
      {index === 0 && (
        <div data-project-art className={styles.contractMark} aria-hidden="true">
          f.
        </div>
      )}
      {index > 1 && (
        <div data-project-art className={styles.flowSymbol} aria-hidden="true">
          {index === 2 ? "↗" : index === 3 ? "{ }" : "∿"}
        </div>
      )}
      <div className={styles.flow}>
        {FLOWS[index].map((step, i) => (
          <span key={step}>
            {i > 0 && <b aria-hidden="true">→</b>}
            {step}
          </span>
        ))}
      </div>
      <span className={styles.visualCaption}>Workflow illustration</span>
    </GlowCard>
  );
}

export function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <p className={styles.tagline}>Selected Work</p>
          <ScrollWordReveal className={styles.title} text="A few things I’ve built." />
        </div>

        <div className={styles.projectGrid}>
          {PROJECTS.map((project, i) => (
            <Reveal
              as="article"
              variant="project"
              y={24}
              duration={0.8}
              key={project.name}
              className={`${styles.projectCard} ${
                project.wide ? styles.projectCardWide : ""
              }`}
            >
              <ProjectPreview index={i} />
              <div className={styles.projectDetails}>
                <h3 className={styles.projectName}>{project.name}</h3>
                <p className={styles.projectType}>{project.type}</p>
                <ScrollWordReveal as="p" className={styles.projectDesc} text={project.desc} />
                <span className={styles.projectHighlight}>
                  {project.highlight}
                </span>
                <div className={styles.tagRow}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <ProjectLinks project={project} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =================================================================
   SKILLS
================================================================= */

const SKILLS = [
  {
    icon: "📱",
    name: "Mobile Development",
    items: [
      "Flutter",
      "Dart",
      "React Native",
      "Expo",
      "Cross-platform UI/UX",
      "State Management",
    ],
  },
  {
    icon: "🤖",
    name: "Automation & AI",
    items: [
      "n8n",
      "Claude Code",
      "GitHub Copilot",
      "Cursor AI",
      "Prompt Engineering",
      "Vapi",
    ],
  },
  {
    icon: "🎨",
    name: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5 / CSS3",
      "Tailwind CSS",
    ],
  },
  {
    icon: "⚙️",
    name: "Backend",
    items: ["Node.js", "Express.js", "RESTful APIs", "JWT Auth", "Webhooks"],
  },
  {
    icon: "🗄️",
    name: "Database",
    items: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Firebase",
      "Supabase",
      "Cloudinary",
    ],
  },
  {
    icon: "☁️",
    name: "Cloud & DevOps",
    items: ["AWS S3", "Vercel", "Netlify", "Server Config", "Git", "Postman"],
  },
];

export function Skills() {
  return (
    <section id="skills" className={`${styles.section} ${styles.sectionAlt}`}>
      <div className={styles.inner}>
        <div>
          <p className={styles.tagline}>Technical Skills</p>
          <ScrollWordReveal className={styles.title} text="The tools behind the work." />
        </div>

        <Reveal className={styles.skillGrid} stagger={0.1}>
          {SKILLS.map((skill) => (
            <GlowCard key={skill.name} className={styles.skillCard}>
              <div className={styles.skillIcon} aria-hidden="true">
                {skill.icon}
              </div>
              <h3 className={styles.skillName}>{skill.name}</h3>
              <ul className={styles.skillList}>
                {skill.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </GlowCard>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* =================================================================
   JOURNEY — education + certifications
================================================================= */

const TIMELINE = [
  {
    date: "2026",
    title: "BS Computer Science — Graduated",
    body: "COMSATS University Islamabad, Abbottabad Campus — specialized in mobile development, AI-assisted engineering, and automation systems.",
  },
  {
    date: "Certification",
    title: "App Development — CodeAlpha",
    body: "Certified in modern application development practices and cross-platform mobile engineering.",
    link: { href: SITE.certificate, label: "View Certificate ↗" },
  },
  {
    date: "Foundation",
    title: "Intermediate — Jinnah College, Mansehra",
    body: "Pre-engineering foundation that sparked the path into computer science.",
  },
];

export function Journey() {
  return (
    <section id="journey" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <p className={styles.tagline}>Education &amp; Certifications</p>
          <ScrollWordReveal className={styles.title} text="Learning by building." />
        </div>

        <Reveal className={styles.timeline} stagger={0.15}>
          {TIMELINE.map((item) => (
            <div key={item.title} className={styles.timelineItem}>
              <p className={styles.timelineDate}>{item.date}</p>
              <h3 className={styles.timelineTitle}>{item.title}</h3>
              <ScrollWordReveal as="p" className={styles.timelineBody} text={item.body} />
              {item.link && (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.timelineLink}
                >
                  {item.link.label}
                </a>
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* =================================================================
   CONTACT
================================================================= */

export function Contact() {
  return (
    <section id="contact" className={`${styles.section} ${styles.sectionAlt}`}>
      <div className={styles.inner}>
        <Reveal className={styles.contactWrap} stagger={0.08} y={20}>
          <p className={styles.tagline}>Let&apos;s Work Together</p>
          <ScrollWordReveal className={styles.title} text="Let’s make something useful." />
          <ScrollWordReveal as="p" className={styles.contactBody}>
            Whether it&apos;s a cross-platform mobile app, an AI automation
            workflow, or a full product from idea to launch — I&apos;m currently
            available for freelance projects and full-time opportunities.
          </ScrollWordReveal>

          <div className={styles.contactActions}>
            <FlowButton href={`mailto:${SITE.email}`} tone="dark" text="Get In Touch" />
            <FlowButton href={SITE.resume} download tone="dark" text="Download CV" />
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactSecondary}
            >
              WhatsApp Me
            </a>
          </div>

          <p className={styles.contactNote}>
            <span className={styles.contactNoteDot} /> Usually responds within
            24 hours
          </p>

          <div className={styles.contactMeta}>
            <a href={`mailto:${SITE.email}`} className={styles.contactMetaItem}>
              {SITE.email}
            </a>
            <a href={`tel:${SITE.phone}`} className={styles.contactMetaItem}>
              {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactMetaItem}
            >
              LinkedIn
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactMetaItem}
            >
              GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =================================================================
   FOOTER
================================================================= */

export function Footer() {
  return (
    <BeamWordmarkFooter
      brand="Musa Khan"
      company="Musa Khan"
      wordmark="Musa Khan"
      year={new Date().getFullYear()}
      background="#242623"
      ink="#f2f0eb"
      muted="#b5b8af"
      accent="#c5b69e"
      wordTop="#887c69"
      wordFoot="#343632"
      fontSans="var(--font-sans), sans-serif"
      socials={[
        { label: "GitHub", href: SITE.github, icon: "github" },
        { label: "LinkedIn", href: SITE.linkedin, icon: "linkedin" },
        { label: "Facebook", href: "https://www.facebook.com/share/1FCH651xVc/", icon: <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5A25 25 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /> },
        { label: "Instagram", href: "https://www.instagram.com/_musakhan1?cplk=MTdtbjZ5NGgycG40bw==", icon: "instagram" },
      ]}
      credits={[
        { label: "Flutter Developer & AI Automation Engineer" },
        { lead: "Based in ", label: "Pakistan", tail: ". Working worldwide." },
      ]}
      columns={[
        { title: "Explore", links: [
          { label: "About", href: "#about" },
          { label: "Services", href: "#services" },
          { label: "Projects", href: "#projects" },
          { label: "Back to top", href: "#top" },
        ] },
        { title: "Connect", links: [
          { label: "Get in touch", href: `mailto:${SITE.email}` },
          { label: "Résumé", href: SITE.resume },
          { label: "WhatsApp", href: SITE.whatsapp },
          { label: "Contact", href: "#contact" },
        ] },
      ]}
    />
  );
}
