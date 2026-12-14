import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bot, Boxes, Workflow } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Services",
  description: "Software, AI, automation, product design, and technology consulting services from Nathanan Daniel.",
  openGraph: {
    title: "Services — Nathanan Daniel",
    description: "Build software, AI systems, automation, and digital products with Nathanan.",
  },
};

const offerings = [
  {
    number: "01",
    icon: Boxes,
    title: "Software & platforms",
    intro: "From a focused web product to a full business platform, I can design and build software around the way you need to work.",
    services: [
      "Full-stack websites and applications",
      "Business platforms and enterprise solutions",
      "ERP systems and resource-planning workflows",
      "Product architecture and implementation",
    ],
  },
  {
    number: "02",
    icon: Bot,
    title: "AI & agentic systems",
    intro: "Practical AI tools and agentic software, designed with clear roles, useful workflows, and appropriate boundaries.",
    services: [
      "AI tools for businesses and teams",
      "Agentic software design and implementation",
      "AI-system setup and technical consulting",
      "Workflow-aware product integration",
    ],
  },
  {
    number: "03",
    icon: Workflow,
    title: "Design, automation & consulting",
    intro: "Connect systems, improve product experiences, and turn technical questions into a considered path forward.",
    services: [
      "Automation and software integrations",
      "UI/UX and digital product design",
      "Technology consulting and system planning",
      "Custom solutions for businesses, groups, and individuals",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main id="main">
      <section className="page-hero wrap">
        <div className="page-hero__inner">
          <p className="eyebrow">Software · AI · systems · product design</p>
          <h1>Ideas into<br /><span className="accent">working systems.</span></h1>
          <p className="page-hero__lede">I build digital products and technical systems for businesses, groups, and individuals—from full-stack platforms and AI tools to automation, integrations, and enterprise software.</p>
        </div>
      </section>

      <section className="page-content">
        <div className="wrap">
          <Reveal className="section-heading">
            <div><p className="eyebrow">Ways I can help</p><h2>Build with purpose.</h2></div>
            <p className="section-heading__aside">A practical set of capabilities across software engineering, AI, automation, and product work.</p>
          </Reveal>
          <div className="services-grid">
            {offerings.map(({ number, icon: Icon, title, intro, services }) => (
              <Reveal key={number}>
                <article className="service-card">
                  <div className="service-card__top"><span className="service-card__index">{number} / CAPABILITY</span><Icon size={23} aria-hidden="true" /></div>
                  <h2>{title}</h2>
                  <p className="service-card__intro">{intro}</p>
                  <ul>{services.map((service) => <li key={service}>{service}</li>)}</ul>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="services-note">
              <div><p className="eyebrow">Have a specific challenge?</p><h2>Let’s define what needs to be built.</h2><p>Share your goal, constraints, and the people the system should serve. We can start with a conversation and shape the right scope together.</p></div>
              <Link className="button-link" href="/contact/">Discuss a project <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </Reveal>
          <section className="service-start" aria-labelledby="service-start-title">
            <div className="service-start__heading"><p className="eyebrow">A straightforward start</p><h2 id="service-start-title">From first message<br />to clear next steps.</h2></div>
            <ol className="service-start__steps">
              <li><span>01</span><div><h3>Tell me what you need</h3><p>Describe the idea, the problem, and who the solution is for.</p></div></li>
              <li><span>02</span><div><h3>Explore the scope</h3><p>We can discuss requirements, constraints, and a practical direction.</p></div></li>
              <li><span>03</span><div><h3>Agree on a way forward</h3><p>If it is a good fit, we can align on the work and next steps before building.</p></div></li>
            </ol>
            <p className="service-start__note">A first inquiry is just a conversation; no project scope or availability is assumed.</p>
          </section>
        </div>
      </section>
    </main>
  );
}
