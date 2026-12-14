import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import GitHubStarsAnimation from "@/components/smoothui/github-stars-animation";
import { GitHubContributionCalendar } from "@/components/github-contribution-calendar";
import { FileTree, type FileTreeElement } from "@/components/unlumen-ui/file-tree";
import ReviewsCarousel, { type Review } from "@/components/smoothui/reviews-carousel";
import FolderReveal from "@/components/smoothui/folder-reveal";
import { Reveal } from "@/components/reveal";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Nathan",
  description: "Meet Nathan, an independent builder and founder of Ahadu Labs, exploring software, AI, Web3, and research.",
  openGraph: { title: "About Nathan", description: "Background, current focus, and the ideas behind Nathan’s work." },
};

const portfolioFiles: FileTreeElement[] = [
  { id: "nath-tsx", name: "nath.tsx", highlight: true },
  { id: "nath-css", name: "nath.css" },
];

const reviewPlaceholders: Review[] = [
  { id: "review-placeholder-1", author: "Review placeholder", title: "Approved attribution to add", body: "A real, approved recommendation will appear here when one is provided. No testimonial has been supplied yet." },
];

const personalAccounts = [
  { label: "X", handle: "@nathan1_01", href: "https://x.com/nathan1_01" },
  { label: "Reddit", handle: "u/No_Progress92", href: "https://www.reddit.com/user/No_Progress92/" },
  { label: "Telegram", handle: "N_a_t_a_w", href: "https://t.me/N_a_t_a_w" },
];

export default function AboutPage() {
  return (
    <main id="main" className="about-page">
      <section className="page-hero wrap">
        <div className="page-hero__inner">
          <p className="eyebrow">Independent builder · founder</p>
          <h1>About<br /><span className="accent">Nathan.</span></h1>
          <p className="page-hero__lede">Advanced software engineer, AI engineer, Web3 engineer, Web4 researcher, financial-markets trader, and founder of Ahadu Labs.</p>
        </div>
      </section>

      <section className="page-content">
        <div className="wrap about-grid">
          <Reveal className="about-aside" direction="left">
            <Image className="about-portrait" src="/nathpic.jpg" alt="Nathan, independent builder and founder" width={400} height={400} priority />
            <p className="eyebrow" style={{ marginTop: 22 }}>Builder · Engineer · Founder</p>
          </Reveal>
          <Reveal className="about-copy" direction="right">
            <p className="eyebrow">The direction</p>
            <h2>Build. Learn.<br /><span className="accent">Make it useful.</span></h2>
            <p>I’m Nathan. I focus on independent technical work and research while building toward deeper expertise and the long-term direction behind Ahadu Labs.</p>
            <p className="muted">This portfolio separates what I’m working on, what I’m learning, and what I can demonstrate. The project pages use my own descriptions and evidence.</p>
            <h2>Areas I’m exploring</h2>
            <ul className="about-points">
              <li><strong>Build</strong><span>Software systems, AI, and Web3 projects.</span></li>
              <li><strong>Research</strong><span>Technology, autonomous software, quantitative methods, and cognition.</span></li>
              <li><strong>Founder</strong><span>Developing Ahadu Labs as a long-term ecosystem initiative.</span></li>
            </ul>
            <h2>What I do</h2>
            <ul className="about-points about-roles">
              <li><strong>Engineering</strong><span>Advanced software engineer</span></li>
              <li><strong>AI</strong><span>AI engineer</span></li>
              <li><strong>Web3</strong><span>Web3 engineer</span></li>
              <li><strong>Web4</strong><span>Web4 researcher</span></li>
              <li><strong>Markets</strong><span>Financial-markets trader</span></li>
              <li><strong>Founder</strong><span>Founder of Ahadu Labs</span></li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="activity-heading" className="activity-section">
        <div className="wrap">
          <Reveal className="activity-intro">
            <p className="eyebrow">Developer activity</p>
            <div className="activity-title-row"><h2 id="activity-heading">GitHub profile</h2><span className="activity-status"><span aria-hidden="true" /> Public profile</span></div>
            <p className="activity-lede">My public profile and open-source work.</p>
          </Reveal>
          <Reveal className="github-profile-card" delay={90}>
            <a className="github-profile-link" href="https://github.com/nataw-1" rel="noopener noreferrer" target="_blank"><span className="github-profile-mark" aria-hidden="true">GH</span><span><strong>nataw-1</strong><small>View my GitHub profile</small></span><span aria-hidden="true">↗</span></a>
            <div className="github-featured-repo"><span className="eyebrow">Pinned repository</span><h3>VION Protocol</h3><p>Constitutional governance runtime for autonomous AI agents.</p><GitHubStarsAnimation owner="nataw-1" repo="Vion-Protocol" showAvatars={false} /></div>
            <GitHubContributionCalendar />
          </Reveal>
        </div>
      </section>

      <section className="page-content social-accounts-section" aria-labelledby="personal-accounts-title">
        <div className="wrap">
          <Reveal className="section-heading"><div><p className="eyebrow">Elsewhere online</p><h2 id="personal-accounts-title">Find me on.</h2></div><p className="section-heading__aside">Personal accounts shared by Nathan.</p></Reveal>
          <div className="social-account-grid">{personalAccounts.map((account) => <a className="social-account-card" href={account.href} key={account.href} target="_blank" rel="noopener noreferrer"><span><strong>{account.label}</strong><small>{account.handle}</small></span><ArrowUpRight aria-hidden="true" size={18} /></a>)}</div>
        </div>
      </section>

      <section aria-labelledby="reviews-title" className="page-content reviews-section"><div className="wrap"><p className="eyebrow">Recommendations</p><h2 id="reviews-title">Notes from collaborators.</h2><p className="muted">This space is ready for real, approved reviews.</p><ReviewsCarousel className="reviews-carousel" height="250px" reviews={reviewPlaceholders} showIndicators={false} showNavigation={false} /></div></section>

      <section aria-labelledby="folder-title" className="page-content folder-section"><div className="wrap"><p className="eyebrow">Portfolio files</p><h2 id="folder-title">The work folder.</h2><p className="muted">Open the folder to see the items reserved for verified project material.</p><div className="folder-demo"><FolderReveal label="Portfolio project files, placeholders" color="slate" size={280} trigger="click" items={[{id:"case-study",content:<div className="folder-placeholder"><strong>Case study</strong><span>Details to add</span></div>},{id:"project-notes",content:<div className="folder-placeholder"><strong>Project notes</strong><span>Details to add</span></div>},{id:"artifacts",content:<div className="folder-placeholder"><strong>Project artifacts</strong><span>Files to add</span></div>}]} /></div></div></section>

      <section className="page-content source-map-section"><div className="wrap"><p className="eyebrow">Under the surface</p><h2>Portfolio source map.</h2><p className="muted">A simple source map with the two core files.</p><div className="source-map-panel"><FileTree elements={portfolioFiles} highlightColor="#c8ff00" /></div></div></section>

      <section className="cta-band wrap"><div><p className="eyebrow">Explore</p><h2>See the work behind the ideas.</h2></div><Link className="button-link" href="/work/">Selected work <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
