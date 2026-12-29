"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./reveal";

const WP = "WordPress", WOO = "WooCommerce", SH = "Shopify";
type P = { name: string; domain: string; tags: string[]; category: string; image?: string };
// Set image: "/projects/name.jpg" to use your own screenshot (stored in /public).
const projects: P[] = [
  { name: "Adeeva", domain: "adeeva.com", tags: [WP, WOO], category: "eCommerce Website" },
  { name: "Adeeva Info", domain: "adeevainfo.com", tags: [WP, WOO], category: "B2B eCommerce Website" },
  { name: "Bodhi Health", domain: "bodhihealth.com", tags: [SH], category: "Health & Wellness eCommerce" },
  { name: "Bridge Studio", domain: "bridgestudio.in", tags: [WP], category: "Business Website" },
  { name: "Richrapper Jewellery", domain: "richrapper.com", tags: [SH], category: "Jewellery eCommerce" },
  { name: "The Story Cabin", domain: "thestorycabin.com", tags: [WP], category: "Creative Website" },
  { name: "GIM Academy", domain: "gim-academy.com", tags: [WP, WOO], category: "Education Website" },
  { name: "Meschino Health", domain: "meschinohealth.com", tags: [WP], category: "Healthcare Website" },
];
const spans = [7, 5, 5, 7, 7, 5, 5, 7];

// These two show a security check to screenshot services, so they use local files only.
const localOnly = ["adeeva.com", "adeevainfo.com"];

function Card({ p, wide }: { p: P; wide: boolean }) {
  const [stage, setStage] = useState<"local" | "remote" | "none">("local");
  const [tries, setTries] = useState(0);
  const [ready, setReady] = useState(false);
  const url = `https://${p.domain}/`;
  const src = stage === "local" ? `/projects/${p.domain.split(".")[0]}.jpg`
    : `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=800&r=${tries}`;
  return <article className="group">
    <div className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-white/10 bg-[#141414] transition-colors group-hover:border-lime">
      <p aria-hidden className="absolute inset-0 grid place-items-center p-6 text-center text-3xl font-extrabold text-lime">{p.name}</p>
      {stage !== "none" && <Image key={src} src={src} alt={`Screenshot of the ${p.name} website`} fill unoptimized={stage === "remote"}
        sizes={wide ? "(min-width:768px) 58vw, 100vw" : "(min-width:768px) 42vw, 100vw"}
        onError={() => setStage(stage === "local" && !localOnly.includes(p.domain) ? "remote" : "none")}
        onLoad={e => {
          // mShots sends a 400px wide "Generating Preview" image until the screenshot is ready.
          if (stage === "remote" && e.currentTarget.naturalWidth <= 400) {
            if (tries < 12) setTimeout(() => setTries(tries + 1), 5000);
          } else setReady(true);
        }}
        className={`object-cover object-top transition duration-700 group-hover:scale-[1.03] ${ready ? "opacity-100" : "opacity-0"}`} />}
    </div>
    <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
      <div><h3 className="text-2xl font-bold">{p.name}</h3><p className="text-mute">{p.category}</p>
        <ul aria-label="Platforms" className="mt-3 flex gap-2">{p.tags.map(t => <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs">{t}</li>)}</ul></div>
      <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`View Live Website: ${p.name}`} className="btn text-sm">View Live Website <ArrowUpRight size={16} /></a>
    </div>
  </article>;
}

export default function Projects() {
  return <section id="projects" className="sec"><div className="wrap">
    <h2 className="h2 mb-12">Featured projects</h2>
    <div className="grid items-start gap-x-6 gap-y-14 md:grid-cols-12">{projects.map((p, i) =>
      <Reveal key={p.domain} className={spans[i] === 7 ? "md:col-span-7" : "md:col-span-5"}><Card p={p} wide={spans[i] === 7} /></Reveal>)}
    </div>
  </div></section>;
}
