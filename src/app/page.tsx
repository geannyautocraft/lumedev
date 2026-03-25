import Header from "@/components/header";
import Hero from "@/components/hero";
import Apps from "@/components/apps";
import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Apps />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
