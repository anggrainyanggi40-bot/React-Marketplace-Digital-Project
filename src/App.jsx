import Navbar from "./components/section/Navbar";
import Hero from "./components/section/Hero";
import Category from "./components/section/CategoryComponent";
import FeaturedProduct from "./components/section/FeaturedProduct";
import Trending from "./components/section/Trending";
import Footer from "./components/section/Footer";

function App() {
  return (
    <div className="bg-background font-space-grotesk overflow-x-hidden">
      <header className=" text-primary">
        <Navbar />
      </header>

      <main className="w-full  md:px-40">
        <section id="hero-section" className="p-4">
          <Hero />
        </section>
        <section id="Category-section" className="p-4">
          <Category />
        </section>
        <section id="FeaturedProduct-section" className="p-4">
          <FeaturedProduct />
        </section>
        <section className="p-4">
          <Trending />
        </section>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;
