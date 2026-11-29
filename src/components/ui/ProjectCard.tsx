import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  const training = project.slug === "ml-training-inspector";
  const retail = project.slug === "skina";
  const question = training ? "What changed between two runs?" : retail ? "Who chooses the basket?" : "Who gets the last seat?";
  return <article className={training ? "study-spread study-wide" : "study-spread"}>
    <div className="study-intro"><p className="figure-source">{project.title}</p><h3>{question}</h3>
      {!training && !retail && <figure className="seat-sequence"><figcaption className="figure-source">Illustrative sequence · One seat available</figcaption><dl><div><dt>Request A</dt><dd>Locks the event and holds the seat.</dd></div><div><dt>Request B</dt><dd>Waits for the lock, then sees zero seats available.</dd></div></dl></figure>}
      <p>{training ? "I compared two saved synthetic CPU runs and checked how the dashboard displayed differences in their settings and metrics." : retail ? "I built a fictional retail advisor where rules select the products and a separate layer explains the selection." : "I built a reservation system that locks event inventory before resolving competing seat requests."}</p>
      <Link href={project.caseStudyHref} className="figure-link">Read the {project.title} case study ↗</Link>
      {training && project.github.href && <a className="figure-link" href={project.github.href}>Source code ↗</a>}
    </div>
    {retail && <figure className="basket-note"><figcaption>Fictional basket · Selection rules</figcaption><dl><div><dt>Catalog</dt><dd>Fictional</dd></div><div><dt>Budget &amp; category</dt><dd>Rule checks</dd></div><div><dt>Products &amp; total</dt><dd>Fixed by rules</dd></div></dl><p>↳ The local interface explains the selected basket with mocked text.</p></figure>}
    {!retail && project.imageSrc && <a href={project.imageSrc} className="study-capture"><Image src={training ? project.imageSrc : "/projects/seatledger-workshop.webp"} width={training ? project.imageWidth : 570} height={training ? project.imageHeight : 292} alt={training ? project.imageAlt ?? project.title : "Synthetic community workshop showing capacity and the seat hold window"} sizes="(min-width: 900px) 620px, 94vw" /><span>{training ? "Open full-size dashboard screenshot" : "Open synthetic demo screenshot"} ↗</span></a>}
    {!training && !retail && <div className="seat-demo">{project.liveDemo.href && <a className="figure-link" href={project.liveDemo.href}>Open hosted demo ↗</a>}<small>Shared synthetic data. Startup may take a minute. Booking may be closed.</small></div>}
  </article>;
}
