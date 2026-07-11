import { Routes, Route } from "react-router-dom";

import About from "./routes/About";
import Contact from "./routes/Contact";
import Woods from "./routes/Woods/pages";
import Home from "./routes/Home";
import Cms from "./routes/Cms";
import SignIn from "./routes/SignIn"; // Import Sign In page

import Header from "./components/compound/Header";
import Footer from "./components/compound/Footer";

function App() {
  return (
    <>
      <Header />
      <hr />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/woods" element={<Woods />} />

        {/* Sign In Route */}
        <Route path="/signin" element={<SignIn />} />

        {/* CMS Route */}
        <Route path="/cms" element={<Cms />} />
      </Routes>

      <hr />
      <Footer />
    </>
  );
}

export default App;