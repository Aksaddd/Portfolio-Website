import Nav from "@/components/Nav";
import Backdrop from "@/components/Backdrop";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Companies from "@/components/Companies";
import Team from "@/components/Team";
import Stack from "@/components/Stack";
import Projects from "@/components/Projects";
import Portal from "@/components/Portal";
import Interests from "@/components/Interests";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <main className="relative">
      <Backdrop />
      <Nav />
      <Hero />
      <About />
      <Companies />
      <Team />
      <Stack />
      <Projects />
      <Portal />
      <Interests />
      <Contact />
    </main>
  );
}
