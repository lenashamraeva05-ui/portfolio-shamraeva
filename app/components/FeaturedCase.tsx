import { ArrowUpRight } from "lucide-react";
import Link from "./StaticLink";
import IdeasPreview from "./IdeasPreview";
import "./IdeasCase.css";
export default function FeaturedCase(){return <section className="featured-case" aria-labelledby="featured-case-title" data-analytics-section="behind_the_design"><div className="featured-case-intro"><h2 id="featured-case-title">Behind the design.</h2><p>A closer look at how I connect research, product structure and interface decisions.</p></div><Link href="/work/ideas/" className="featured-case-link"><div className="featured-case-cover" aria-hidden="true"><div className="featured-case-cover-screen"><IdeasPreview/></div></div><div className="featured-case-bottom"><div><h3>From research to a clearer next step.</h3><p>Creating ideas, weighing evidence and deciding what deserves attention.</p></div><span className="case-read case-navigation-button">Explore the case <ArrowUpRight size={20} aria-hidden="true"/></span></div></Link></section>;}
