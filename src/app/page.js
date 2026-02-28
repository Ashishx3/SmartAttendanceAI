"use client";

import Navbar from "@/components/navbar";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">

      <Navbar />

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          AI Powered <span className="text-green-400">Classroom Analyzer</span>
        </motion.h1>

        <p className="mt-6 text-lg md:text-2xl text-gray-400 max-w-3xl">
          Smart attendance tracking. Engagement scoring. 
          Distraction detection. 
          Automated performance reports.
        </p>

        <div className="mt-10 flex gap-6">
          <button className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-xl text-lg font-semibold transition">
            Start Monitoring
          </button>

          <button className="border border-white px-8 py-3 rounded-xl text-lg hover:bg-white hover:text-black transition">
            Learn More
          </button>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="px-10 py-20 bg-neutral-950">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <FeatureCard
            title="Real-Time Monitoring"
            desc="Track student presence, mobile usage, and teacher availability instantly."
          />

          <FeatureCard
            title="Engagement Score Engine"
            desc="Smart algorithm calculates classroom engagement automatically."
          />

          <FeatureCard
            title="AI Report Generator"
            desc="Auto-generated performance insights with motivational feedback."
          />

          <FeatureCard
            title="Analytics Dashboard"
            desc="View session history, attendance trends and focus patterns."
          />

          <FeatureCard
            title="Secure Authentication"
            desc="JWT-based secure login and session protection."
          />

          <FeatureCard
            title="Scalable Backend"
            desc="Built with modern architecture for future AI integrations."
          />

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="px-8 py-24 text-center">

        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          Why This App?
        </h2>

        <p className="text-gray-400 max-w-4xl mx-auto text-lg md:text-xl leading-relaxed">
          Traditional classrooms lack performance analytics. 
          Our AI-powered system bridges the gap by transforming 
          raw classroom activity into actionable insights. 
          Teachers get instant feedback. 
          Institutions get measurable engagement metrics.
        </p>

      </section>

      {/* FOOTER */}
      <footer className="bg-neutral-950 py-8 text-center text-gray-500">
        © 2026 AI Classroom Analyzer | Built with Next.js & MongoDB
      </footer>

    </div>
  );
}


function FeatureCard({ title, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-neutral-900 p-8 rounded-2xl shadow-xl hover:shadow-green-500/20 transition"
    >
      <h3 className="text-2xl font-bold mb-4 text-green-400">
        {title}
      </h3>
      <p className="text-gray-400">
        {desc}
      </p>
    </motion.div>
  );
}