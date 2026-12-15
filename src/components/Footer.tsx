import { person } from "@/data/portfolio";
import { Socials, Brand } from "./Shared";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <Brand />
          <span>Designed with curiosity. Built with creativity.</span>
          <Socials />
        </div>
        <div>
          <span>© 2026 {person.name}. All Rights Reserved.</span>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
