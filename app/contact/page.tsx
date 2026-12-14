import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Nathan",
  description: "Contact Nathan about software, AI, research, and collaboration at nathan.daniel.tech@gmail.com.",
  openGraph: { title: "Contact Nathan", description: "A route for project, research, and collaboration inquiries." },
};

export default function ContactPage() {
  return (
    <main id="main">
      <section className="page-hero wrap"><div className="contact-grid">
        <Reveal className="contact-copy" direction="left"><p className="eyebrow">Projects · research · collaboration</p><h1>Start a<br /><span className="accent">conversation.</span></h1><p>Use the public accounts below for project, research, and collaboration inquiries. Response times and availability are not guaranteed.</p></Reveal>
        <Reveal className="contact-panel" direction="right"><p className="eyebrow">Contact · public accounts</p><h2>Reach me online.</h2><p>For project, research, and collaboration inquiries.</p><div className="contact-social-list"><a href="mailto:nathan.daniel.tech@gmail.com"><span><strong>Email</strong><small>nathan.daniel.tech@gmail.com</small></span><ArrowUpRight aria-hidden="true" size={18}/></a><a href="https://x.com/nathan1_01" target="_blank" rel="noopener noreferrer"><span><strong>X</strong><small>@nathan1_01</small></span><ArrowUpRight aria-hidden="true" size={18}/></a><a href="https://www.reddit.com/user/No_Progress92/" target="_blank" rel="noopener noreferrer"><span><strong>Reddit</strong><small>u/No_Progress92</small></span><ArrowUpRight aria-hidden="true" size={18}/></a><a href="https://t.me/N_a_t_a_w" target="_blank" rel="noopener noreferrer"><span><strong>Telegram</strong><small>N_a_t_a_w</small></span><ArrowUpRight aria-hidden="true" size={18}/></a></div></Reveal>
      </div></section>
      <section className="section section--line"><div className="wrap"><p className="eyebrow">Before you reach out</p><h2 className="split-title">Bring a clear<br /><span className="accent">question.</span></h2><p className="page-hero__lede">Project ideas, technical collaboration, and research conversations are all possible topics. Availability and services will be stated only when Nathan confirms them.</p></div></section>
    </main>
  );
}
