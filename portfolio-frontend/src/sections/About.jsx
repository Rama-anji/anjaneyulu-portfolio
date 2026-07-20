import { useRef, useState, useEffect } from "react";
import { Search, Layers, Sparkles, Rocket } from "lucide-react";

import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";
import Reveal from "../components/common/Reveal";

export default function About() {

  return (
    <section
      id="about"
      className="relative py-10 bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      <Container>
        <SectionHeader
          title="About"
          highlight="Me"
          subtitle="How I think, build, and deliver real-world software"
        />

        {/* INTRO GRID */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
          
          {/* LEFT CONTENT */}
          <Reveal>
            <div className="flex flex-col justify-between h-full text-center lg:text-left">
              <div>
                <h3 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-slate-900">Full-Stack Engineer with a </span>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-blue-500">
                    Product, Performance & AI Focus
                  </span>
                </h3>

                <p className="mt-6 text-lg text-slate-700 leading-relaxed">
                  I’m{" "}
                  <span className="font-semibold text-slate-900">
                    Anjaneyulu
                  </span>
                  , a Full-Stack Developer specializing in building scalable,
                  high-performance, and SEO-optimized web applications that solve
                  real business problems.
                </p>

                <p className="mt-4 text-lg text-slate-700 leading-relaxed">
                  My work spans modern frontend systems, secure backend
                  architectures, AI integrations, automation, and performance
                  optimization—ensuring products are fast, discoverable, and
                  built to scale.
                </p>

                <p className="mt-4 text-lg text-slate-700 leading-relaxed">
                  I’m currently advancing into machine learning to design
                  intelligent, data-driven systems that improve decision-making,
                  personalization, and operational efficiency.
                </p>
              </div>
            </div>
          </Reveal>

          {/* RIGHT STATS / VALUE CARDS */}
          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 h-full">
              {[
                ["3+", "Years of Production Experience"],
                ["20+", "Projects Delivered"],
                ["100%", "SEO-Optimized Architectures"],
                ["AI", "Automation & Smart Integrations"],
                ["ML", "Learning & Applied Use-Cases"],
                ["Scale", "Performance-First Systems"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="
                    relative rounded-2xl p-[1px]
                    bg-gradient-to-br from-indigo-300 via-blue-300 to-indigo-400
                  "
                >
                  <div
                    className="
                      h-full rounded-2xl bg-white p-4 sm:p-6
                      shadow-sm
                      transition-all duration-300
                      hover:shadow-xl
                      hover:-translate-y-1
                      hover:ring-2 hover:ring-indigo-300/40
                    "
                  >
                    <p className="text-3xl sm:text-4xl font-extrabold text-indigo-600">
                      {value}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600 break-words">
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>


 {/* Process section */}
 <div className="relative mt-20 py-10 bg-gradient-to-br from-brand-100 via-brand-200 to-brand-300 overflow-hidden">
  <Container>
    <Reveal>
      <div className="text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
          My <span className="text-indigo-700">Process</span>
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-700">
          A clear, structured workflow I follow to design, build, and scale
          high-quality digital products.
        </p>
      </div>
    </Reveal>

    {/* PROCESS CARDS */}
    <div className="relative mt-20">

      {/* CONNECTING LINE (DESKTOP ONLY) */}
      <div className="hidden lg:block absolute top-12 left-0 right-0 h-[6px] bg-indigo-300/50 rounded-full" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 lg:gap-16 relative z-10">
        {[
          {
            title: "Discovery & Strategy",
            desc:
              "Understand business goals, users, and constraints to define the right technical direction.",
            icon: Search,
          },
          {
            title: "Architecture & Build",
            desc:
              "Design scalable system architecture and implement clean, maintainable frontend and backend solutions.",
            icon: Layers,
          },
          {
            title: "Optimization & Intelligence",
            desc:
              "Improve performance, SEO, automation, and integrate AI & ML where it adds value.",
            icon: Sparkles,
          },
          {
            title: "Delivery & Scale",
            desc:
              "Deploy, monitor, and evolve the product with security, reliability, and growth in mind.",
            icon: Rocket,
          },
        ].map((step, i) => {
          const Icon = step.icon;

          return (
            <Reveal key={step.title} delay={0.1 * i}>
              <div className="relative flex flex-col items-center text-center">

                {/* ICON (HALF OUTSIDE CARD) */}
                <div className="absolute -top-10 z-20">
                  <div
                    className="
                      w-20 h-20 rounded-full
                      bg-white
                      border-4 border-indigo-500
                      flex items-center justify-center
                      shadow-lg
                    "
                  >
                    <Icon className="w-8 h-8 text-indigo-600" />
                  </div>
                </div>

                {/* CARD */}
                <div
                  className="
                    pt-14
                    px-6 pb-8
                    rounded-2xl
                    bg-white
                    border border-indigo-200
                    shadow-md
                    transition-all duration-300
                    hover:shadow-xl
                    hover:-translate-y-2
                    hover:border-indigo-400
                  "
                >
                  <h4 className="text-lg font-semibold text-slate-900">
                    {step.title}
                  </h4>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </Container>
</div>


 {/* CORE CAPABILITIES */}
<Reveal delay={0.35}>
  <div className="mt-10">
    <h2 className="text-3xl text-center font-semibold">
      <span className="text-slate-900">Core</span>{" "}
      <span className="text-indigo-600">Capabilities</span>
    </h2>

    <p className="mt-3 text-center max-w-2xl mx-auto text-slate-600">
      A balanced skill set covering modern frontend, scalable backend systems,
      AI integrations, SEO optimization, and production-ready deployment.
    </p>

    <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      
      {/* FRONTEND */}
      <div className="rounded-2xl border border-indigo-400 bg-white p-6 shadow-sm hover:shadow-md transition">
        <h5 className="text-sm font-semibold text-center text-indigo-600 uppercase tracking-wide">
          Frontend
        </h5>
        <ul className="mt-4 space-y-2 text-center text-sm text-slate-700">
          <li>Modern React & SPA Architecture</li>
          <li>Responsive & Accessible UI Systems</li>
          <li>State Management & Performance Optimization</li>
        </ul>
      </div>

      {/* BACKEND */}
      <div className="rounded-2xl border border-indigo-400 bg-white p-6 shadow-sm hover:shadow-md transition">
        <h5 className="text-sm font-semibold text-center text-indigo-600 uppercase tracking-wide">
          Backend
        </h5>
        <ul className="mt-4 space-y-2 text-center text-sm text-slate-700">
          <li>MERN Stack Development</li>
          <li>FastAPI & RESTful APIs</li>
          <li>Node.js & PHP Backend Systems</li>
        </ul>
      </div>

      {/* AI & ML */}
      <div className="rounded-2xl border border-indigo-400 bg-white p-6 shadow-sm hover:shadow-md transition">
        <h5 className="text-sm font-semibold text-center text-indigo-600 uppercase tracking-wide">
          AI & Intelligence
        </h5>
        <ul className="mt-4 space-y-2 text-center text-sm text-slate-700">
          <li>AI Integrations & Chatbots</li>
          <li>Automation & Smart Workflows</li>
          <li>Applied Machine Learning (In Progress)</li>
        </ul>
      </div>

      {/* SEO & PERFORMANCE */}
      <div className="rounded-2xl border border-indigo-400 bg-white p-6 shadow-sm hover:shadow-md transition">
        <h5 className="text-sm font-semibold text-center text-indigo-600 uppercase tracking-wide">
          SEO & Performance
        </h5>
        <ul className="mt-4 space-y-2 text-sm text-center text-slate-700">
          <li>SEO-Optimized Architecture</li>
          <li>Core Web Vitals Optimization</li>
          <li>Performance & Load Optimization</li>
        </ul>
      </div>

      {/* SECURITY */}
      <div className="rounded-2xl border border-indigo-400 bg-white p-6 shadow-sm hover:shadow-md transition">
        <h5 className="text-sm font-semibold text-center text-indigo-600 uppercase tracking-wide">
          Security
        </h5>
        <ul className="mt-4 space-y-2 text-sm text-center text-slate-700">
          <li>Authentication & Authorization</li>
          <li>Secure API Design</li>
          <li>Data Validation & Protection</li>
        </ul>
      </div>

      {/* DEPLOYMENT */}
      <div className="rounded-2xl border border-indigo-400 bg-white p-6 shadow-sm hover:shadow-md transition">
        <h5 className="text-sm font-semibold text-center text-indigo-600 uppercase tracking-wide">
          Deployment & Scale
        </h5>
        <ul className="mt-4 space-y-2 text-center text-sm text-slate-700">
          <li>Production Deployment & Scaling</li>
          <li>Database Design & Modeling</li>
          <li>Monitoring & Maintenance</li>
        </ul>
      </div>
    </div>
  </div>
</Reveal>

      </Container>
    </section>
  );
}
