import { Offline, Online } from "react-detect-offline";
import { Routes, Route } from "react-router-dom";
import ProductDetails from "./components/ProductDetails";
import ProductList from "./components/ProductList";
import About from "./components/About";
import Contact from "./components/Contact";
import NotFound from "./components/NotFound";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Online>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </Online>
      <Offline>
        
          <div className="alert alert-danger text-center p-4 rounded shadow-sm">
            You are offline. Please check your internet connection.
          </div>
     
      </Offline>
    </>
  );
}

export default App;
