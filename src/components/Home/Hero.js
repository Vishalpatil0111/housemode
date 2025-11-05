'use client'
import Header from "../Header"

function Hero() {
  return (
    <div className="w-full h-screen flex flex-col items-center bg-[url('/images/home.jpg')] bg-center bg-cover relative overflow-hidden">
      <Header/>

      {/* Top Section */}
      <div className="absolute  top-1/3 w-full md:w-3/4 lg:w-1/2 flex flex-col md:flex-row px-5 md:p-0 items-start  md:justify-between gap-6 text-center md:text-left">
       <div className="flex flex-col  h-fit">
         <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-snug">
          We Craft Architecture
         
        </h1>
        <h1 className="text-black w-fit text-2xl sm:text-3xl bg-white md:px-2">Since 2024</h1>
       </div>
        <p className="text-white font-medium text-lg md:text-md leading-6">
          Rendering <br />3D Visuals <br />Modelling
        </p>
      </div>

      {/* Bottom Section */}
      <div className="absolute bottom-8 w-full px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col">
        <h1 className="text-[12vw] sm:text-[10vw] md:text-[10vw] font-semibold leading-5 text-white">
          Your House is
        </h1>
        <h1 className="text-[12vw] sm:text-[10vw] md:text-[10vw] font-semibold text-end text-white">
          Place <span className="text-orange-200">of Life</span>
        </h1>
      </div>
    </div>
  )
}

export default Hero
