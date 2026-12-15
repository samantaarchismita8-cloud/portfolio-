import { Mic, Lightbulb, UsersRound, CalendarDays } from "lucide-react";
import { achievements, beyond } from "@/data/portfolio";
import { external } from "@/lib/utils";
import { Label } from "./Shared";
const icons = { voice: Mic, light: Lightbulb, team: UsersRound };
export function Beyond() {
  return (
    <section className="wrap section" id="beyond">
      <div data-reveal>
        <Label>Beyond the screen</Label>
        <h2>
          More Than Just <em>Technology.</em>
        </h2>
      </div>
      <div className="three interests" data-reveal>
        {beyond.map((b) => {
          const Icon = icons[b.icon];
          return (
            <article key={b.title}>
              <Icon />
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export function Achievements() {
  return (
    <section id="achievements" className="wrap section headingRow" data-reveal>
      <div>
        <Label>Achievements & events</Label>
        <h2>
          Learning, Participating
          <br />
          <em>& Growing.</em>
        </h2>
      </div>
      <div>
        {achievements.map((a) => (
          <article key={a.url}>
            <span className="meta flex items-center gap-2">
              <CalendarDays size={18} />
              {a.year} · {a.type}
            </span>
            <h3>{a.name}</h3>
            <p className="copy">{a.detail}</p>
            <a className="textlink" href={a.url} {...external}>
              Read my post
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
