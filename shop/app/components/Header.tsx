'use client';
import Navbar from "./Navbar";
import { motion } from "motion/react";

const Header = () => {
  return (
   
      <div className=" px-40 mx-auto">
        <div className=" flex justify-between py-3 align-center baseline-center">
           <div className="flex items-end gap-2 py-4">
          <span className="font-logo text-4xl md:text-5xl font-bold leading-[54px] text-foreground">
            MKY<br />COMM
          </span>
          <span className="w-2 h-2 rounded-full bg-secondary mb-2" />
         
        </div>
         <motion.header
      className="  py-2.5"
      initial={{ opacity: 0, y: 200 }}
      animate={{ opacity: 1, y: 10 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
         <Navbar />
         </motion.header>
        </div>
       
      </div>
    // </motion.header>
  );
};

export default Header;