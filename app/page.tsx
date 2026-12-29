import { Shell, Nav, Hero } from "@/components/top";
import { About, Skills, Experience, Process, Footer } from "@/components/sections";
import Projects from "@/components/projects";
import Contact from "@/components/contact";
export default function Page() {
  return <Shell><Nav /><main><Hero /><About /><Skills /><Projects /><Experience /><Process /><Contact /></main><Footer /></Shell>;
}
