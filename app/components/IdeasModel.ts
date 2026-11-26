export type Template = "Hypothesis" | "JTBD" | "No template";
export type Evidence = {id:string;title:string;text:string;kind:"Supporting"|"Neutral"|"Contradicting";source:string;count:number};
export type HistoryEntry={action:string;time:string};
export type Idea={name:string;description:string;status:string;pain:number;priority:number;folder:string;confidence:number;positive:number;negative:number;template?:Template;segment?:string;problem?:string;when?:string;want?:string;outcome?:string;solution?:string;signal?:string;notes?:string;source?:string;evidence?:Evidence[];history?:HistoryEntry[]};
export const ratingOptions=[{value:"0",label:"Not set"},...[1,2,3,4,5].map(n=>({value:String(n),label:`${n} / 5`}))];
export const initialIdeas:Idea[]=[
{name:"Automatic JTBD detection",description:"Extract Jobs To Be Done from interviews and turn research into product decisions.",status:"Signals found",pain:5,priority:5,folder:"Research",confidence:20,positive:1,negative:2,template:"JTBD",when:"Reviewing interview transcripts",want:"Identify the situation, motivation and desired outcome behind a request",outcome:"Turn interview material into research findings I can review",solution:"Suggest JTBD statements from the interview, with links to the original context",signal:"Researchers can review the suggested job against the original interview",source:"Interview synthesis: automatic JTBD detection"},
{name:"Understanding user goals",description:"Bring the context behind each user task into focus.",status:"No evidence",pain:2,priority:2,folder:"Transcriber",confidence:0,positive:0,negative:0},
{name:"Add an export option",description:"Help teams share research outside their workspace.",status:"Signals found",pain:3,priority:4,folder:"Research",confidence:0,positive:9,negative:2},
{name:"Hypothesis 1",description:"A hypothesis ready to be evaluated against research.",status:"Refuted",pain:3,priority:4,folder:"Test",confidence:0,positive:0,negative:0},
{name:"User motivation",description:"Understand what makes a user take the next step.",status:"No evidence",pain:1,priority:3,folder:"Transcriber",confidence:0,positive:0,negative:0},
{name:"A clearer research workflow",description:"Keep findings and product ideas connected.",status:"Validated",pain:5,priority:5,folder:"Research",confidence:100,positive:13,negative:2}];
