import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CaseStudies from "./components/CaseStudies";
import Testimonials from "./components/Testimonials";
import RecentWork from "./components/RecentWork";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


function App() {
  return(
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <CaseStudies></CaseStudies>
      <Testimonials></Testimonials>
      <RecentWork></RecentWork>
      <Contact></Contact>
      <Footer></Footer>
    </>
  );
}

export default App;