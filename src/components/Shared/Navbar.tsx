"use client";

import { motion } from "framer-motion";
import logo from "../../assets/illustrations/il_berry_logo.png";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../../components/UI/drawer";
import { useRef } from "react";

const NAVIGATION: { label: string; path: string }[] = [
  { label: "HOME", path: "/" },
  { label: "WORK", path: "#work" },
  { label: "COMMISSION", path: "#commission" },
  { label: "ABOUT", path: "/about" },
];

export default function Navbar() {
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  return (
    <div className="justify-center p-0 flex max-w-screen bg-gradient-to-b from-black/40 to-transparent">
      <div className="w-4/5 md:w-1/4 flex pt-5 md:p-2 items-center justify-center">
        <img src={logo.src} className="h-full w-1/2 md:h-3/4 md:w-3/4 pt-1" />
      </div>
      <div className="hidden md:flex text-white drop-shadow-2xl p-4 w-3/4 justify-between h-full">
        {/* <div className="flex w-1/4 justify-center">
          <p className="text-6xl m-0 font-bold">Berry</p>
        </div> */}
        <div className="flex w-3/4 justify-around items-center pt-4 px-4 font-bold text-3xl">
          {NAVIGATION.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.2 }} // Scale up on hover
              transition={{ type: "spring", stiffness: 200 }} // Smooth bounce effect
              className="cursor-pointer"
              onClick={() => {
                if (item.path.startsWith("#")) {
                  // If we're not on the home page, navigate to home first
                  if (window.location.pathname !== "/") {
                    window.location.href = "/";
                    // Store the target section in localStorage to scroll to it after navigation
                    localStorage.setItem("targetSection", item.path);
                  } else {
                    // If already on home page, just scroll to the section
                    drawerCloseRef.current?.click();
                    setTimeout(() => {
                      const element = document.getElementById(item.path);
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }, 100);
                  }
                  return;
                }
                window.location.href = item.path;
              }}
            >
              <p>{item.label}</p>
            </motion.div>
          ))}
          <motion.div
            key={"contact"}
            whileHover={{ scale: 1.2 }} // Scale up on hover
            transition={{ type: "spring", stiffness: 200 }} // Smooth bounce effect
            className="cursor-pointer"
            onClick={() => {
              window.open(
                "https://mail.google.com/mail/?view=cm&fs=1&to=berruriii@gmail.com&su=Hello%20There&body=I%20have%20a%20question%20about%20your%20services",
                "_blank",
              );
            }}
          >
            <p>CONTACT</p>
          </motion.div>
        </div>
        <div className="flex w-1/4 justify-center gap-6 items-center pt-4">
          <div
            className="cursor-pointer"
            onClick={() =>
              window.open("https://www.instagram.com/berruriii/", "_blank")
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334"></path>
            </svg>
          </div>
          {/* <div
            className="cursor-pointer"
            onClick={() =>
              window.open("https://www.instagram.com/berruriii/", "_blank")
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"></path>
            </svg>
          </div> */}
        </div>
      </div>
      <Drawer>
        <DrawerTrigger asChild className="block md:hidden">
          <button className="bg-transparent border-none outline-none focus:outline-none focus:ring-0 shadow-none p-0 m-0 w-1/5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              fill="none"
              stroke="white"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </DrawerTrigger>
        <DrawerContent className="bg-[#fedaca] text-center">
          <DrawerHeader>
            <DrawerDescription className="flex flex-col pb-2">
              {NAVIGATION.map((item, index) => (
                <div
                  onClick={() => {
                    if (item.path.startsWith("#")) {
                      // If we're not on the home page, navigate to home first
                      // if (window.location.pathname !== "/") {
                      window.location.href = "/";
                      // Store the target section in localStorage to scroll to it after navigation
                      localStorage.setItem("targetSection", item.path);
                      // } else {
                      //   // If already on home page, just scroll to the section
                      //   const element = document.getElementById(item.path);
                      //   if (element) {
                      //     element.scrollIntoView({ behavior: "smooth" });
                      //   }
                      // }
                      return;
                    }
                    window.location.href = item.path;
                  }}
                >
                  <p className="font-bold text-2xl text-[#743434]">
                    {item.label}
                  </p>
                </div>
              ))}
              <div
                onClick={() => {
                  window.open(
                    "https://mail.google.com/mail/?view=cm&fs=1&to=berruriii@gmail.com&su=Hello%20There&body=I%20have%20a%20question%20about%20your%20services",
                    "_blank",
                  );
                }}
              >
                <p className="font-bold text-2xl text-[#743434]">CONTACT</p>
              </div>
            </DrawerDescription>
          </DrawerHeader>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
