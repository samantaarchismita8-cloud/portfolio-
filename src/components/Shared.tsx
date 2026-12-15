import Image from "next/image";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
import { FileDown } from "lucide-react";
import { person, social } from "@/data/portfolio";
import { external } from "@/lib/utils";

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label={person.name + " home"}>
      <Image src="/mark.svg" width={52} height={36} alt="" />
      <span>{person.name}</span>
    </a>
  );
}
export function Socials() {
  const icons = {
    LinkedIn: FaLinkedin,
    GitHub: FaGithub,
    Instagram: FaInstagram,
    YouTube: FaYoutube,
    X: FaXTwitter,
  };
  return (
    <div className="socials">
      {(Object.keys(social) as (keyof typeof social)[]).map((name) => {
        const Icon = icons[name];
        return (
          <a
            key={name}
            href={social[name]}
            {...external}
            aria-label={name}
            title={name}
          >
            <Icon aria-hidden />
          </a>
        );
      })}
    </div>
  );
}
export function DocumentLink({
  url,
  children,
}: {
  url: string | null;
  children: string;
}) {
  return url ? (
    <a className="textlink" href={url} download>
      <FileDown size={19} />
      {children}
    </a>
  ) : (
    <span>{children} · Coming soon</span>
  );
}
export function Spark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      width="30"
      height="30"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
    >
      {[0, 30, 60, 90, 120, 150].map((a) => (
        <path key={a} transform={"rotate(" + a + " 24 24)"} d="M24 2v44" />
      ))}
    </svg>
  );
}
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <Spark />
      {children}
    </div>
  );
}
