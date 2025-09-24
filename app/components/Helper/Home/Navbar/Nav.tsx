"use client";
import React, { useEffect, useState } from "react";
import { LuNetwork } from "react-icons/lu";
import { NavLinks } from "@/constant/constant";
import { HiBars3BottomRight } from "react-icons/hi2";
import Link from "next/link";
import ThemeToggler from "../../ThemeToggler";

type Props = {
  openNav: () => void;
};

const Nav = ({ openNav }: Props) => {
  const [navBg, setNavBg] = React.useState(false);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavBg(true);
      if (window.scrollY < 90) setNavBg(false);
    };

    window.addEventListener("scroll", handler);
    return () => {
      window.removeEventListener("scroll", handler);
    };
  }, []);

  return (
    <div
      className={`transition-all duration-200  h-[12vh] z-[10000] fixed w-full ${
        navBg ? "bg-white dark:bg-gray-900 shadow-md" : "fixed"
      } duration-200 h-[12vh] z-[10000 fixed] `}
    >
      <div className="flex items-center h-full justify-between w-[92%] mx-auto">
        <div className="flex items-center sm:space-x-20">
          {/* Logo */}

          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-cyan-800 dark:bg-white rounded-full flex items-center justify-center">
              <LuNetwork className="w-5 h-5 text-white dark:text-black" />
            </div>
            <h1 className="text-cl hidden sm:block md:text-2xl text-cyan-800 dark:text-white font-bold">
              DevHire
            </h1>
          </div>
          {/* Navbarlinks */}
          <div className="hidden lg:flex items-center space-x-10 ">
            {NavLinks.map((link) => {
              return (
                <Link
                  key={link.id}
                  href={link.url}
                  className="text-base hover:text-cyan-700 dark:hover:text-cyan-200 font-medium transition-all duration-200"
                >
                  <p>{link.Label}</p>
                </Link>
              );
            })}
          </div>
        </div>
        {/* Buttons */}
        <div className="flex items-center space-x-4">
          {/* Login/register button */}
          <button className="px-8 py-2.5 text-xs sm:text-sm rounded-lg cursor-pointer bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-900 hover:bg-gray-300 transition-all duration-300">
            Login / Register
          </button>
          {/* Job post button */}
          <button className="px-8 py-2.5 text-sm hidden sm:block rounded-lg cursor-pointer bg-cyan-700 hover:bg-cyan-900 transition-all duration-300 text-white">
            Job Post
          </button>
          {/* Theme button */}
          <ThemeToggler />
          {/* Burger menu */}
          <HiBars3BottomRight
            onClick={openNav}
            className="w-8 h-8 cursor-pointer dark:text-white text-black lg:hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Nav;
