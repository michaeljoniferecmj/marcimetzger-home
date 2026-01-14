import Header from "./components/Header";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import GetItSold from "./components/GetItSold";
import SearchListings from "./components/SearchListings";
import GalleryCarousel from "./components/GalleryCarousel";
import Services from "./components/Services";
import ContactMap from "./components/ContactMap";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="w-full">
      <Header />
      <Hero />
      <Intro />
      <GetItSold />
      <SearchListings />
      <GalleryCarousel />
      <Services />
      <ContactMap />
      <Footer />
    </div>
  );
}
