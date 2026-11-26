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
      <div><h2 id="case-process-title">The work behind<br /><em>the interface.</em></h2><p>The task was to introduce idea and hypothesis validation in Zernote. I approached it through Jobs To Be Done: when a team turns research into product choices, it needs to understand the need behind a suggestion, examine the evidence and decide what to investigate next. That job shaped the table, creation panel and idea page.</p></div>
      <Image src="/process-diagram.webp" alt="Design process: Define, Research, Develop, Measure and Refine" width={2170} height={725} sizes="(max-width:760px) 90vw, 800px" />
    </section>

    <section className="case-editorial case-work-stage" id="signals"><div>
      <h2>Start with the need.<br /><em>Go deeper than the request.</em></h2>
      <p>The starting point is the team’s job: turn interview material and support signals into a reasoned product decision. A request such as “extract JTBD automatically” names a solution. I first unpacked the need behind it: is the difficult part finding relevant moments, structuring a job, or checking the interpretation?</p>
      <p>That distinction gives the investigation a direction. Support requests reveal friction; interviews help explore the situation, the current workaround and the desired progress. I used “Automatic JTBD detection” as a thread through the screens to connect that context to a hypothesis, its validation signal and the evidence needed to assess it.</p>
    </div></section>

    <SignalArtifacts />

    <section className="case-editorial case-work-stage" id="explore"><div>
      <h2>Three views.<br /><em>One validation task.</em></h2>
      <p>I separated the feature into an overview, a creation panel and an idea page. The table answers “Which idea needs attention?” The panel answers “What are we proposing and how would we check it?” The page answers “What supports or challenges it?”</p>
      <p>I framed the core job as: “When reviewing research findings, I want to see which needs an idea addresses and what supports it, so I can choose what deserves further investigation.” On the idea page, “When / I want to / So that” preserves this situation, motivation and outcome separately from the proposed solution.</p>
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
        <p>“New idea” opens a side panel over the table. Hypothesis, JTBD and No template support different starting points; the library explains the selected structure. For the JTBD idea, situation, desired progress and outcome stay separate from the proposed automation and its validation signal.</p>
        <p>Once a title and description are entered, the AI-assisted flow offers draft fields to review and apply without replacing existing work. Pain and priority can also remain unset. Creating the idea opens its page with “No evidence”, ready to connect the proposal to research.</p>
      </div></div>
      <figure className="case-wide"><IdeasDemo initialView="create" /></figure>
    </section>

    <section className="case-chapter" id="evidence">
      <div className="case-editorial"><div>
        <h2>Keep the evidence<br /><em>close to the decision.</em></h2>
        <p>Opening automatic JTBD detection changes the task from comparing ideas to examining one hypothesis. Evidence occupies the main column; the folder, JTBD context, proposed solution, validation signal and assessment stay together on the right.</p>
        <p>Supporting, neutral and contradicting signals remain distinct, with filters, expandable excerpts and links to their source material. Details can be edited alongside the evidence; change history keeps track of those edits. The search state shows progress while signals and connections are being gathered.</p>
      </div></div>
      <figure className="case-wide"><IdeasDemo initialView="detail" /></figure>
    </section>

    <section className="case-editorial case-work-stage" id="research"><div>
      <h2>Test the flow.<br /><em>Not just the individual screens.</em></h2>
      <p>I structured the prototype review around a concrete task: find automatic JTBD detection in the table, explain its current assessment, open the idea and inspect the evidence. A second task follows a new hypothesis from the creation panel into its empty detail page.</p>
      <p>The review returns to the job: can a person explain the need behind the JTBD idea and decide what to investigate next? I would look for confusion between pain and priority, overlooked contradicting signals, or “No evidence” being read as “Refuted”. Those are specific points where the interface could distort the decision.</p>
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
      <p>The design connects the table, creation panel and idea page around the team’s job: move from an insight to a hypothesis that can be examined. The need remains visible alongside the proposed solution, while supporting and contradicting evidence helps the team choose the next investigation.</p>
      <p>The outcome shown here is the designed workflow and its interaction states. The table stays compact, the form gives the hypothesis structure, and the detail page makes room for the reasoning behind the decision.</p>
      <Link className="case-read case-navigation-button" href="/#featured-case-title"><ArrowLeft size={18} aria-hidden="true" />Back to work</Link>
    </div></section>

  </main>;
}
