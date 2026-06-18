"use client";

import React from "react";
import { motion } from "motion/react"
import { Card, Input, Button } from "@heroui/react";
import { Search, MapPin, Briefcase, Users, Star } from "lucide-react";

export default function HeroSection() {
  const trendingPositions = ["Product Designer", "AI Engineering", "Devops Engineer"];

  const stats = [
    {
      icon: <Search className="w-5 h-5 text-zinc-400" />,
      value: "50K",
      label: "Active Jobs",
    },
    {
      icon: <Briefcase className="w-5 h-5 text-zinc-400" />,
      value: "12K",
      label: "Companies",
    },
    {
      icon: <Users className="w-5 h-5 text-zinc-400" />,
      value: "2M",
      label: "Job Seekers",
    },
    {
      icon: <Star className="w-5 h-5 text-zinc-400" />,
      value: "97%",
      label: "Satisfaction Rate",
    },
  ];

  return (
    <div className="relative w-full bg-[#030303] text-white flex flex-col items-center overflow-hidden px-4 select-none">
      
      {/* ----------------- ১. গ্লোবাল ব্যাকগ্রাউন্ড এলিমেন্টস ----------------- */}
      
      {/* গ্লোব ইমেজ ব্যাকগ্রাউন্ড (যা পুরো সেকশনের মাঝ বরাবর গ্লো করবে) */}
      <div 
        className="absolute inset-0 w-full h-full bg-center bg-no-repeat opacity-40 pointer-events-none mix-blend-screen z-0 scale-125 md:scale-100"
        style={{ 
          backgroundImage: `url('/images/globe.png')`,
          backgroundPosition: 'center 60%' /* ব্যানার ও স্ট্যাটসের সংযোগস্থলে ইমেজ সেট করার জন্য */
        }}
      />

      {/* টপ পার্পল গ্লো ইফেক্ট */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/15 blur-[140px] rounded-full pointer-events-none" />
      
      {/* কার্ড এরিয়ার পেছনের মিডল গ্লো ইফেক্ট */}
      <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />


      {/* ----------------- ২. হিরো ব্যানার সেকশন ----------------- */}
      <div className="relative z-10 max-w-3xl w-full text-center flex flex-col items-center gap-6 pt-24 pb-16">
        
        {/* মিনি পিল ব্যাজ */}
        <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 backdrop-blur-md px-4 py-1.5 rounded-full shadow-inner">
          <Briefcase className="w-4 h-4 text-orange-500 fill-orange-500/20" />
          <span className="text-[11px] font-semibold tracking-wider text-zinc-300 uppercase">
            50,000+ New Jobs This Month
          </span>
        </div>

        {/* মেইন হেডিং */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-2 max-w-2xl leading-[1.15]">
          Find Your Dream Job Today
        </h1>

        {/* সাবটাইটেল */}
        <p className="text-sm md:text-base text-zinc-400 font-light max-w-xl leading-relaxed">
          HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
        </p>

        {/* সার্চ বার কনটেইনার */}
        <div className="w-full max-w-2xl mt-4 bg-zinc-950/80 border border-zinc-800 rounded-2xl p-2 flex flex-col md:flex-row items-center gap-2 backdrop-blur-md shadow-2xl">
          
          {/* জব টাইটেল ইনপুট */}
          <Input
            type="text"
            placeholder="Job title, skill or company"
            startContent={<Search className="w-4 h-4 text-zinc-500 shrink-0" />}
            variant="flat"
            className="w-full bg-transparent"
            classNames={{
              inputWrapper: "bg-transparent hover:bg-transparent focus-within:bg-transparent shadow-none border-0",
              input: "placeholder:text-zinc-500 text-white text-sm"
            }}
          />

          {/* ডেস্কটপ ডিভাইডার লাইন */}
          <div className="hidden md:block h-6 w-[1px] bg-zinc-800" />

          {/* লোকেশন ইনপুট */}
          <Input
            type="text"
            placeholder="Location or Remote"
            startContent={<MapPin className="w-4 h-4 text-zinc-500 shrink-0" />}
            variant="flat"
            className="w-full bg-transparent"
            classNames={{
              inputWrapper: "bg-transparent hover:bg-transparent focus-within:bg-transparent shadow-none border-0",
              input: "placeholder:text-zinc-500 text-white text-sm"
            }}
          />

          {/* সার্চ বাটন */}
          <Button 
            isIconOnly
            className="w-full md:w-11 h-11 min-w-11 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-colors duration-200 shrink-0"
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>

        {/* ট্রেন্ডিং পজিশন ট্যাগস */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-2 text-xs">
          <span className="text-zinc-500">Trending Position:</span>
          {trendingPositions.map((tag, i) => (
            <button
              key={i}
              className="px-3 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-800/80 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>


      {/* ----------------- ৩. হিরো স্ট্যাটস সেকশন ----------------- */}
      <div className="relative z-10 max-w-5xl w-full text-center space-y-12 pt-12 pb-24">
        
        {/* হেডার টেক্সট */}
        <div className="space-y-3">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-zinc-200">
            Assisting over <span className="text-white font-semibold">15,000 job seekers</span>
          </h2>
          <p className="text-lg text-zinc-400 font-light">
            find their dream positions.
          </p>
          <motion.p animate={{rotate: 360}}>Remote jobs available</motion.p>
        </div>

        {/* HeroUI গ্রিড কার্ডস */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="bg-zinc-950/60 border border-zinc-800/80 backdrop-blur-md p-6 rounded-2xl flex flex-col items-start justify-between min-h-[160px] text-left transition-all duration-300 hover:border-purple-500/40 hover:bg-zinc-900/60"
              shadow="none"
            >
              {/* আইকন বক্স */}
              <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800/60 mb-4">
                {stat.icon}
              </div>

              {/* ভ্যালু ও লেবেল */}
              <div className="space-y-1">
                <span className="text-3xl font-bold tracking-tight text-white block">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider block">
                  {stat.label}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}



 