import Image from "next/image";
import { person, stories } from "@/data/portfolio";
import { Label, DocumentLink } from "./Shared";
export function About() {
  return (
    <section className="wrap section split" id="about">
      <figure className="polaroid" data-reveal>
        <Image
          src={person.portrait || stories[2].cover}
          width={504}
          height={504}
          alt={
            person.portrait
              ? person.name
              : "Headphones, a notebook and a camera in sunlight"
          }
        />
        <figcaption>
          {person.portrait ? person.name : "Between classes & shoots"}
        </figcaption>
      </figure>
      <div data-reveal>
        <Label>About me</Label>
        <h2>
          A Little <em>About Me.</em>
        </h2>
        {person.about.map((p) => (
          <p className="copy" key={p}>
            {p}
          </p>
        ))}
        <DocumentLink url={person.resume}>Download My Resume</DocumentLink>
      </div>
    </section>
  );
}
