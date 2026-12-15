"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { X, Play, Plus } from "lucide-react";
import { FaInstagram, FaYoutube } from "react-icons/fa6";
import {
  stories,
  person,
  stats,
  social,
  instagramReel,
} from "@/data/portfolio";
import { external } from "@/lib/utils";
import { Label, DocumentLink } from "./Shared";

export default function CreatorPortfolio() {
  const [filter, setFilter] = useState("All"),
    [selected, setSelected] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const story = stories[selected];
  return (
    <section id="creator" className="creator section">
      <div className="wrap">
        <div className="headingRow" data-reveal>
          <div>
            <Label>Creator journey</Label>
            <h2>
              Creating Content.
              <br />
              <em>Building Connections.</em>
            </h2>
          </div>
          <div>
            <p className="copy">
              I create as Ruth. Come along for Kolkata food finds, beauty
              routines and the little moments between classes.
            </p>
            <div className="flex gap-x-5 flex-wrap">
              <a className="textlink" href={instagramReel} {...external}>
                <FaInstagram />
                Watch a Reel
              </a>
              <a className="textlink" href={social.YouTube} {...external}>
                <FaYoutube />
                YouTube
              </a>
            </div>
          </div>
        </div>
        <div
          className="filters"
          role="group"
          aria-label="Filter creator portfolio"
        >
          {["All", ...new Set(stories.map((s) => s.category))].map((cat) => (
            <button
              key={cat}
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="three gallery" aria-live="polite">
          {stories.map((s, i) =>
            filter === "All" || filter === s.category ? (
              <button
                className="story"
                key={s.title}
                aria-haspopup="dialog"
                onClick={() => {
                  setSelected(i);
                  modal.current?.showModal();
                }}
              >
                <Image src={s.cover} alt="" width={504} height={504} />
                <span className="play">
                  {s.concept ? <Plus /> : <Play fill="currentColor" />}
                </span>
                <span className="caption">
                  <small>{s.format}</small>
                  <strong>{s.title}</strong>
                </span>
              </button>
            ) : null,
          )}
        </div>
        <p className="note">
          Covers are concept artwork. Open a story for the original video or a
          campaign idea.
        </p>
        <div className="metrics">
          {[
            [stats.instagram, "Instagram followers"],
            [stats.youtube, "YouTube subscribers"],
            [stats.views, "YouTube views"],
          ].map(([n, l]) => (
            <div key={l}>
              <b>{n}</b>
              {l}
            </div>
          ))}
          <div>
            <DocumentLink url={person.kit}>Creator Media Kit</DocumentLink>
            <small>Figures as of {stats.checked}</small>
          </div>
        </div>
        <dialog
          ref={modal}
          aria-labelledby="story-title"
          onClick={(e) => {
            if (e.target === modal.current) modal.current.close();
          }}
          onClose={() => modal.current?.querySelector("video")?.pause()}
        >
          <div className="detail">
            <button
              className="close"
              aria-label="Close story"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
            {story.video ? (
              <video
                key={story.video}
                controls
                playsInline
                poster={story.cover}
                src={story.video}
              />
            ) : (
              <Image width={504} height={504} src={story.cover} alt="" />
            )}
            <div>
              <span className="meta">{story.format}</span>
              <h3 id="story-title">{story.title}</h3>
              <p className="copy">{story.description}</p>
              {story.url ? (
                <a className="btn ink" href={story.url} {...external}>
                  <Play />
                  Watch original
                </a>
              ) : story.concept ? (
                <a
                  className="btn ink"
                  href="#collaborate"
                  onClick={() => modal.current?.close()}
                >
                  Discuss this idea
                </a>
              ) : null}
            </div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
