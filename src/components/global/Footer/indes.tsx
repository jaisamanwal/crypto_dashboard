import { Github, Linkedin, TwitterIcon } from "lucide-react";
import React from "react";

export default function Footer() {
  const GH = process.env.NEXT_PUBLIC_SOCIAL_GITHUB;
  const LI = process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN;
  const TW = process.env.NEXT_PUBLIC_SOCIAL_TWITTER;
  const PF = process.env.NEXT_PUBLIC_SOCIAL_PORTFOLIO;
  return (
    <footer className="w-full border-t py-6 mt-10 flex flex-col justify-center items-center gap-4">
      <p className="text-sm">Follow Aman Jaiswal on:</p>
      <div className="flex gap-4">
        {GH && (
          <a
            href={GH}
            target="_blank"
            rel="noreferrer"
            aria-label="Aman Jaiswal on GitHub"
          >
            <Github className="h-5 w-5 stroke-[0.75]" />
          </a>
        )}
        {LI && (
          <a
            href={LI}
            target="_blank"
            rel="noreferrer"
            aria-label="Aman Jaiswal on LinkedIn"
          >
            <Linkedin className="h-5 w-5 stroke-[0.75]" />
          </a>
        )}
        {TW && (
          <a
            href={TW}
            target="_blank"
            rel="noreferrer"
            aria-label="Aman Jaiswal on Twitter"
          >
            <TwitterIcon className="h-5 w-5 stroke-[0.75]" />
          </a>
        )}
        {!GH && !LI && !TW && (
          <span className="text-xs text-muted-foreground">
            Add social links in .env.local
          </span>
        )}
      </div>
      <a
        href={PF || GH || "#"}
        target="_blank"
        rel="noreferrer"
        aria-label="Visit Aman Jaiswal Portfolio"
        className="group"
      >
        {"</>"} with 💛 by{" "}
        <span className="font-semibold transition-all ease-in-out group-hover:text-blue-500 decoration-wavy decoration-1 group-hover:underline underline-offset-[6px]">
          Aman Jaiswal
        </span>
      </a>
    </footer>
  );
}
