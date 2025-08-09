import "tailwindcss";
import Image from "next/image";
import Head from "next/head";
import { BsMoonStarsFill } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import {motion} from "framer-motion";
import ProfileImage from "../public/p2.png"
import Ser_1 from "../public/design.png"
import Ser_2 from "../public/code.png"
import Ser_3 from "../public/design.png"

import web_1 from "../public/web1.png"
import web_2 from "../public/web2.png"
import web_3 from "../public/web3.png"
import web_4 from "../public/web1.png"
import web_5 from "../public/web2.png"
import web_6 from "../public/web3.png"


import { useState } from "react";

export default function Home() {

//function
const [darkmode,setdarkmode]= useState(false);

  return (
    <div className={darkmode ? "dark" : ""}>

      <Head>
         <title>Portfolio Website</title>
         <meta name="discription" content="genarate by create next app"/>
         <link rel="icon" href="/favicon.ico" />
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Google+Sans+Code:ital,wght@0,300..800;1,300..800&display=swap');
          </style>
      </Head>
      <main className="Poppins  bg-yellow-50 min-h-screen px-10 md:px-20 lg:px-40 ">
        <section> 
          {/* nav */}
          <nav className="py-10 px-4 flex justify-between">
              <h1 className=" text-sm md:text-xl ">Developing The Futer Today</h1>
          <ul className="flex items-center">
            <li>
                <BsMoonStarsFill 
                onClick={()=> setdarkmode(!darkmode)} 
                className=" cursor-pointer text-xl  mx-10 "/>
            </li>
            <li>
              <a href="https://drive.google.com/file/d/1dp22oqrNzxCQgSH108UIDUK2HH0MWvsW/view?usp=drive_link" download={"resume"} className="bg-yellow-300 text-black px-6 py-2 border-none rounded-md" >resume</a>
            </li>
          </ul>
          </nav>

          {/* hero */}
          <div className="text-center p-10">
            <h1 className="text-5xl font-bold text-yellow-400 md:text-6xl lg:text-7xl lg:mb-4">Dilshan Priyankara</h1>
            <h3 className="text-3xl font-medium py-4 md:text-3xl ">Mobile Apps and Website Developer</h3>
            <p className="text-sm py-4 text-gray-400 max-w-xl mx-auto md:text-md">My name is dilshan , a professional web designer and Graphic designer. I have been working in web designing for the last 3 years. I have proficiency at the WordPress website. I have experience with Responsive Mobile Friendly, userfriendly, and SEO-Friendly websites, whether business websites or online E-commerce stores. I also do custom building without using any CMS tool, building and creating websites from the scratch with Html, CSS, javascript, jquery, Bootstrap I also manage live client websites. if you have any questions, feel free to contact me. thank you! with love Dilshan.</p>
          </div>
          {/* social icons */}
          <div className="text-5xl flex justify-center gap-16 text-gray-600">
            <a href="https://github.com/Dilshan1016"><FaGithub /></a>
            <a href="https://x.com/"><FaTwitter /></a>
            <a href="https://www.linkedin.com/company/106811639/admin/dashboard/"><FaLinkedin /></a>
          </div>
          {/* profile */}
          <motion.div
          initial={{opacity:0 , scale:0.5}}
          animate={{opacity:1,scale:1}}
          transition={{duration:0.5}}
          >
          <div className="m-auto relative bg-gradient-to-b from-yellow-200 w-80 h-80 p-5 mt-20 rounded-full">
                <Image src ={ProfileImage} 
                alt="profile image" 
                layout="fill" 
                objectFit="cover"/>
          </div>
          </motion.div>
        </section>
        {/* services section */}
        <section className= "">
          <div className="">
            <h2 className="text-5xl py-10 font-bold opacity-60 ">Services I Offer</h2>
            <p className="text-sm py-4 text-gray-400 ">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
          </div>

          {/* services card */}
          <div className="md:flex lg:flex gap-10 mx-auto ">

            {/* 1 card */}
            <motion.div
            whileHover={{scale:1.1}}
            whileTap={{scale:0.9}}
            >
            <div className="bg-yellow-300 text-center p-5 shadow-sm  rounded-xl my-10">
              <Image src={Ser_1} 
              alt="designimage"
              width={100}
              height={100}
              className="inline"
              />
              <h2 className="text-2xl font-bold">Graphic Design</h2>
              <p className="text-sm py-4 text-gray-800 leading-6">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It ha</p>
            </div>
            </motion.div>

              {/* 2 card */}
               <motion.div
            whileHover={{scale:1.1}}
            whileTap={{scale:0.9}}
            >
            <div className="bg-yellow-300 text-center shadow-sm p-5 rounded-xl my-10">
              <Image src={Ser_2} 
              alt="designimage"
              width={100}
              height={100}
              className="inline"
              />
              <h2 className="text-2xl font-bold">Website Development</h2>
              <p className="text-sm py-4 text-gray-800 leading-6">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It ha</p>
            </div>
              </motion.div>

              {/* 3 card */}
               <motion.div
            whileHover={{scale:1.1}}
            whileTap={{scale:0.9}}
            >
            <div className="bg-yellow-300 text-center shadow-sm p-5 rounded-xl my-10">
              <Image src={Ser_3} 
              alt="designimage"
              width={100}
              height={100}
              className="inline"
              />
              <h2 className="text-2xl font-bold">Digital Marketing</h2>
              <p className="text-sm py-4 text-gray-800 leading-6">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It ha</p>
            </div>
              </motion.div>
          </div>
        </section>

        {/* portfolio section */}

        <section className="">
          <div className="">
            <h2 className="text-5xl py-6 font-bold opacity-60 ">Portfolio</h2>
            <p className="text-sm py-4 text-gray-400 ">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
          </div>

          {/* images */}

          <div className="flex flex-col gap-10 p-10 lg:flex-row lg:flex-wrap">

   
           <div className="basis-1/3 flex-1 ">
          <motion.div whileHover={{scale:1.1 , rotate:3}} whileTap={{scale:0.8,rotate:-10,borderRadius:"100%",}}>
           <Image src={web_1} alt="web1" layout="responsive" className="rounded-lg object-cover"/></motion.div></div>
          

       
           <div className="basis-1/3 flex-1 ">
           <motion.div whileHover={{scale:1.1 , rotate:3}} whileTap={{scale:0.8,rotate:-10,borderRadius:"100%",}}>
            <Image src={web_2} alt="web2" layout="responsive" className="rounded-lg object-cover"/></motion.div></div> 
        

        
           <div className="basis-1/3 flex-1 ">
           <motion.div whileHover={{scale:1.1 , rotate:3}} whileTap={{scale:0.8,rotate:-10,borderRadius:"100%",}}>
            <Image src={web_3} alt="web3" layout="responsive" className="rounded-lg object-cover"/></motion.div></div> 
       

          
           <div className="basis-1/3 flex-1 ">
           <motion.div whileHover={{scale:1.1 , rotate:3}} whileTap={{scale:0.8,rotate:-10,borderRadius:"100%",}}>
            <Image src={web_4} alt="web4" layout="responsive" className="rounded-lg object-cover"/></motion.div></div>
   

        
           <div className="basis-1/3 flex-1 ">
           <motion.div whileHover={{scale:1.1 , rotate:3}} whileTap={{scale:0.8,rotate:-10,borderRadius:"100%",}}>
             <Image src={web_5} alt="web5" layout="responsive" className="rounded-lg object-cover"/></motion.div></div>
       

          
           <div className="basis-1/3 flex-1 "> 
           <motion.div whileHover={{scale:1.1 , rotate:3}} whileTap={{scale:0.8,rotate:-10,borderRadius:"100%",}}>
            <Image src={web_6} alt="web6" layout="responsive" className="rounded-lg object-cover"/></motion.div></div> 
          

          </div>
        </section>

        {/* footer */}
        <section className="">
          <footer className="border-t-2 border-black text-sm opacity-70 flex flex-col gap-5 items-center justify-center py-10  lg:items-center">
            <div className="">
              <h3 className="text-base mb-2 ">Contact For More Details</h3>
              <p className=" opacity-40">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled </p>
            </div>
              <div className="text-3xl flex justify-center gap-16 text-gray-600">
              <a href="https://github.com/Dilshan1016"><FaGithub /></a>
              <a href="https://x.com/"><FaTwitter /></a>
              <a href="https://www.linkedin.com/company/106811639/admin/dashboard/"><FaLinkedin /></a>
            </div>
            <div className="">
              <p className="pt-5 font-bold">Copyright © 2025 Dilshan Priyankara </p>
            </div>
          </footer>
        </section>
      </main>

    </div>
  )
}