"use client";
import { useState } from "react";
import { Search, X } from "lucide-react";
import TwoLineMenu from "./Menu";
import Menu from "./Home/Menu";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full h-20 flex px-6 py-5 flex-row justify-between items-center font1 relative z-50">
      {/* --- Left Section (Logo) --- */}
      <div className="w-fit flex items-center">
        <h1 className="font1 font-bold text-lg uppercase text-white">
          housemode
        </h1>
      </div>

      {/* --- Middle Section (Address + Contact) --- */}
      <div className="hidden md:flex w-1/3 px-10 flex-row justify-between">
        <div>
          <p className="text-sm font-semibold text-white">
            France, Paris <br /> str.Belieien 29 <br /> App.29
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">
            hi@housemode.com <br /> (+01) 253-24-00
          </p>
        </div>
      </div>

      {/* --- Right Section (Button + Menu) --- */}
      <div className="hidden md:flex w-fit px-5 flex-row gap-10 items-center">
        <div className="w-60 h-12 rounded-full border border-white flex justify-between items-center px-3">
          <h3 className="font-semibold text-sm text-white">Say, "Hello"</h3>
          <div className="w-8 h-8 rounded-full bg-yellow-300 flex items-center justify-center">
            <span className="relative inline-block h-[2px] w-6 bg-black">
              <span
                className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 
               border-t-[4px] border-t-transparent 
               border-b-[4px] border-b-transparent 
               border-l-[6px] border-l-black"
              ></span>
            </span>
          </div>
        </div>
      </div>

      {/* --- Mobile Menu Icon --- */}
      <div >
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white focus:outline-none"
        >
          {menuOpen ? <X size={28} /> : <TwoLineMenu />}
        </button>
      </div>

      {/* --- Fullscreen Menu --- */}
      {menuOpen && (
        <div className="absolute top-0 left-0 w-full h-screen px-8 py-4 bg-black flex flex-col justify-center items-center md:items-start  gap-8 text-white text-2xl font-semibold transition-all duration-300">

          <div className="w-full h-fit flex flex-row">
            <h1 className="text-3xl text-white uppercase">HouseMode</h1>
            <button
              className="absolute top-6 right-6 text-white"
              onClick={() => setMenuOpen(false)}
            >
              <X size={28} />
            </button>
          </div>

          <Menu />

        </div>
      )}
    </header>
  );
}

export default Header;
