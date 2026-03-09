import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Agents from "./components/Agents";
import About from "./components/About";
import Connect from "./components/Connect";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Agents />
      <About />
      <Connect />
      <Footer />
    </main>
  );
}
