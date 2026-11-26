import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "@/components/ResponsiveImage";
import PortfolioHeader from "../../components/PortfolioHeader";
import Link from "../../components/StaticLink";
import IdeasDemo from "../../components/IdeasDemo";
import { SignalArtifacts, ExplorationArtifacts, InterviewArtifacts, DiscussionArtifacts } from "../../components/CaseResearchArtifacts";
import "../../components/IdeasCase.css";

export const metadata: Metadata = {
  title: "From research to a clearer next step — Helen Shamraeva",
  description: "Designing idea and hypothesis validation in Zernote: the comparison table, creation flow and evidence-led idea page.",
};

export default function IdeasCasePage() {
  return <main className="ideas-case-page" id="main-content" tabIndex={-1}>
    <PortfolioHeader />
    <header className="ideas-case-hero case-hero-simple">
      <Link href="/#featured-case-title" className="case-return case-navigation-button"><ArrowLeft size={18} aria-hidden="true" />Back to work</Link>
      <h1>From research<br /><em>to a clearer next step.</em></h1>
      <p className="case-hero-summary">Designing idea validation in Zernote: a comparison table, a creation flow and an evidence-led idea page.</p>
    </header>

    <section className="case-process-intro case-process-story" aria-labelledby="case-process-title">
      <div><h2 id="case-process-title">The work behind<br /><em>the interface.</em></h2><p>The task was to introduce a way to evaluate ideas and hypotheses inside Zernote. I connected three parts of the feature: the table where a team compares ideas, the panel where it formulates a new hypothesis, and the idea page where it examines supporting and contradicting evidence.</p></div>
      <Image src="/process-diagram.webp" alt="Design process: Define, Research, Develop, Measure and Refine" width={2170} height={725} sizes="(max-width:760px) 90vw, 800px" />
    </section>

    <section className="case-editorial case-work-stage" id="signals"><div>
      <h2>An idea is a proposal.<br /><em>What makes it worth pursuing?</em></h2>
      <p>The feature needed to distinguish a promising suggestion from a hypothesis with evidence behind it. “Automatic JTBD detection”, for example, proposes extracting Jobs To Be Done from interviews. Its title alone does not explain which problem it solves or whether the research supports that solution.</p>
      <p>I used that idea as a thread through the flow: record the proposed solution, define a validation signal, then inspect the evidence before deciding its priority. Support requests and interview material belong with the idea as sources to examine, rather than becoming proof simply because they mention a similar need.</p>
    </div></section>

    <SignalArtifacts />

    <section className="case-editorial case-work-stage" id="explore"><div>
      <h2>Three views.<br /><em>One validation task.</em></h2>
      <p>I separated the feature into an overview, a creation panel and an idea page. The table answers “Which idea needs attention?” The panel answers “What are we proposing and how would we check it?” The page answers “What supports or challenges it?”</p>
      <p>For automatic JTBD detection, the user’s job is to turn interview material into usable findings; automation is one possible solution. Keeping that context separate from the proposal prevents a feature request from defining the problem too early.</p>
    </div></section>

    <ExplorationArtifacts />

    <section className="case-chapter" id="compare">
      <div className="case-editorial"><div>
        <h2>Compare ideas.<br /><em>Keep the evidence visible.</em></h2>
        <p>The table puts “Automatic JTBD detection” alongside ideas such as an export option. Pain describes the problem’s severity; priority expresses the team’s choice. Status, confidence and the two evidence counts make it possible to compare those choices with the research behind them.</p>
        <p>I kept priority editable in the row, added sorting for pain, priority and confidence, and placed filters beside search. Folder and status filters narrow a review; column settings reduce the information on screen. Long names reveal their full text, and opening a row leads to the reasoning behind its scores.</p>
      </div></div>
      <figure className="case-wide"><IdeasDemo /></figure>
    </section>

    <section className="case-chapter" id="capture">
      <div className="case-editorial"><div>
        <h2>Capture an idea.<br /><em>Leave room to learn.</em></h2>
        <p>“New idea” opens a side panel over the table, preserving the list as context. Name, description and folder establish the idea; the hypothesis template separates “extract JTBD from interviews” from the observable signal that would make that proposal worth pursuing.</p>
        <p>Pain and priority can remain unset while the hypothesis is being formed. Creating the idea opens its detail page with “No evidence”, giving the team a place to connect research without implying that the new proposal has already been validated.</p>
      </div></div>
      <figure className="case-wide"><IdeasDemo initialView="create" /></figure>
    </section>

    <section className="case-chapter" id="evidence">
      <div className="case-editorial"><div>
        <h2>Keep the evidence<br /><em>close to the decision.</em></h2>
        <p>Opening automatic JTBD detection changes the task from comparing ideas to examining one hypothesis. Evidence occupies the main column; the folder, JTBD context, proposed solution, validation signal and assessment stay together on the right.</p>
        <p>Supporting and contradicting material remain separate so the team can inspect both sides. The page also needs a useful starting state: a newly created idea has no evidence yet, without looking like a failed hypothesis.</p>
      </div></div>
      <figure className="case-wide"><IdeasDemo initialView="detail" /></figure>
    </section>

    <section className="case-editorial case-work-stage" id="research"><div>
      <h2>Test the flow.<br /><em>Not just the individual screens.</em></h2>
      <p>I structured the prototype review around a concrete task: find automatic JTBD detection in the table, explain its current assessment, open the idea and inspect the evidence. A second task follows a new hypothesis from the creation panel into its empty detail page.</p>
      <p>The questions are specific to this feature: can someone distinguish pain from priority, notice the contradicting signals, and recognise that “No evidence” does not mean “Refuted”? These checks focus the review on whether the validation model is understandable.</p>
    </div></section>

    <InterviewArtifacts />

    <section className="case-editorial case-work-stage" id="discussion"><div>
      <h2>Review the logic<br /><em>with product and engineering.</em></h2>
      <p>For a product review, I would use the JTBD idea to discuss what qualifies as a supporting or contradicting signal, who sets priority, and what allows a hypothesis to become validated or refuted. Confidence needs an agreed meaning; a count of mentions alone should not silently determine the product decision.</p>
      <p>With developers, the same flow makes implementation questions concrete: how evidence links to an idea, which values are stored or calculated, how a priority edit is saved, and how creation returns the new item to the table. Empty states, loading, save errors and long content also need agreement before handoff.</p>
    </div></section>

    <DiscussionArtifacts />

    <section className="case-editorial case-reflection case-work-stage" id="result"><div>
      <h2>One connected workflow.<br /><em>A clearer next step.</em></h2>
      <p>The design connects the table, creation panel and idea page around one task: evaluating a hypothesis. A team can compare the JTBD idea, inspect what supports and challenges it, and capture another proposal without losing the distinction between an assumption and evidence.</p>
      <p>The outcome shown here is the designed workflow and its interaction states. The table stays compact, the form gives the hypothesis structure, and the detail page makes room for the reasoning behind the decision.</p>
      <Link className="case-read case-navigation-button" href="/#featured-case-title"><ArrowLeft size={18} aria-hidden="true" />Back to work</Link>
    </div></section>

  </main>;
}
