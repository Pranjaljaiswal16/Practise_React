import Contact from "../Contact";
import Home from "../Home";
import { Route, Routes } from "react-router-dom";
import Portfolio from "../Portfolio";
import About from "../About";

const Pages = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </>
  );
};

export default Pages;
