import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Collection from "@/components/Collection";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    // If the route contains ?scroll=collection, scroll to the collection section after mount
    const params = new URLSearchParams(location.search);
    if (params.get("scroll") === "collection") {
      // wait a tick for DOM to render
      setTimeout(() => {
        const el = document.querySelector("#collection");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 250);
    }
  }, [location.search]);

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Collection />
      <Footer />
    </div>
  );
};

export default Index;
