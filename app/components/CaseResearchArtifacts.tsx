import { MessageSquare, Mic, CornerDownRight, ArrowRight, FileText, Search, Plus, SlidersHorizontal } from "lucide-react";
import "./CaseResearchArtifacts.css";

export function SignalArtifacts() {
  return <figure className="case-wide case-research-artifacts signal-artifacts" aria-label="Support and interview signals used to frame a research question">
    <article className="signal-source-card">
      <header><MessageSquare size={19} aria-hidden="true"/><span>Support conversations</span></header>
      <h3>Start with the friction.</h3>
      <div className="signal-thread"><span className="signal-avatar" aria-hidden="true">?</span><p>What is the person trying to do?<br/><span>Look for the task behind the request.</span></p></div>
      <div className="signal-thread"><CornerDownRight size={18} aria-hidden="true"/><p>Where does the workflow break?<br/><span>Keep the context and the workaround.</span></p></div>
      <footer><span className="signal-mini-dot"/>A request is a starting point for investigation.</footer>
    </article>
    <article className="signal-source-card signal-interview-card">
      <header><Mic size={19} aria-hidden="true"/><span>User interviews</span></header>
      <h3>Listen beyond the request.</h3>
      <div className="signal-interview-notes"><p>Context<span>What happened just before?</span></p><p>Behaviour<span>What did they actually do?</span></p><p>Consequence<span>Why did it matter?</span></p></div>
      <footer><span className="signal-mini-dot"/>Separate the observation from its interpretation.</footer>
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
    <div className="exploration-board-top"><span>Working through the problem</span><span>Questions → structure → sketches</span></div>
    <div className="exploration-notes">
      <article className="research-sticky"><span>The question</span><p>How does a research signal become a product decision?</p><svg viewBox="0 0 150 12" aria-hidden="true"><path d="M3 7 Q60 1 146 5 M5 10 Q80 5 142 9"/></svg></article>
      <ArrowRight className="exploration-connector" size={24} aria-hidden="true"/>
      <article className="research-sticky sticky-dark"><span>Keep separate</span><p>What we know.<br/>What we assume.<br/>What we need to test.</p></article>
      <ArrowRight className="exploration-connector" size={24} aria-hidden="true"/>
      <article className="research-sticky sticky-light"><span>Bring together</span><p>The idea.<br/>Its context.<br/>The evidence behind it.</p></article>
    </div>
    <div className="exploration-sketches">{([["capture","Capture a thought"],["compare","Compare the possibilities"],["inspect","Inspect the reasoning"]] as const).map(([variant,label])=><article key={variant}><Wireframe variant={variant}/><p>{label}</p></article>)}</div>
    <div className="exploration-bottom-note"><CornerDownRight size={17} aria-hidden="true"/><span>Three jobs. One connected workflow.</span></div>
  </figure>;
}

export function InterviewArtifacts() {
  return <figure className="case-wide case-research-artifacts interview-artifacts" aria-label="Interview guide and working notes for investigating the idea workflow">
    <article className="interview-guide">
      <header><FileText size={19} aria-hidden="true"/><span>Interview guide</span></header>
      <h3>A conversation,<br/><em>not a checklist.</em></h3>
      <ol><li><span>Start with a real situation</span><p>Walk me through the last time you turned a finding into an idea.</p></li><li><span>Follow what happened</span><p>Where did you keep it? What did you do next?</p></li><li><span>Explore the decision</span><p>What helped you decide it was worth pursuing?</p></li></ol>
    </article>
    <div className="interview-working-notes">
      <article className="interview-notepad"><header><Mic size={18} aria-hidden="true"/><span>During the interview</span></header><p>Ask for a recent example.</p><p>Follow the workaround.</p><p>Leave room for a surprise.</p><div className="notepad-empty-line"/><div className="notepad-empty-line"/></article>
      <article className="research-sticky interview-followup"><span>Before moving on</span><p>Observation ≠ interpretation.</p><small>Keep the original context. Mark the questions that need a follow-up.</small></article>
    </div>
  </figure>;
}
