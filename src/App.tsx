import { useState } from "react";
import { Contact } from "./components/Contact";
import { Estimator } from "./components/Estimator";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Process } from "./components/Process";
import { Services } from "./components/Services";

export default function App() {
  // The estimator can hand its result to the contact form.
  const [note, setNote] = useState("");

  return (
    <>
      <a
        href="#main"
        className="btn btn-main fixed left-3 top-3 z-50 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Process />
        <Estimator onUse={setNote} />
        <Faq />
        <Contact note={note} />
      </main>
      <Footer />
    </>
  );
}
