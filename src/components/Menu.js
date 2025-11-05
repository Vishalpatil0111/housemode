"use client";
import { useState } from "react";

export default function TwoLineMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="w-8 h-8 flex flex-col justify-center items-center cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      <span
        className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
          open ? "rotate-45 translate-y-[3px]" : "-translate-y-[4px]"
        }`}
      ></span>
      <span
        className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
          open ? "-rotate-45 -translate-y-[3px]" : "translate-y-[4px]"
        }`}
      ></span>
    </div>
  );
}
