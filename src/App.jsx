import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import FAQ from "./components/FAQ";
import Loader from "./components/Loader";
import Contact from "./components/Contact";
import AIChat from "./components/AIChat";
import Counter from "./components/Counter";
import ThemeToggle from "./components/ThemeToggle";
import Dashboard from "./components/Dashboard";
import Clients from "./components/Clients";
import Newsletter from "./components/Newsletter";
function App() {
  return (
 <>
  <Loader />

  <ScrollProgress />

  <BackToTop />

  <ThemeToggle />

  <Navbar />

  <main>

  <Hero />

  <Counter />

  <Dashboard />

  <Clients />

  <AIChat />

  <Features />

  <Pricing />

  <Testimonials />

  <FAQ />

  <Newsletter />

  <Contact />

</main>
  <Footer />
</>
  
  );
}

export default App;