import React from 'react';
import { Link } from 'react-router-dom';
// import hospital1 from "../assets/hospital1.jpg";


function Navbar() {
  return (
    <header className="h-16 bg-white flex items-center justify-between fixed w-full top-0 z-50 shadow-md">
      <div className="container mx-auto flex items-center justify-between h-full px-4 md:px-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Marwo Care🏨</h1>
        <nav className='flex space-x-4 md:space-x-6 font-semibold'>
          <Link to="/" className="text-gray-700 hover:text-blue-500 px-2 md:px-4 py-2 transition-colors duration-200">Home</Link>
          <Link to="/services" className="text-gray-700 hover:text-blue-500 px-2 md:px-4 py-2 transition-colors duration-200">Services</Link>
          <Link to="/doctors" className="text-gray-700 hover:text-blue-500 px-2 md:px-4 py-2 transition-colors duration-200">Doctors</Link>
          <Link to="/appointment" className="text-gray-700 hover:text-blue-500 px-2 md:px-4 py-2 transition-colors duration-200">Appointment</Link>
          <Link to="/contacts" className="text-gray-700 hover:text-blue-500 px-2 md:px-4 py-2 transition-colors duration-200">Contacts</Link>
          <Link to="/appointment">
            <button 
              type='button' 
              className='px-6 py-3 rounded-lg shadow-xl bg-gradient-to-r from-indigo-400 to-indigo-600 hover:opacity-90 text-white transition duration-300'
              aria-label='Go to Appointment'
            >
              Book Now
            </button>
          </Link>
        </nav> 
      </div>
    </header>
  );
}

export default Navbar;
