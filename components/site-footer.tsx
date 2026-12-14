import Link from "next/link";
import { ArrowUp, ArrowUpRight, Home, BriefcaseBusiness, FlaskConical, BookOpenText, UserRound, Code2, Blocks, Rocket } from "lucide-react";
import { Dock } from "@/components/unlumen-ui/dock";
import { Reveal } from "@/components/reveal";

const footerDockItems = [
  { icon: <Home aria-hidden="true" />, label: "Home", href: "/" },
  { icon: <BriefcaseBusiness aria-hidden="true" />, label: "Work", href: "/work/" },
  { icon: <Rocket aria-hidden="true" />, label: "Start a project", href: "/contact/", className: "dock-icon-link--project" },
  { icon: <Blocks aria-hidden="true" />, label: "Ahadu Labs", href: "/ahadu-labs/", className: "dock-icon-link--ahadu" },
  { icon: <BookOpenText aria-hidden="true" />, label: "Knowledge Frontier", href: "/thinking/" },
  { icon: <UserRound aria-hidden="true" />, label: "About", href: "/about/" },
  { icon: <Code2 aria-hidden="true" />, label: "GitHub · nataw-1", href: "https://github.com/nataw-1" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner footer-inner--dock-only">
        <div className="footer-rail" aria-label="Footer navigation and status">
          <span className="footer-rail__status"><i aria-hidden="true" /> NATHAN / INDEPENDENT BUILDER</span>
          <span className="footer-rail__focus">SOFTWARE · AI · WEB3 · RESEARCH</span>
          <a className="footer-rail__top" href="#main">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
        <Reveal className="footer-row-reveal footer-cta-reveal" direction="up">
          <div className="footer-cta">
            <div><p className="eyebrow">Have something to build?</p><h2>Let’s turn the idea into a clear next step.</h2><p>For software, AI, automation, and product inquiries, share what you have in mind.</p></div>
            <Link className="button-link" href="/contact/">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </Reveal>
        <Reveal className="footer-row-reveal footer-directory-reveal" direction="up" delay={0.08}>
          <div className="footer-directory">
            <div className="footer-directory__brand">
              <Link className="brand" href="/" aria-label="Nathan, back to top"><span className="brand-mark" aria-hidden="true">N</span><span>NATHAN</span></Link>
              <p>Independent work across software, AI, Web3, and emerging systems.</p>
            </div>
            <nav className="footer-column" aria-label="Explore">
              <h2>Explore</h2>
              <Link href="/work/">Selected work</Link><Link href="/ahadu-labs/">Ahadu Labs</Link><Link href="/thinking/">Knowledge Frontier</Link><Link href="/about/">About</Link>
            </nav>
            <nav className="footer-column" aria-label="Services">
              <h2>Services</h2>
              <Link href="/services/">Software & platforms</Link><Link href="/services/">AI & agentic systems</Link><Link href="/services/">Design & automation</Link><Link href="/contact/">Request a project</Link>
            </nav>
            <div className="footer-column footer-column--connect">
              <h2>Connect</h2>
              <Link href="mailto:nathan.daniel.tech@gmail.com">Email <ArrowUpRight size={13} aria-hidden="true" /></Link>
              <a href="https://x.com/nathan1_01" target="_blank" rel="noopener noreferrer">X <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href="https://t.me/N_a_t_a_w" target="_blank" rel="noopener noreferrer">Telegram <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href="https://github.com/nataw-1" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
          </div>
        </Reveal>
        <Reveal className="footer-row-reveal footer-dock-reveal" direction="up" delay={0.14}>
          <nav className="site-footer__dock" aria-label="Footer dock navigation"><Dock className="footer-dock" items={footerDockItems} /></nav>
        </Reveal>
        <div className="footer-bottom">
          <p className="footer-note">Independent work and research. Project descriptions are authored by Nathan.</p>
          <span className="footer-copy">© NATHAN 2026</span>
        </div>
      </div>
    </footer>
  );
}
