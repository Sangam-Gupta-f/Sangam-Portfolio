"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Mail, FileText, Code } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center gap-4 mb-8">
          <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-primary/20 shadow-xl">
            <Image
              src="/images/sangam-gupta.png"
              alt="Sangam Gupta"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          <Link href="/">Sangam Gupta</Link>
        </h1>
        <h2 className="mt-3 text-xl font-medium tracking-tight text-foreground sm:text-2xl">
          Full Stack Web Developer
        </h2>
        <p className="mt-4 max-w-xs leading-normal text-muted-foreground">
          I build accessible, pixel-perfect, and performant web experiences
          using the MERN stack and Next.js.
        </p>

        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-16 w-max">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  className={cn(
                    "group flex items-center py-3 text-sm font-medium transition-all hover:text-primary",
                    activeSection === item.href.substring(1)
                      ? "text-primary translate-x-2"
                      : "text-muted-foreground"
                  )}
                  href={item.href}
                >
                  <span
                    className={cn(
                      "mr-4 h-px transition-all group-hover:w-16 group-hover:bg-primary",
                      activeSection === item.href.substring(1)
                        ? "w-16 bg-primary"
                        : "w-8 bg-muted-foreground"
                    )}
                  ></span>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-primary group-focus-visible:text-primary">
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex items-center gap-5 text-muted-foreground">
        <Link
          href="https://github.com/Sangam-Gupta-f"
          target="_blank"
          className="hover:text-primary transition-colors"
        >
          <Github className="h-6 w-6" />
          <span className="sr-only">GitHub</span>
        </Link>
        <Link
          href="https://www.linkedin.com/in/sangamgupta8986/"
          target="_blank"
          className="hover:text-primary transition-colors"
        >
          <Linkedin className="h-6 w-6" />
          <span className="sr-only">LinkedIn</span>
        </Link>
        <Link
          href="https://leetcode.com/u/Sangam_gupta/"
          target="_blank"
          className="hover:text-primary transition-colors"
        >
          <Code className="h-6 w-6" />
          <span className="sr-only">LeetCode</span>
        </Link>
        <Link
          href="mailto:sangamg7318@gmail.com"
          className="hover:text-primary transition-colors"
        >
          <Mail className="h-6 w-6" />
          <span className="sr-only">Email</span>
        </Link>
        <Link
          href="/resume.pdf"
          className="hover:text-primary transition-colors"
          title="Download Resume"
        >
          <FileText className="h-6 w-6" />
          <span className="sr-only">Resume</span>
        </Link>
      </div>
    </div>
  );
}
