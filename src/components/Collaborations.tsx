import { Mail } from "lucide-react";
import Image from "next/image";
import { services, person, collabSubject, partners } from "@/data/portfolio";
import { emailLink, external } from "@/lib/utils";
import { Label } from "./Shared";
export function Collaborations() {
  return (
    <section id="collaborate" className="partnership section">
      <div className="wrap">
        <div data-reveal>
          <Label>Brand collaborations</Label>
          <h2>
            Let’s Create Something
            <br /> That <em>Connects.</em>
          </h2>
          <p>
            I work with brands on relatable stories, from a first impression of
            a new product to an afternoon at a neighbourhood cafe.
          </p>
        </div>
        <div className="services">
          {services.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        {partners.map((p) => (
          <a className="textlink" key={p.name} href={p.proof} {...external}>
            {p.logo && <Image width={70} height={44} src={p.logo} alt="" />}
            {p.name}
          </a>
        ))}
        <div className="pitch">
          <div>
            <small>Interested in collaborating?</small>
            <h3>Let’s Build Something Together.</h3>
          </div>
          <a
            className="btn white"
            href={emailLink(person.email, collabSubject)}
          >
            <Mail />
            Discuss a Collaboration
          </a>
        </div>
      </div>
    </section>
  );
}
