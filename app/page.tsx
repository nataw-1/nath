import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import KineticCenterBuild from "@/components/smoothui/kinetic-center-build";
import RevealText from "@/components/smoothui/reveal-text";
import { HeroScene } from "@/components/hero-scene";
import { HomeScrollStage } from "@/components/home-scroll-stage";
import RollingText from "@/components/smoothui/rolling-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { MagneticLink } from "@/components/magnetic-link";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import PixelFlowField from "@/components/smoothui/pixel-flow-field";

export default function HomePage() {
  return (
    <main id="main">
      <HomeScrollStage>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-overline eyebrow"><span className="signal" aria-hidden="true" /><RollingText text="BUILDER · AI · WEB3 · RESEARCH" trigger="mount" duration={0.7} stagger={0.012} /></p>
            <h1 id="hero-title" className="hero-title-mask"><RevealText lines={["Building what", "comes next."]} direction="up" stagger={0.08} duration={0.68} /></h1>
            <div className="hero-lede hero-lede-mask"><RevealText as="div" lines={["I’m Nathan—an independent builder exploring software, AI, Web3, and emerging technologies. Through Ahadu Labs, I turn ideas and research into practical systems and products."]} direction="up" delay={0.22} stagger={0.025} duration={0.58} /></div>
            <div className="hero-specialties" aria-label="Areas of focus"><span>SOFTWARE</span><i aria-hidden="true" /><span>AI</span><i aria-hidden="true" /><span>WEB3</span><i aria-hidden="true" /><span>RESEARCH</span></div>
            <div className="hero-actions">
              <MagneticLink href="/work/">Explore selected work <span className="button-arrow" aria-hidden="true">↗</span><BorderBeam size={46} duration={5.5} colorFrom="#c8ff00" colorTo="#f1f2ec" /></MagneticLink>
              <MagneticLink href="/ahadu-labs/" className="button-link--quiet">About Ahadu Labs <span className="button-arrow" aria-hidden="true">→</span></MagneticLink>
            </div>
          </div>
          <HeroScene />
        </div>
        <div className="hero-foot"><span className="scroll-cue"><i className="scroll-cue-line" aria-hidden="true" /> Scroll to explore</span><span>Software / AI / Web3 / Research</span></div>
      </section>
      </HomeScrollStage>

      <section className="section section--line home-work-section" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <Reveal className="section-heading section-heading--kinetic">
            <div><p className="eyebrow"><span className="section-index">01 /</span>Selected works</p><h2 id="work-title" className="kinetic-work-heading"><KineticCenterBuild className="kinetic-work-heading__build" phrases={["Ideas, made tangible.", "Systems, experiments, and research."]} interval={2400} /></h2></div>
            <p className="section-heading__aside">A curated collection of projects, products, and technical experiments I’ve explored, designed, and developed across software, artificial intelligence, Web3, and emerging technologies.</p>
          </Reveal>
          <div className="project-grid home-project-gallery">
            <ProjectCard number="01" eyebrow="Initiative / 01" title="Ahadu Labs" description="My AI, Web3, and Web4 venture studio for building systems that make autonomous technology work together." tags={["AI", "Web3", "Web4"]} href="/ahadu-labs/" cta="Explore the initiative" visual="lab" imageSrc="/ahadu-labs-brand.png" imageFit="contain" />
            <ProjectCard id="vion" number="02" eyebrow="AI governance / security" title="VION Protocol" description="An AI-agent governance and security project designed to make autonomous agents more controllable, accountable, and secure by regulating what they may do." tags={["AI agents", "Governance", "Security"]} href="/work/#vion" cta="Explore the project" visual="research" />
            <ProjectCard id="bunat" number="03" eyebrow="Coffee traceability / operations" title="BuNat" description="A professional Ethiopian coffee traceability and export operations platform, connecting origin data, quality, procurement, inventory, shipments, buyer access, and QR verification." tags={["Coffee", "Traceability", "Operations"]} href="/work/#bunat" cta="Explore the project" imageSrc="/bunat-wordmark.webp" imageFit="contain" visual="lab" />
            <ProjectCard id="nexusx" number="04" eyebrow="Luxury automotive / digital experience" title="NexusX" description="A luxury automotive digital showroom for high-performance vehicles, bespoke designs, automotive storytelling, and interactive exploration." tags={["Frontend", "Digital experiences", "Interactive web"]} href="/work/#nexusx" cta="Explore the project" visual="research" />
          </div>
          <Reveal><Link className="text-link" href="/work/">View all work <span aria-hidden="true">→</span></Link></Reveal>
        </div>
      </section>

      <section className="section section--line wrap feature-split" aria-labelledby="lab-title">
        <Reveal className="feature-panel" direction="left">
          <div className="feature-panel__image-wrap">
            <Image className="feature-panel__brand-image" src="/ahadu-labs-brand.png" alt="Ahadu Labs" fill sizes="(max-width: 900px) 100vw, 48vw" />
          </div>
          <div className="feature-panel__meta"><span>AHADU / 001</span><span>Systems in progress</span></div>
        </Reveal>
        <Reveal className="split-copy" direction="right">
          <p className="eyebrow"><span className="section-index">02 /</span>The long view</p>
          <h2 id="lab-title">A lab for ideas that connect.</h2>
          <p>Ahadu Labs is Nathan’s long-term initiative across AI, Web3, and Web4. The portfolio will explain its structure and projects using descriptions Nathan approves.</p>
          <Link className="text-link" href="/ahadu-labs/">Explore Ahadu Labs <span aria-hidden="true">→</span></Link>
        </Reveal>
      </section>

      <section className="section section--line knowledge-frontier" aria-labelledby="thinking-title">
        <PixelFlowField className="knowledge-frontier__field" text="FRONTIER" cellSize={8} gap={5}>
        <div className="wrap feature-split knowledge-frontier__content">
          <Reveal className="split-copy" direction="left">
            <p className="eyebrow"><span className="section-index">03 /</span>Knowledge Frontier</p>
            <h2 id="thinking-title">Domains I’m exploring deeply.</h2>
            <p>These are the domains I study and research to build deep understanding and work toward mastery. My independent learning and exploration span multiple disciplines.</p>
            <Link className="text-link" href="/thinking/">Explore current interests <span aria-hidden="true">→</span></Link>
          </Reveal>
          <Reveal className="interest-list" direction="right">
            <Link className="interest-item" href="/thinking/">Quantum computing <span>01</span></Link>
            <Link className="interest-item" href="/thinking/">Quantitative trading <span>02</span></Link>
            <Link className="interest-item" href="/thinking/">Cognition <span>03</span></Link>
            <Link className="interest-item" href="/thinking/">Autonomous software <span>04</span></Link>
            <Link className="interest-item" href="/thinking/">Automation <span>05</span></Link>
            <Link className="interest-item" href="/thinking/">Robotics engineering <span>06</span></Link>
          </Reveal>
        </div>
        </PixelFlowField>
      </section>

      <section className="cta-band wrap" aria-labelledby="contact-cta-title">
        <Reveal><p className="eyebrow"><span className="section-index">04 /</span>Next step</p><h2 id="contact-cta-title">Have a question or an idea to explore?</h2></Reveal>
        <Reveal><MagneticLink href="/contact/">Go to contact <ArrowDownRight size={17} aria-hidden="true" /></MagneticLink></Reveal>
      </section>
    </main>
  );
}
