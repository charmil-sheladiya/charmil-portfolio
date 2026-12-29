import { Code2, ShoppingBag, ArrowUp } from "lucide-react";
import Reveal from "./reveal";

export function About() {
  return <section id="about" className="sec"><Reveal className="wrap grid gap-10 md:grid-cols-2">
    <h2 className="h2">About me</h2>
    <div className="space-y-5 text-lg leading-relaxed text-mute">
      <p className="text-2xl text-white">I’m a WordPress and Shopify developer with 1.5+ years of hands-on experience building, customizing and maintaining live eCommerce and business websites.</p>
      <p>My work covers WordPress, WooCommerce, Shopify, Liquid, responsive design and custom website development, on real client projects.</p>
      <p>My approach: understand what the site has to do, plan its structure, then build it to be functional, responsive and easy to use.</p>
    </div>
  </Reveal></section>;
}

const groups = [
  { title: "WordPress expertise", Icon: Code2, items: ["WordPress", "WooCommerce", "PHP", "Elementor", "WPBakery"] },
  { title: "Shopify expertise", Icon: ShoppingBag, items: ["Shopify", "Shopify Liquid", "eCommerce Development"] },
  { title: "Front-end foundation", Icon: Code2, items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind CSS", "Responsive Web Design"] },
];
export function Skills() {
  return <section id="skills" className="sec"><div className="wrap">
    <h2 className="h2 mb-12">Skills & expertise</h2>
    <div className="grid gap-4 lg:grid-cols-3">{groups.map(({ title, Icon, items }, i) =>
      <Reveal key={title} delay={i * 0.1} className="rounded-3xl border border-white/10 p-7 transition-colors hover:border-lime">
        <Icon className="mb-10 text-lime" aria-hidden />
        <h3 className="mb-5 text-xl font-bold">{title}</h3>
        <ul className="flex flex-wrap gap-2">{items.map(s => <li key={s} className="rounded-full bg-white/5 px-4 py-2 text-sm transition hover:bg-lime hover:text-black">{s}</li>)}</ul>
      </Reveal>)}
    </div>
  </div></section>;
}

export function Experience() {
  return <section id="experience" className="sec"><Reveal className="wrap grid items-center gap-10 md:grid-cols-2">
    <h2><span className="block text-[clamp(7rem,20vw,16rem)] font-extrabold leading-none tracking-[-.07em] text-lime">1.5+</span><span className="text-2xl font-bold">Years of Experience</span></h2>
    <ul>{["Real-world client projects", "WordPress & WooCommerce development", "Shopify store development", "Responsive website development"].map(t =>
      <li key={t} className="border-b border-white/10 py-6 text-xl md:text-2xl">{t}</li>)}</ul>
  </Reveal></section>;
}

const steps = [
  ["Understanding Requirements", "Goals, audience, content and the features the site needs."],
  ["Planning & Structure", "Platform, page structure and user flow."],
  ["Design & Development", "Responsive templates, theme work and custom functionality."],
  ["Testing & Optimization", "Checks across devices and browsers, then speed improvements."],
  ["Launch & Support", "Go live, then fix, update and maintain."],
];
export function Process() {
  return <section id="process" className="sec"><div className="wrap">
    <h2 className="h2 mb-12">Development process</h2>
    <ol>{steps.map(([t, d], i) => <li key={t}><Reveal className="grid gap-2 border-t border-white/10 py-7 md:grid-cols-[6rem_1fr_1fr]">
      <span className="font-bold text-lime">{i + 1}</span><h3 className="text-2xl font-bold">{t}</h3><p className="text-mute">{d}</p>
    </Reveal></li>)}</ol>
  </div></section>;
}

export function Footer() {
  return <footer className="sec"><div className="wrap flex flex-col justify-between gap-6 md:flex-row">
    <div><p className="font-bold">Charmil Sheladiya</p><p className="text-mute">WordPress & Shopify Developer</p><p className="mt-4 text-sm text-mute">© 2026 Charmil Sheladiya</p></div>
    <div className="flex flex-wrap items-center gap-6">
      <a href="https://www.linkedin.com/in/charmil-sheladiya/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="mailto:charmil09@outlook.com">Email</a><a href="tel:+919725462095">Phone</a>
      <a href="#home" className="btn">Back to top <ArrowUp size={16} /></a>
    </div>
  </div></footer>;
}
