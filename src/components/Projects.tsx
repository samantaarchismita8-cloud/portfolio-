import Image from "next/image";
import { FaGithub } from "react-icons/fa6";
import { projects, social } from "@/data/portfolio";
import { external } from "@/lib/utils";
import { Label } from "./Shared";
import SortDemo from "./SortDemo";
export function Projects() {
  return (
    <section id="projects" className="wrap section">
      <div data-reveal>
        <Label>Projects</Label>
        <h2>
          Things I’ve Been
          <br />
          <em>Exploring & Building.</em>
        </h2>
      </div>
      {projects.map((p) => (
        <article key={p.title} className="project" data-reveal>
          <div>
            <span className="meta">
              {p.type} &nbsp; / &nbsp; {p.stack.join(" · ")}
            </span>
            <h3>{p.title}</h3>
            <p className="copy">{p.description}</p>
            <p>
              <strong>My contribution</strong> · {p.contribution}
            </p>
            <a
              className="textlink"
              href={p.repo || social.GitHub}
              {...external}
            >
              <FaGithub size={20} />
              {p.repo ? "View on GitHub" : "View my GitHub profile"}
            </a>
          </div>
          {p.demo === "sort" ? (
            <SortDemo />
          ) : p.image ? (
            <Image src={p.image} alt={p.title} width={640} height={420} />
          ) : null}
        </article>
      ))}
    </section>
  );
}
