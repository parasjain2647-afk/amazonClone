import { useState } from "react";

import Navbar from "./components/Navbar";
import ButtonsBar from "./components/ButtonsBar";
import Banner from "./components/Banner";
import ProductSection from "./components/ProductSection";
import SliderSection from "./components/SliderSection";
import Sponsored from "./components/Sponsored";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
      />

      <ButtonsBar />

      <div className="Main">
        <Banner />

        <ProductSection
          search={search}
          start={0}
          end={4}
        />
      </div>

      <SliderSection
        start={0}
        end={2}
      />

      <ProductSection
        search={search}
        start={4}
        end={8}
      />

      <SliderSection
        start={2}
        end={4}
      />

      <ProductSection
        search={search}
        start={8}
        end={12}
      />

      <SliderSection
        start={4}
        end={5}
      />

      <ProductSection
        search={search}
        start={12}
        end={16}
      />

      <Sponsored />

      <Footer />
    </>
  );
}

export default App;