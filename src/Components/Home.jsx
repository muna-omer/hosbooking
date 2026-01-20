import React from "react";
import hospital1 from "../assets/hospital1.jpg";

function Home() {
  return (
     <section className="min-h-screen pt-16 bg-gradient-to-r from-blue-700 to-blue-600 flex items-center">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="text-white">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-500/30 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            <span className="text-sm font-medium">Trusted Healthcare Provider</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Your Health, <br /> Our Priority
          </h1>

          {/* Description */}
          <p className="text-blue-100 max-w-lg mb-8">
            Providing compassionate, quality healthcare services with a team of
            experienced professionals dedicated to your wellbeing.
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <button className="bg-green-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-green-500 transition">
              Book Appointment
            </button>

            <button className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-xl  border-blue-600 border-4">
            <img
              src={hospital1}
              alt="Hospital corridor"
              className="w-full  max-w-7xl h-72 object-cover rounded-2xl shadow-lg border-blue-600 border-4"
            />
          </div>

          {/* Call Button */}
   <button
  className="bottom-6 right-6 fixed bg-red-500 p-4 rounded-full shadow-lg hover:bg-red-600 transition"
  style={{
    boxShadow: '0 0 15px rgba(255,0,0,0.7)',
    animation: 'pulseShadow 1.5s infinite ease-in-out'
  }}
>
  <i className="fa-solid fa-phone text-black">📞</i>
</button>

        </div>

      </div>
    </section>
  );
}   




export default Home;