import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Article template",
  description: "Reusable article layout for Nathan’s future notes and research. No article content has been supplied yet.",
  robots: { index: false, follow: true },
};

export default function ArticleTemplatePage() {
  return (
    <main id="main">
      <section className="page-hero wrap"><div className="page-hero__inner"><p className="eyebrow"><Link href="/thinking/">Knowledge Frontier</Link> / Draft template</p><h1>Article<br /><span className="accent">title.</span></h1><div className="meta-chips"><span className="meta-chip">Topic · to be added</span><span className="meta-chip">Date · to be added</span><span className="meta-chip">Status · template</span></div></div></section>
      <article className="article-layout page-content"><p className="article-lede">This page is a reusable layout, not a published article. Nathan will add a question, evidence, explanation, and sources before publication.</p><div className="article-placeholder">Draft template. Search indexing is disabled until Nathan provides and approves a real article.</div><h2>Question</h2><p>The article’s question and scope will be written here.</p><h2>Evidence and reasoning</h2><p>Nathan’s explanation, source material, and limitations will be presented here. Research claims will link to their sources.</p><h2>What follows</h2><p>Conclusions, open questions, or next steps will be clearly distinguished from established facts.</p><p><Link className="text-link" href="/thinking/">← Back to learning threads</Link></p></article>
    </main>
  );
}
