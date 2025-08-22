import { Bars3Icon } from '@heroicons/react/24/solid';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.png';


export default function Header() {
  const [togglebnt, settogglebnt] = useState(false);

  return (
    <header className="flex fixed w-full bg-black justify-between text-white px-5 py-2 z-50">
       <Link to="/" id="home" className="z-10">
    <img src={Logo} alt="Logo" className="w-20 h-auto hover:opacity-80" />
  </Link>
      <nav className="hidden relative md:block portnav">
        <ul className="flex z-50 font-bold text-xl font-modernfont space-x-6">
          <li className="flex hover:text-blue-500 duration-300">
            <Link to="/">Dashboard</Link>
          </li>
         
          <li className="flex hover:text-blue-500 duration-300">
            <a href="#template">Template</a>
          </li>
          <li className="flex hover:text-blue-500 duration-300">
            <a href="#prices">Prices</a>
          </li>
          <li className="flex relative left-1/2 hover:text-blue-500 duration-300">
            <a href="#contact">Login</a>
          </li>
          
        </ul>
      </nav>
      {togglebnt && (
        <nav className="block md:hidden">
          <ul
            className="flex flex-col font-bold text-black duration-300 mobilnav animate-fade-in-right"
            onClick={() => settogglebnt(!togglebnt)}
          >
            <li className="flex justify-center items-center hover:text-blue-950">
              <Link to="/">dashboard</Link>
            </li>
            <li className="flex justify-center items-center hover:text-blue-950">
              <a href="#Example">Example</a>
            </li>
            <li className="flex justify-center items-center hover:text-blue-950">
              <a href="#template">template</a>
            </li>
            <li className="flex justify-center items-center hover:text-blue-950">
              <a href="#prices">prices</a>
            </li>
            <li className="flex justify-center items-center hover:text-blue-950">
              <a href="#Account">Account</a>
            </li>
          </ul>
        </nav>
      )}
      <button onClick={() => settogglebnt(!togglebnt)}>
        <Bars3Icon className="fixed right-6 top-4 block md:hidden mobilnav1 text-white h-5" />
      </button>
    </header>
  );
}