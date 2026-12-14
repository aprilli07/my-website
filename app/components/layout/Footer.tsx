import { ArrowUp } from "lucide-react";
import LogoMark from "../LogoMark";

const columns = [
  {
    title: "Site",
    links: [
      { name: "About", href: "#about" },
      { name: "Experience", href: "#experience" },
      { name: "Projects", href: "#projects" },
      { name: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { name: "GitHub", href: "https://github.com/aprilli07" },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/07aprilli" },
      { name: "Résumé", href: "/April_Li_Resume.pdf" },
      { name: "Email", href: "mailto:07april.li@gmail.com" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a className="brand" href="#top">
              <LogoMark />
              April Li
            </a>
            <p>
              Software developer and Computer Science student at the University
              of Waterloo. Based in Canada, open to the US.
            </p>
          </div>
          {columns.map((column) => (
            <div className="footer-col" key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => {
                  const external = !link.href.startsWith("#");
                  return (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        {...(external && !link.href.startsWith("mailto")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} April Li. All rights reserved.
          </span>
          <a className="text-link" href="#top">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
      <div className="footer-mark" aria-hidden="true">
        April Li
      </div>
    </footer>
  );
}
