import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "@/components/ResponsiveImage";
import PortfolioHeader from "../../components/PortfolioHeader";
import Link from "../../components/StaticLink";
import IdeasDemo from "../../components/IdeasDemo";
import "../../components/IdeasCase.css";

export const metadata: Metadata = {
  title: "From research to a clearer next step — Helen Shamraeva",
  description: "How I worked from research signals through exploration, prototypes and discussion to an idea-management workflow for Zernote.",
};

export default function IdeasCasePage() {
  return <main className="ideas-case-page" id="main-content" tabIndex={-1}>
    <PortfolioHeader />
    <header className="ideas-case-hero case-hero-simple">
      <Link href="/#featured-case-title" className="case-return case-navigation-button"><ArrowLeft size={18} aria-hidden="true" />Back to work</Link>
      <h1>From research<br /><em>to a clearer next step.</em></h1>
      <p className="case-hero-summary">How I worked from early signals to a connected idea-management workflow for Zernote.</p>
    </header>

    <section className="case-process-intro case-process-story" aria-labelledby="case-process-title">
      <div><h2 id="case-process-title">The work behind<br /><em>the interface.</em></h2><p>I design functional products step by step, even when things get complex. This case follows the work behind the screens: understanding the signals, exploring the problem, prototyping, questioning the design through research and discussion, and bringing the decisions together.</p></div>
      <Image src="/process-diagram.webp" alt="Design process: Define, Research, Develop, Measure and Refine" width={2170} height={725} sizes="(max-width:760px) 90vw, 800px" />
    </section>
    <nav className="case-process-navigation" aria-label="Case study chapters">
      <a href="#signals">Signals</a><span aria-hidden="true">→</span><a href="#explore">Explore</a><span aria-hidden="true">→</span><a href="#compare">Prototype</a><span aria-hidden="true">→</span><a href="#research">Research</a><span aria-hidden="true">→</span><a href="#discussion">Discuss</a><span aria-hidden="true">→</span><a href="#result">Result</a>
    </nav>

    <section className="case-editorial case-work-stage" id="signals"><div>
      <h2>Start with signals.<br /><em>Find the real question.</em></h2>
      <p>The starting point was the connection between research and product decisions. An interview can surface a need, a possible solution or a contradiction. Those are different signals, and an idea needs somewhere to keep that context.</p>
      <p>I framed the feature around a practical question: how can a team capture an idea without losing the reasons for exploring it?</p>
    </div></section>

    <section className="case-editorial case-work-stage" id="explore"><div>
      <h2>Understand the problem<br /><em>before arranging the screens.</em></h2>
      <p>I broke the workflow into three jobs: capture a thought, compare it with other ideas and examine its evidence. That gave each screen a purpose before the visual details were refined.</p>
      <p>The structure connects an idea to its description, folder, hypothesis, pain, priority and evidence. Jobs To Be Done fields keep the user’s context separate from a proposed solution.</p>
    </div></section>

    <section className="case-chapter" id="compare">
      <div className="case-editorial"><div>
        <h2>Make the thinking<br /><em>tangible in a prototype.</em></h2>
        <p>I explored the overview as a table so that ideas could be compared in one place. Names and idea types lead the scan; status, pain, priority, confidence and evidence support the next decision.</p>
        <p>Filters narrow the question. Table settings let the team choose the context it needs. Opening an idea leads to its evidence without making the overview carry every detail.</p>
      </div></div>
      <figure className="case-wide"><IdeasDemo /><figcaption>Explore the prototype: filter the list, change visible columns, edit priority or open an idea.</figcaption></figure>
    </section>

    <section className="case-editorial case-work-stage" id="research"><div>
      <h2>Take the prototype<br /><em>back to research.</em></h2>
      <p>The research questions follow the workflow: is the idea clear enough to understand, can its evidence be found, and does the assessment help a team decide what to investigate next?</p>
      <p>Supporting and contradicting signals stay separate. Confidence belongs beside the evidence, while an idea with no evidence can remain visible without appearing validated.</p>
    </div></section>

    <section className="case-chapter" id="evidence">
      <div className="case-editorial"><div>
        <h2>Keep the evidence<br /><em>close to the decision.</em></h2>
        <p>The detail view brings the hypothesis, supporting material and assessment together. Evidence is the main content; structured context stays in a quieter side column.</p>
        <p>This is where a team can move beyond a score and inspect the reasoning behind an idea.</p>
      </div></div>
      <figure className="case-wide"><IdeasDemo initialView="detail" /><figcaption>Idea detail: evidence on one side, user context and assessment on the other. The summaries shown are illustrative.</figcaption></figure>
    </section>

    <section className="case-editorial case-work-stage" id="discussion"><div>
      <h2>Discuss the choices.<br /><em>Refine the details.</em></h2>
      <p>The prototype gives discussions something concrete to work with: what needs to be visible while comparing ideas, which fields help formulate a hypothesis and what should happen when there is no evidence yet.</p>
      <p>The detailed layouts specify the smaller decisions too: full-text tooltips, editable priority, sorting, filtering, column visibility and the relationship between the table and the creation panel.</p>
    </div></section>

    <section className="case-chapter" id="capture">
      <div className="case-editorial"><div>
        <h2>Capture an idea.<br /><em>Leave room to learn.</em></h2>
        <p>The side panel keeps the list in context. It starts with a name and description, then separates the proposed solution from the signal that would support it.</p>
        <p>An idea can be created before its assessment is complete. It starts with no evidence, ready for research rather than presented as a proven answer.</p>
      </div></div>
      <figure className="case-wide"><IdeasDemo initialView="create" /><figcaption>Try creating an idea. Its details keep the proposed solution and validation signal together.</figcaption></figure>
    </section>

    <section className="case-editorial case-reflection case-work-stage" id="result"><div>
      <h2>One connected workflow.<br /><em>A clearer next step.</em></h2>
      <p>The result brings capture, comparison and evidence into one feature. Each view answers a different question, while keeping the path between an early signal and a product decision intact.</p>
      <p>The screens here retain the feature’s structure and interactions, reworked in my current visual style: neutral dark surfaces, rounded controls and colour reserved for meaningful signals.</p>
      <Link className="case-read case-navigation-button" href="/#featured-case-title"><ArrowLeft size={18} aria-hidden="true" />Back to work</Link>
    </div></section>

  </main>;
}
