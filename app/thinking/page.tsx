import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AnimatedList } from "@/components/ui/animated-list";
import MacTerminal, { type TerminalLine } from "@/components/smoothui/mac-terminal";
import { VerticalMarquee } from "@/components/unlumen-ui/vertical-marquee";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Knowledge Frontier",
  description: "Nathan’s independent learning and research interests: quantum computing, markets, cognition, automation, autonomous software, robotics, and business.",
  openGraph: { title: "Knowledge Frontier — Nathan", description: "Independent learning, research, and exploration across multiple disciplines." },
};

const interests = [
  { topic: "Computing", title: "Quantum computing", text: "A technical and scientific area Nathan wants to understand deeply." },
  { topic: "Markets", title: "Quantitative trading", text: "Research into systematic and data-driven approaches to financial markets." },
  { topic: "Cognition", title: "Psychology · cognitive science · neuroscience", text: "Three connected areas Nathan groups under an interest in understanding the human brain." },
  { topic: "Systems", title: "Autonomous software", text: "Software systems that can operate with some degree of autonomy." },
  { topic: "Systems", title: "Automation", text: "Exploring ways to connect tools and processes so useful work can run with less manual repetition." },
  { topic: "Engineering", title: "Robotics engineering", text: "An ongoing interest in the design and engineering of robotic systems." },
  { topic: "Organizations", title: "Building and managing businesses", text: "Business knowledge, sales, marketing, and the work of growing organizations." },
];

const sampleSession: TerminalLine[] = [
  { id: "c1", type: "comment", text: "# Illustrative interface preview — not a real shell session" },
  { id: "c2", type: "command", text: "nathan explore --topic quantum-computing" },
  { id: "o1", type: "output", text: "Learning interest: quantum computing" },
  { id: "c3", type: "command", text: "nathan explore --topic autonomous-software" },
  { id: "o2", type: "success", text: "Learning interest: autonomous software" },
];

export default function ThinkingPage() {
  return (
    <main id="main">
      <section className="page-hero wrap"><div className="page-hero__inner"><p className="eyebrow">Independent learning · research · exploration</p><h1>Knowledge<br /><span className="accent">Frontier.</span></h1><p className="page-hero__lede">These are the domains I study and research to build deep understanding and work toward mastery. My side-learning and exploration span multiple disciplines.</p></div></section>
      <section className="page-content"><div className="wrap">
        <Reveal className="section-heading"><div><p className="eyebrow">Knowledge frontier</p><h2>Domains I’m exploring.</h2></div><p className="section-heading__aside">I study and research these subjects independently, over time.</p></Reveal>
        <AnimatedList
          className="note-list"
          role="list"
          aria-label="Current learning and research interests"
          delay={650}
        >
          {interests.map((item) => (
            <article className="note-card" role="listitem" key={item.title}>
              <span className="note-card__meta">{item.topic}</span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
              <ArrowUpRight className="note-card__arrow" size={17} aria-hidden="true" />
            </article>
          ))}
        </AnimatedList>
        <Reveal><div className="disclaimer">These are ongoing interests in learning, research, and exploration—not claims of completed mastery.</div></Reveal>
        <Reveal className="research-org-reveal"><div className="org-profile-card"><Image src="/n-ai-web3-lab-avatar.jpg" alt="N AI + Web3 Lab GitHub organization avatar" width={76} height={76} className="org-profile-avatar"/><div className="org-profile-copy"><p className="eyebrow">Research lab · official profiles</p><h2>N AI + Web3 Lab</h2><p>Follow the research lab across its shared public accounts.</p><div className="org-profile-links"><a href="https://x.com/nataw_1" target="_blank" rel="noopener noreferrer">X · @nataw_1 ↗</a><a href="https://github.com/n-ai-web3-lab" target="_blank" rel="noopener noreferrer">GitHub · n-ai-web3-lab ↗</a></div></div></div></Reveal>
        <section aria-labelledby="marquee-title" className="research-marquee-section">
          <Reveal><p className="eyebrow">Research streams</p><h2 id="marquee-title">Interests in motion.</h2><VerticalMarquee items={interests.map((item, index) => ({ ...item, id: `interest-${index}` }))} /></Reveal>
        </section>
        <section aria-labelledby="research-terminal-title" className="research-terminal-section">
          <Reveal><p className="eyebrow">Interface study</p><h2 id="research-terminal-title">A terminal for exploring ideas.</h2><p className="muted">Illustrative UI preview, not a record of commands or completed research.</p><MacTerminal lines={sampleSession} title="research-session — sample" theme="dark" autoPlay typingSpeed={22} /></Reveal>
        </section>
      </div></section>
      <section className="cta-band wrap"><div><p className="eyebrow">A connected initiative</p><h2>Some of these questions meet at Ahadu Labs.</h2></div><Link className="button-link" href="/ahadu-labs/">Explore Ahadu Labs <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
