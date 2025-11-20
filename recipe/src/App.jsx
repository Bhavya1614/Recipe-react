import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/Navbar";   // <-- added
import Recipes from './pages/recipes';
import Biryani from './pages/recipes/Biryani';
import Pizza from './pages/recipes/pizza';
import Idli from './pages/recipes/idli';
import Burger from './pages/recipes/Burger';
import Noodles from './pages/recipes/noodles';
import Home from './pages/home';
import About from './pages/about';
import Contact from './pages/contact';

function App() {

  return (
    <BrowserRouter>

      <NavBar />   {/* Using the navbar */}

      <h1>Recipe Application</h1>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/biryani" element={<Biryani />} />
        <Route path="/recipes/pizza" element={<Pizza />} />
        <Route path="/recipes/idli" element={<Idli />} />
        <Route path="/recipes/burger" element={<Burger />} />
        <Route path="/recipes/noodles" element={<Noodles />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
