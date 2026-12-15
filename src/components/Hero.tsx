import Image from "next/image";
import { MapPin, Mail, CodeXml, Compass } from "lucide-react";
import { person, roles } from "@/data/portfolio";
import { Socials, Spark } from "./Shared";

function Art() {
  return (
    <div className="art">
      <Image
        className={"heroImage" + (person.portrait ? " portrait" : "")}
        src={person.portrait || "/images/camera.webp"}
        alt={
          person.portrait
            ? person.name
            : "A silver camera and a blue paper cutout on a page of graph paper"
        }
        width={1254}
        height={1254}
        preload
      />
      <div aria-hidden className="devSticker">
        <div>
          <i />
          <i />
          <i />
        </div>
        <CodeXml strokeWidth={2.5} />
      </div>
      <div aria-hidden className="seal">
        <svg viewBox="0 0 120 120">
          <defs>
            <path
              id="circle"
              d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0"
            />
          </defs>
          <text>
            <textPath href="#circle" textLength="275">
              TECH ENTHUSIAST ✦ UGC CREATOR ✦{" "}
            </textPath>
          </text>
        </svg>
        <Spark />
      </div>
      <svg
        aria-hidden
        className="scribble"
        viewBox="0 0 130 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 72C50 106 107 45 79 38S40 94 121 13M93 15L122 10L119 37" />
      </svg>
    </div>
  );
}
export default function Hero() {
  const [first, ...last] = person.name.split(" ");
  return (
    <section id="home" className="hero">
      <div className="wrap heroGrid">
        <div className="intro">
          <h1>
            <span className="hello">
              Hi, I’m{" "}
              <svg viewBox="0 0 48 42" aria-hidden>
                <path
                  d="M6 23 10 4M18 27 33 10M24 36l19-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            {first}
            <br />
            {last.join(" ")}
            <span className="dot">.</span>
          </h1>
          <p className="tagline">
            Where Technology Meets <em>Creativity.</em>
          </p>
          <p className="lead">{person.intro}</p>
          <div className="actions">
            <a className="btn blue" href="#about">
              <Compass />
              Explore My Journey
            </a>
            <a className="btn line" href="#collaborate">
              <Mail />
              Let’s Collaborate
            </a>
          </div>
          <div className="identity">
            <Socials />
            <span>
              <MapPin size={17} />
              {person.location}
            </span>
          </div>
        </div>
        <Art />
      </div>
      <div className="strip">
        <div>
          {roles.map((role) => (
            <span key={role}>
              {role}
              <Spark />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
