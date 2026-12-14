import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { CursorImageTrail } from "@/components/unlumen-ui/cursor-image-trail";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Selected Works",
  description: "A curated collection of Nathan Daniel's projects and experiments across software, AI, Web3, and emerging technologies.",
  openGraph: {
    title: "Selected Works — Nathan Daniel",
    description: "Projects, products, and technical experiments across software, AI, Web3, and emerging technologies.",
  },
};

const works = [
  {
    id: "ahadu-labs",
    number: "01",
    eyebrow: "Ecosystem · AI / Web3 / Web4",
    title: "Ahadu Labs",
    description: "An AI, Web3, and Web4 venture studio exploring connected systems for building, securing, and governing autonomous technology.",
    tags: ["AI", "Web3", "Web4"],
    href: "/ahadu-labs/",
    cta: "Explore Ahadu Labs",
    imageSrc: "/ahadu-labs-brand.png",
    imageFit: "contain" as const,
    visual: "lab" as const,
  },
  {
    id: "vion",
    number: "02",
    eyebrow: "AI governance · Security",
    title: "VION Protocol",
    description: "An AI-agent governance and security project within Ahadu Labs. Its independent governance layer is designed to make autonomous agents more controllable, accountable, and secure by regulating what they may do.",
    tags: ["AI agents", "Governance", "Security"],
    href: "/ahadu-labs/",
    cta: "Explore the ecosystem",
    visual: "research" as const,
  },
  {
    id: "bunat",
    number: "03",
    eyebrow: "Coffee · Traceability · Export operations",
    title: "BuNat",
    description: "A professional Ethiopian coffee traceability and export operations platform. It records farm, origin, variety, processing, altitude, and quality; manages lots, inventory, procurement, production, orders, samples, and shipments; and connects secure buyer discovery and requests with QR verification, administrator tools, approvals, and audit history.",
    tags: ["Ethiopian coffee", "Traceability", "Operations"],
    href: "/work/#bunat",
    cta: "Project overview",
    imageSrc: "/bunat-wordmark.webp",
    imageFit: "contain" as const,
    visual: "lab" as const,
  },
  {
    id: "nexusx",
    number: "04",
    eyebrow: "Software · Digital experiences",
    title: "NexusX",
    description: "A premium digital showroom for luxury and high-performance automobiles, bespoke designs, and extraordinary craftsmanship from prestigious brands and refinement houses such as Mansory. It brings automotive storytelling and interactive vehicle exploration into a modern web experience.",
    tags: ["Frontend engineering", "Luxury digital", "Interactive web"],
    href: "/work/#nexusx",
    cta: "Project overview",
    visual: "research" as const,
  },
];

export default function WorkPage() {
  return (
    <main id="main">
      <section className="page-hero wrap work-page-hero">
        <div className="page-hero__inner">
          <p className="eyebrow">Selected works · software · AI · Web3 · systems</p>
          <h1>Selected<br /><span className="accent">works.</span></h1>
          <p className="page-hero__lede">A curated collection of projects, products, and technical experiments I've explored, designed, and developed across software, AI, Web3, and emerging technologies.</p>
          <p className="work-discipline-line">Engineering · experimentation · development</p>
        </div>
        <CursorImageTrail
          className="work-trail-stage"
          itemSize={112}
          trailLength={6}
          spawnDistance={90}
          rotationRange={10}
          items={[
            <img key="ahadu" src="/ahadu-labs-brand.png" alt="" />,
            <img key="bunat" src="/bunat-wordmark.webp" alt="" />,
          ]}
        >
          <span className="work-trail-stage__label">Move the pointer to preview selected work</span>
        </CursorImageTrail>
      </section>
      <section className="page-content">
        <div className="wrap">
          <Reveal className="section-heading">
            <div><p className="eyebrow">Engineering · experimentation · development</p><h2>Projects across connected fields.</h2></div>
            <p className="section-heading__aside">A growing portfolio of products, systems, and digital experiences.</p>
          </Reveal>
          <div className="project-grid bento-grid work-project-grid">
            {works.map((work) => <ProjectCard key={work.id} {...work} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
