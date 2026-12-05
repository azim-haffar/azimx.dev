import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function About() {
  return <section id="about" className="journal-section"><Container>
    <div className="r-section-heading"><h2>About</h2></div>
    <div className="about-compact">
      <div className="about-copy"><p>I’m interested in how systems behave when something fails.</p><p>In OrderFlow I chose to save an order and its outgoing event together. I tested that decision by replaying an event and checking that stock stayed put.</p><Link className="personal-story-link" href="/projects/orderflow#recovery-lab">Explore the recovery walkthrough<ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      <div className="education-compact"><p className="eyebrow">Education</p><h3>B.Sc. Software Engineering</h3><p>OSTİM Technical University · English-taught<br />Expected graduation August 2027</p><dl><div><dt>English</dt><dd>C1</dd></div><div><dt>German</dt><dd>B1 · Goethe speaking module</dd></div><div><dt>Turkish / Arabic</dt><dd>Native</dd></div></dl></div>
    </div>
    <Link className="figure-link" href="/learning-gallery">View certificates<ArrowUpRight size={16} aria-hidden="true" /></Link>
  </Container></section>;
}
