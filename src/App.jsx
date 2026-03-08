import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import Accessories from "./pages/Accessories";
import Auth from "./pages/Auth";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
const App = () => {
  return (
<>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/auth" element={<Auth/>}/>
        <Route path="/product" element={<ProductDetails/>}/>
      </Routes>
  </>  
  );
};

export default App;
