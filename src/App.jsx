import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";
import Categories from "./pages/Categories";
import Search from "./pages/Search";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/blog/:slug"
        element={<BlogDetails />}
      />

      <Route
        path="/categories"
        element={<Categories />}
      />

      <Route
        path="/search"
        element={<Search />}
      />

      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />
    </Routes>
  );
}

export default App;