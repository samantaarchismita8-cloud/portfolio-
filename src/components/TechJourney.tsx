"use client";
import { useState } from "react";
import { FaPython } from "react-icons/fa6";
import { SiC } from "react-icons/si";
import {
  Database,
  Brain,
  CircuitBoard,
  Sparkles,
  PanelsTopLeft,
  PenTool,
  Palette,
  BookOpen,
  Code2,
} from "lucide-react";
import { skills } from "@/data/portfolio";
import { Label } from "./Shared";
const icons = {
  c: SiC,
  python: FaPython,
  database: Database,
  brain: Brain,
  spark: Sparkles,
  agent: CircuitBoard,
  ux: PanelsTopLeft,
  tools: PenTool,
  visual: Palette,
};
export default function TechJourney() {
  const [group, setGroup] = useState(0);
  return (
    <section id="tech" className="night section">
      <div className="wrap">
        <div data-reveal>
          <Label>Tech journey</Label>
          <h2>
            Building My Foundation
            <br /> in <em>Technology.</em>
          </h2>
        </div>
        <div className="filters" role="group" aria-label="Skill categories">
          {skills.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={i === group}
              onClick={() => setGroup(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="three" aria-live="polite">
          {skills[group].items.map((item) => {
            const Icon = icons[item.icon],
              Status = item.level === "Beginner" ? Code2 : BookOpen;
            return (
              <article className="skill" key={item.name}>
                <Icon className="skillIcon" aria-hidden />
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <span>
                  <Status size={16} />
                  {item.level}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
