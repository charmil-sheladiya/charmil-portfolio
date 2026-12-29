"use client";
import { useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useMotionValue } from "framer-motion";
import { Menu, X, ArrowDown, ArrowUpRight } from "lucide-react";

export function Shell({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const [fine, setFine] = useState(false);
  useEffect(() => {
    setFine(matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches);
    const move = (e: PointerEvent) => { x.set(e.clientX - 12); y.set(e.clientY - 12); };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);
  return <MotionConfig reducedMotion="user">
    <motion.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-lime" style={{ scaleX: scrollYProgress }} />
    {fine && <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-50 size-6 rounded-full border border-lime mix-blend-difference" style={{ x, y }} />}
    {children}
  </MotionConfig>;
}

const links = ["Home", "About", "Skills", "Projects", "Contact"];
export function Nav() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur">
    <nav aria-label="Main" className="wrap flex h-20 items-center justify-between">
      <a href="#home" className="font-extrabold tracking-tight">CHARMIL SHELADIYA<span className="text-lime">.</span></a>
      <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <div className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-20 flex-col gap-5 border-b border-white/10 bg-ink p-6 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}>
        {links.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-sm text-mute transition hover:text-white">{l}</a>)}
        <a href="#contact" onClick={() => setOpen(false)} className="btn btn-lime text-sm">Let’s Talk</a>
      </div>
    </nav>
  </header>;
}

export function Hero() {
  return <section id="home" className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden">
    <div aria-hidden className="grid-bg absolute inset-0" />
    <div className="wrap relative w-full py-16">
      <p className="mb-8 flex items-center gap-3 text-sm font-semibold text-mute"><span className="size-2 animate-pulse rounded-full bg-lime" />AVAILABLE FOR OPPORTUNITIES</p>
      <h1 aria-label="Building Digital Experiences That Drive Results." className="max-w-6xl text-[clamp(2.75rem,9vw,8rem)] font-extrabold leading-[.95] tracking-[-.055em]">
        {"Building Digital Experiences That Drive Results.".split(" ").map((w, i) =>
          <span aria-hidden key={i} className="mr-[.22em] inline-block overflow-hidden pb-2 align-bottom">
            <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: i * 0.08, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>{w}</motion.span>
          </span>)}
      </h1>
      <div className="mt-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div><p className="text-2xl font-bold">CHARMIL SHELADIYA</p><p className="text-mute">WordPress & Shopify Developer</p><p className="text-lime">1.5+ Years Experience</p></div>
        <div className="flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-lime">Explore My Work <ArrowDown size={18} /></a>
          <a href="#contact" className="btn">Let’s Talk <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </div>
  </section>;
}
