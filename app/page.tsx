import { Hero } from "./sections/Hero";
import { Collections } from "./sections/Collections";
import { Craftsmanship } from "./sections/Craftsmanship";
import { Philosophy } from "./sections/Philosophy";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <Craftsmanship />
      <Philosophy />
      <About />
      <Contact />
    </>
  );
}
