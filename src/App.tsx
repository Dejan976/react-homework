// This is your storefront. Each ticket adds a piece to it.
// Start with tickets/day-1/1.1-product-type-and-card.md
import { products } from "./data/products";
//import ProductCard from "./components/ProductCard";
import ProductGrid from "./components/ProductGrid";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 p-8">
        <ProductGrid products={products} />
      </main>
      <Footer companyName="SummitGear Market" />
    </>
  );
}

export default App;
