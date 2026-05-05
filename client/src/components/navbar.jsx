import { useContext, useState } from "react";
import { Helper } from "../store/imp";

function Navbar() {
    const {nav,setnav,setsignup}=useContext(Helper);
  return (
    <nav className="w-full bg-black/80 backdrop-blur-md px-10 py-4 flex items-center justify-between text-white shadow-lg">
      
      
      <div className="text-3xl font-extrabold tracking-wide text-cyan-400 capitalize">
        hack<span className="text-white">fest</span>
      </div>

      
      <ul className="hidden md:flex gap-12 text-lg font-medium capitalize">
        <a href="#q"><li onClick={()=>setnav("home")} className={nav==="home"?`cursor-pointer border-b-2 hover:text-cyan-400 transition duration-300 border-b-cyan-400`:"cursor-pointer hover:text-cyan-400 transition duration-300"}>
          Home
        </li></a>
        <a href="#c"><li onClick={()=>setnav("contact")} className={nav==="contact"?`cursor-pointer border-b-2 hover:text-cyan-400 transition duration-300 border-b-cyan-400`:"cursor-pointer hover:text-cyan-400 transition duration-300"} >
          Contact
        </li></a>
      <a href="#l">  <li onClick={()=>setnav("gal")} className={nav==="gal"?`cursor-pointer border-b-2 hover:text-cyan-400 transition duration-300 border-b-cyan-400`:"cursor-pointer hover:text-cyan-400 transition duration-300"} >
          Gallery
        </li></a>
       <a href="#a"> <li onClick={()=>setnav("certificate")} className={nav==="certificate"?`cursor-pointer border-b-2 hover:text-cyan-400 transition duration-300 border-b-cyan-400`:"cursor-pointer hover:text-cyan-400 transition duration-300"} >
          Certificate
        </li></a>



       <a href="#k"> <li onClick={()=>setnav("reg")} className={nav==="reg"?`cursor-pointer border-b-2 hover:text-cyan-400 transition duration-300 border-b-cyan-400`:"cursor-pointer hover:text-cyan-400  transition duration-300 "} >
         Registration Process
        </li></a>
      </ul>

      
      <div>
        <button className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold hover:scale-105 transition duration-300 shadow-md" onClick={()=>setsignup(true)}>
          Sign Up
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
