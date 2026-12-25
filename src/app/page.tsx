import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GSTCalculator from "@/components/GSTCalculator";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-x-clip">
      <section id="home" className="pt-[72px]">
        <Hero />
      </section>

      <section
        id="calculator"
        className="py-16 sm:py-20 relative border-y border-slate-200/60 dark:border-white/10 bg-white/45 dark:bg-[#071426]/50 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-4 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center gap-10 lg:gap-14 justify-between">
            <div className="max-w-xl text-center lg:text-left">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0E4D7B] dark:text-sky-300 bg-[#0E4D7B]/8 dark:bg-sky-400/10 px-3.5 py-1.5 rounded-full border border-[#0E4D7B]/15 dark:border-sky-400/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E4D7B] dark:bg-sky-400" />
                Free Utility Tool
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2545] dark:text-white mt-5 mb-4 tracking-tight">
                Calculate GST Instantly
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-7">
                Whether preparing a client invoice, verifying purchase bills, or
                reconciling monthly returns, compute exact exclusive or
                inclusive GST figures in seconds.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-bold text-[#0E4D7B] dark:text-sky-300 hover:text-[#0B2545] dark:hover:text-white transition-colors group"
              >
                <span>Need assistance filing your GST returns?</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="w-full lg:w-[430px] shrink-0">
              <GSTCalculator />
            </div>
          </div>
        </div>
      </section>

      <Services />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
