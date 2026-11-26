import { MessageSquare, Mic, CornerDownRight, ArrowRight, FileText, Search, Plus, SlidersHorizontal } from "lucide-react";
import "./CaseResearchArtifacts.css";

export function SignalArtifacts() {
  return <figure className="case-wide case-research-artifacts signal-artifacts" aria-label="Source material to examine when evaluating automatic JTBD detection">
    <article className="signal-source-card">
      <header><MessageSquare size={19} aria-hidden="true"/><span>Support conversations</span></header>
      <h3>A request is not validation.</h3>
      <div className="signal-thread"><span className="signal-avatar" aria-hidden="true">?</span><p>Request to examine<br/><span>Extract JTBD from interview transcripts automatically.</span></p></div>
      <div className="signal-thread"><CornerDownRight size={18} aria-hidden="true"/><p>Question behind the request<br/><span>Is the difficulty finding the job, structuring it, or reviewing the result?</span></p></div>
      <footer><span className="signal-mini-dot"/>Keep the source linked to the hypothesis.</footer>
    </article>
    <article className="signal-source-card signal-interview-card">
      <header><Mic size={19} aria-hidden="true"/><span>User interviews</span></header>
      <h3>Check the job behind automation.</h3>
      <div className="signal-interview-notes"><p>Context<span>Reviewing an interview transcript.</span></p><p>Task<span>Identify the situation, motivation and desired outcome.</span></p><p>Question to investigate<span>Would a generated suggestion help, and how would it be checked?</span></p></div>
      <footer><span className="signal-mini-dot"/>Need for synthesis ≠ evidence for automation.</footer>
    </article>
  </figure>;
}

function Wireframe({variant}:{variant:"capture"|"compare"|"inspect"}) {
  return <div className={`artifact-wireframe wireframe-${variant}`} aria-hidden="true">
    <div className="wireframe-bar"><span/><span/><span/></div>
    {variant==="compare"?<><div className="wireframe-tools"><span><Search size={11}/></span><Plus size={12}/><SlidersHorizontal size={12}/></div><div className="wireframe-table">{[0,1,2,3].map(n=><div key={n}><i/><span/><b/><b/></div>)}</div></>:variant==="capture"?<><div className="wireframe-background-lines"><i/><i/><i/></div><div className="wireframe-drawer"><b/><i/><i className="wireframe-textarea"/><i/><span/></div></>:<><div className="wireframe-title-line"/><div className="wireframe-detail-grid"><div><i/><i/><i/></div><aside><b/><i/><i/><i/></aside></div></>}
  </div>;
}

export function ExplorationArtifacts() {
  return <figure className="case-wide case-research-artifacts exploration-artifacts" aria-label="Exploration board with questions, connected notes and three interface sketches">
    <div className="exploration-board-top"><span>Structuring idea validation</span><span>Table → creation → idea page</span></div>
    <div className="exploration-notes">
      <article className="research-sticky"><span>The question</span><p>How can the team evaluate automatic JTBD detection before prioritising it?</p><svg viewBox="0 0 150 12" aria-hidden="true"><path d="M3 7 Q60 1 146 5 M5 10 Q80 5 142 9"/></svg></article>
      <ArrowRight className="exploration-connector" size={24} aria-hidden="true"/>
      <article className="research-sticky sticky-dark"><span>Keep separate</span><p>Job: synthesise interviews.<br/>Proposal: detect JTBD.<br/>Check: review the output.</p></article>
      <ArrowRight className="exploration-connector" size={24} aria-hidden="true"/>
      <article className="research-sticky sticky-light"><span>Bring together</span><p>Table: compare.<br/>Panel: formulate.<br/>Page: examine evidence.</p></article>
    </div>
    <div className="exploration-sketches">{([["capture","Formulate the JTBD hypothesis"],["compare","Compare pain, priority and evidence"],["inspect","Inspect supporting and opposing signals"]] as const).map(([variant,label])=><article key={variant}><Wireframe variant={variant}/><p>{label}</p></article>)}</div>
    <div className="exploration-bottom-note"><CornerDownRight size={17} aria-hidden="true"/><span>The same hypothesis stays connected across all three views.</span></div>
  </figure>;
}

export function InterviewArtifacts() {
  return <figure className="case-wide case-research-artifacts interview-artifacts" aria-label="Prototype review tasks for the idea validation feature">
    <article className="interview-guide">
      <header><FileText size={19} aria-hidden="true"/><span>Prototype review</span></header>
      <h3>Follow one idea<br/><em>through the feature.</em></h3>
      <ol><li><span>Find and compare</span><p>Find automatic JTBD detection. What do its status, priority and evidence tell you?</p></li><li><span>Inspect the hypothesis</span><p>Open the idea. Which signals support it, and which ones challenge it?</p></li><li><span>Create the next idea</span><p>Create a hypothesis for reviewing generated JTBD. What would you put in “Solution” and “Validation signal”?</p></li></ol>
    </article>
    <div className="interview-working-notes">
      <article className="interview-notepad"><header><Mic size={18} aria-hidden="true"/><span>What to watch in the review</span></header><p>Does pain get confused with priority?</p><p>Are contradicting signals noticed?</p><p>Is “No evidence” read as untested?</p><div className="notepad-empty-line"/><div className="notepad-empty-line"/></article>
      <article className="research-sticky interview-followup"><span>Design question</span><p>Can someone explain the assessment?</p><small>If the scores need a verbal explanation, the labels and the path to evidence need another pass.</small></article>
    </div>
  </figure>;
}

export function DiscussionArtifacts() {
  return <figure className="case-wide case-research-artifacts signal-artifacts discussion-artifacts" aria-label="Product and engineering questions for the idea validation workflow">
    <article className="signal-source-card">
      <header><MessageSquare size={19} aria-hidden="true"/><span>Product review</span></header>
      <h3>Agree what validation means.</h3>
      <div className="signal-interview-notes"><p>Status rules<span>When does the JTBD hypothesis move from signals found to validated or refuted?</span></p><p>Evidence and confidence<span>What makes a signal relevant, and how is confidence assessed?</span></p><p>Decision ownership<span>Who changes priority after reviewing the evidence?</span></p></div>
      <footer><span className="signal-mini-dot"/>A product decision needs more than a mention count.</footer>
    </article>
    <article className="signal-source-card">
      <header><SlidersHorizontal size={19} aria-hidden="true"/><span>Engineering review</span></header>
      <h3>Define the behaviour between views.</h3>
      <div className="signal-interview-notes"><p>Evidence model<span>Link sources to an idea and distinguish support from contradiction.</span></p><p>Saving changes<span>Confirm persistence, loading and error handling for creation and inline priority edits.</span></p><p>Return to the list<span>Decide how the new idea appears with the current filters and sort order.</span></p></div>
      <footer><span className="signal-mini-dot"/>Agree the first release scope and the states needed for handoff.</footer>
    </article>
  </figure>;
}
