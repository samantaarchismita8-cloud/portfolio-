"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/portfolio";
import { Brand } from "./Shared";

export default function Navbar() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState<string>("home");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = navigation
      .map(([id]) => document.getElementById(id)!)
      .sort((a, b) => a.offsetTop - b.offsetTop);
    const update = () => {
      const here = sections
        .filter(
          (el) => el.getBoundingClientRect().top < window.innerHeight * 0.38,
        )
        .at(-1);
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4
          ? "contact"
          : (here?.id ?? "home"),
      );
    };
    const escape = (ev: KeyboardEvent) => {
      if (
        ev.key === "Escape" &&
        toggle.current?.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
        toggle.current.focus();
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap topbar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <button
          className="hamburger"
          aria-controls="nav"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          ref={toggle}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="nav"
          className={open ? "open" : ""}
          aria-label="Main navigation"
        >
          {navigation.map(([id, label]) => (
            <a
              href={"#" + id}
              key={id}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn ink">
          Let’s Connect
        </a>
      </div>
      {open && (
        <button
          tabIndex={-1}
          className="dim"
          aria-label="Dismiss menu"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
