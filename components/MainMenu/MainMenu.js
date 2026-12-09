"use client";
import Link from "next/link";
import { useState } from "react";
import { FaHouseUser, FaHeart, FaBars, FaCross, FaTimes } from "react-icons/fa";
import Image from "next/image";

export const MainMenu = ({
  items,
  categories
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-secondary text-white px-5 h-[64px] sticky top-0 z-20 ">
        <div className="mx-auto container flex items-center">
<div className="py-4 pl-5 flex text-primary">
          <Link href="/">
          <Image
            src="/images/blog-magazine-light.png"
            alt="Logo"
            width={120}
            height={40}
            className="object-contain"
          />
          </Link>
          
        </div>
        <div className="flex flex-1 justify-end md:hidden relative">
          <FaBars
            size={30}
            className="cursor-pointer"
            onClick={() => setIsMobileMenuOpen(true)}
          />
          {!!isMobileMenuOpen && (
            <div className="w-full fixed overflow-auto max-h-screen bg-black left-0 top-0 pt-20">
              <FaTimes
                className="fixed top-4 right-4 cursor-pointer z-10"
                size={35}
                onClick={() => setIsMobileMenuOpen(false)}
              />
              {(items || []).map((item) => (
                <div key={item.id} className="cursor-pointer relative group">
                  <div>
                    <a href={item.destination} className="p-5 block">
                      {item.label}
                    </a>
                  </div>
                  {!!item.subMenuItems?.length && (
                    <div className="pl-10">
                      {item.subMenuItems.map((subMenuItem) => (
                        <a
                          key={subMenuItem.id}
                          href={subMenuItem.destination}
                          className="block whitespace-nowrap p-5 "
                        >
                          {subMenuItem.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {(categories || []).map((item) => (
                <div key={item.id} className="cursor-pointer relative group">
                  <div>
                    <a href={item.destination} className="p-5 block">
                      {item.label}
                    </a>
                  </div>
                  {!!item.subMenuItems?.length && (
                    <div className="pl-10">
                      {item.subMenuItems.map((subMenuItem) => (
                        <a
                          key={subMenuItem.id}
                          href={subMenuItem.destination}
                          className="block whitespace-nowrap p-5 "
                        >
                          {subMenuItem.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex-1 justify-end hidden md:flex">
          {(items || []).map((item) => (
            <div
              key={item.id}
              className="hover:bg-slate-700 cursor-pointer relative group"
            >
              <div>
                <a href={item.destination} className="p-5 block">
                  {item.label}
                </a>
              </div>
              {!!item.subMenuItems?.length && (
                <div className="group-hover:block hidden bg-slate-800 text-right absolute right-0 top-full -mt-3">
                  {item.subMenuItems.map((subMenuItem) => (
                    <a
                      key={subMenuItem.id}
                      href={subMenuItem.destination}
                      className="block whitespace-nowrap p-5 hover:bg-slate-700"
                    >
                      {subMenuItem.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          {(categories || []).map((item) => (
            <div
              key={item.id}
              className="hover:bg-slate-700 cursor-pointer relative group"
            >
              <div>
                <a href={item.destination} className="p-5 block">
                  {item.label}
                </a>
              </div>
              {!!item.subMenuItems?.length && (
                <div className="group-hover:block hidden bg-slate-800 text-right absolute right-0 top-full -mt-3">
                  {item.subMenuItems.map((subMenuItem) => (
                    <a
                      key={subMenuItem.id}
                      href={subMenuItem.destination}
                      className="block whitespace-nowrap p-5 hover:bg-slate-700"
                    >
                      {subMenuItem.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        </div>
        
      </div>
    </>
  );
};