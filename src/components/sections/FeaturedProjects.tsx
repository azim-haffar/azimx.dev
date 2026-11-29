import { AIExplorer } from "@/components/ui/AIExplorer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

const featuredSlugs = ["ml-training-inspector", "skina", "seatledger"];

export function FeaturedProjects() {
  const find = (slug: string) => projects.find(project => project.slug === slug)!;
  return <section id="projects" className="r-section"><Container>
    <div className="r-section-heading"><h2>Selected engineering studies</h2></div>
    <div className="notebook-studies">{featuredSlugs.map(slug => <ProjectCard key={slug} project={find(slug)} />)}</div>
    <details className="r-more-heading"><summary className="min-h-11 cursor-pointer">All projects</summary>
      <ul className="r-project-index">
        {projects.filter(project => !featuredSlugs.includes(project.slug)).map(project => (
          <li key={project.slug}>
            <Link href={project.caseStudyHref}>Read the {project.title} case study <ArrowRight size={16} aria-hidden="true" /></Link>
          </li>
        ))}
      </ul>
    </details>
    <details className="r-hero-explorer"><summary>Explore my AI &amp; ML work</summary><AIExplorer /></details>
  </Container></section>;
}
