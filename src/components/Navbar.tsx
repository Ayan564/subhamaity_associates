"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { servicesData } from "@/data/services";
import { siteConfig, getWhatsAppUrl } from "@/lib/siteConfig";
import BrandLogo from "@/components/BrandLogo";
import {
  Phone,
  MessageSquare,
  Menu,
  X,
  Calculator,
  Briefcase,
  Users,
  Star,
  Mail,
  Home,
  ChevronDown,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const desktopMenuRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pathname = usePathname();
  const whatsappUrl = getWhatsAppUrl();
  const currentActive = pathname === "/" ? activeSection : "";

  const groupedServices = servicesData.reduce(
    (acc, service) => {
      if (!acc[service.category]) acc[service.category] = [];
      acc[service.category].push(service);
      return acc;
    },
    {} as Record<string, typeof servicesData>,
  );

  const navLinks = [
    { name: "Home", href: "/#home", id: "home", icon: Home },
    {
      name: "Calculator",
      href: "/#calculator",
      id: "calculator",
      icon: Calculator,
    },
    { name: "Services", href: "/#services", id: "services", icon: Briefcase },
    { name: "About", href: "/#about", id: "about", icon: Users },
    { name: "Reviews", href: "/#testimonials", id: "testimonials", icon: Star },
    { name: "Contact", href: "/#contact", id: "contact", icon: Mail },
  ];

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleDesktopEnter = () => {
    clearCloseTimer();
    setDesktopServicesOpen(true);
  };

  const handleDesktopLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setDesktopServicesOpen(false);
    }, 120);
  };

  const closeAllMenus = () => {
    clearCloseTimer();
    setDesktopServicesOpen(false);
    setIsOpen(false);
    setMobileServicesOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    const rafId = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });

    if (pathname !== "/") {
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", handleScroll);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-22% 0px -60% 0px" },
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!desktopServicesOpen && !isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        desktopServicesOpen &&
        desktopMenuRef.current &&
        !desktopMenuRef.current.contains(e.target as Node)
      ) {
        setDesktopServicesOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDesktopServicesOpen(false);
        setIsOpen(false);
        setMobileServicesOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [desktopServicesOpen, isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        scrolled
          ? "bg-white/85 dark:bg-[#061325]/85 backdrop-blur-xl border-b border-slate-200/70 dark:border-white/10 shadow-[0_8px_30px_rgba(11,37,69,0.06)] dark:shadow-[0_8px_30px_rgba(2,6,23,0.45)]"
          : "bg-white/65 dark:bg-[#061325]/65 backdrop-blur-lg border-b border-white/60 dark:border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-2 sm:gap-3 transition-all duration-300 ${
            scrolled ? "h-[64px]" : "h-[72px]"
          }`}
        >
          {/* Prominent Brand Lockup */}
          <Link
            href="/"
            onClick={closeAllMenus}
            className="flex items-center shrink-0 focus:outline-none group"
            aria-label={siteConfig.name}
          >
            <BrandLogo size="navbar" scrolled={scrolled} priority />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-6"
            aria-label="Primary Navigation"
          >
            {navLinks.map((item) => {
              const isActive = currentActive === item.id;
              const Icon = item.icon;

              if (item.name === "Services") {
                return (
                  <div
                    key={item.name}
                    ref={desktopMenuRef}
                    className="relative py-5"
                    onMouseEnter={handleDesktopEnter}
                    onMouseLeave={handleDesktopLeave}
                  >
                    <div className="flex items-center gap-0.5">
                      <Link
                        href={item.href}
                        onClick={closeAllMenus}
                        className={`relative flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                          isActive || desktopServicesOpen
                            ? "text-[#0E4D7B] dark:text-sky-300"
                            : "text-slate-600 dark:text-slate-300 hover:text-[#0B2545] dark:hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.name}
                        <span
                          className={`absolute -bottom-2 left-0 h-[2px] bg-[#0E4D7B] dark:bg-sky-400 transition-all duration-300 rounded-full ${
                            isActive || desktopServicesOpen ? "w-full" : "w-0"
                          }`}
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          clearCloseTimer();
                          setDesktopServicesOpen((prev) => !prev);
                        }}
                        aria-expanded={desktopServicesOpen}
                        aria-haspopup="menu"
                        aria-label="Toggle services menu"
                        className={`p-1 rounded-md transition-colors ${
                          isActive || desktopServicesOpen
                            ? "text-[#0E4D7B] dark:text-sky-300"
                            : "text-slate-500 dark:text-slate-400 hover:text-[#0B2545] dark:hover:text-white"
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            desktopServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {/* State-Controlled Frosted Mega Menu */}
                    <div
                      className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[860px] transition-all duration-200 ${
                        desktopServicesOpen
                          ? "opacity-100 translate-y-0 visible pointer-events-auto"
                          : "opacity-0 translate-y-2 invisible pointer-events-none"
                      }`}
                    >
                      <div className="bg-white/95 dark:bg-[#0B1B31]/95 backdrop-blur-2xl rounded-3xl shadow-[0_24px_60px_-15px_rgba(11,37,69,0.2)] dark:shadow-[0_24px_60px_-15px_rgba(2,6,23,0.7)] border border-[#0B2545]/10 dark:border-white/12 p-8 grid grid-cols-3 gap-8">
                        {Object.entries(groupedServices).map(
                          ([category, svcs]) => (
                            <div key={category}>
                              <h4 className="text-[11px] font-bold text-[#0E4D7B] dark:text-sky-300 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400" />
                                {category}
                              </h4>
                              <ul className="space-y-1.5">
                                {svcs.map((svc) => (
                                  <li key={svc.id}>
                                    <Link
                                      href={`/services/${svc.id}`}
                                      onClick={(e) => {
                                        closeAllMenus();
                                        e.currentTarget.blur();
                                      }}
                                      className="block px-2.5 py-1.5 -mx-2.5 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#0E4D7B]/[0.08] dark:hover:bg-sky-400/12 hover:text-[#0E4D7B] dark:hover:text-sky-300 transition-colors"
                                    >
                                      {svc.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeAllMenus}
                  className={`relative flex items-center gap-1.5 text-sm font-semibold py-5 transition-colors group ${
                    isActive
                      ? "text-[#0E4D7B] dark:text-sky-300"
                      : "text-slate-600 dark:text-slate-300 hover:text-[#0B2545] dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                  <span
                    className={`absolute bottom-3 left-0 h-[2px] bg-[#0E4D7B] dark:bg-sky-400 transition-all duration-300 rounded-full ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Direct Contact Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 w-9 h-9 sm:w-auto sm:h-10 sm:px-3.5 rounded-full bg-white/80 dark:bg-white/[0.08] border border-slate-200/80 dark:border-white/15 text-[#0B2545] dark:text-slate-100 hover:border-[#0E4D7B]/40 dark:hover:border-sky-400/40 hover:bg-white dark:hover:bg-white/[0.14] transition-all shadow-xs"
              aria-label={`Call ${siteConfig.phoneDisplay}`}
            >
              <Phone className="w-4 h-4 text-[#0E4D7B] dark:text-sky-300" />
              <span className="hidden md:inline text-sm font-bold whitespace-nowrap">
                {siteConfig.phoneDisplay}
              </span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-9 h-9 sm:w-auto sm:h-10 sm:px-4 rounded-full bg-[#0B2545] hover:bg-[#0E4D7B] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white transition-all shadow-[0_6px_20px_-6px_rgba(11,37,69,0.5)]"
              aria-label="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400 dark:text-white" />
              <span className="hidden sm:inline text-sm font-bold whitespace-nowrap">
                WhatsApp
              </span>
            </a>

            <button
              type="button"
              onClick={() => {
                setIsOpen((prev) => {
                  const next = !prev;
                  if (!next) setMobileServicesOpen(false);
                  return next;
                });
              }}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/80 dark:bg-white/[0.08] border border-slate-200/80 dark:border-white/15 text-[#0B2545] dark:text-white hover:bg-white dark:hover:bg-white/[0.14] transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`xl:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-[#061325]/96 backdrop-blur-2xl border-b border-slate-200/80 dark:border-white/10 shadow-[0_24px_50px_-15px_rgba(11,37,69,0.18)] dark:shadow-[0_24px_50px_-15px_rgba(2,6,23,0.75)] overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? `${scrolled ? "max-h-[calc(100dvh-64px)]" : "max-h-[calc(100dvh-72px)]"} overflow-y-auto overscroll-contain opacity-100`
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 py-5 space-y-2 pb-10">
          {navLinks.map((item) => {
            const isActive = currentActive === item.id;
            const Icon = item.icon;

            if (item.name === "Services") {
              return (
                <div
                  key={item.name}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    mobileServicesOpen
                      ? "bg-white dark:bg-[#0B1D34] border-[#0E4D7B]/30 dark:border-sky-400/35 shadow-[0_12px_28px_-12px_rgba(11,37,69,0.18)]"
                      : "bg-white/80 dark:bg-white/[0.05] border-[#0B2545]/10 dark:border-white/10"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    className="w-full flex items-center justify-between px-4 py-3 min-h-[48px] text-base font-semibold text-[#0B2545] dark:text-slate-100"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#0E4D7B] dark:text-sky-300" />
                      {item.name}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0E4D7B] dark:text-sky-300 transition-transform duration-200 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileServicesOpen && (
                    <div className="px-3 pb-4 space-y-4 border-t border-slate-200/70 dark:border-white/10 pt-3 bg-slate-50/50 dark:bg-black/20">
                      {Object.entries(groupedServices).map(
                        ([category, svcs]) => (
                          <div key={category}>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0E4D7B] dark:text-sky-300 px-2 mb-1.5 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400" />
                              {category}
                            </p>
                            <div className="space-y-1">
                              {svcs.map((svc) => (
                                <Link
                                  key={svc.id}
                                  href={`/services/${svc.id}`}
                                  onClick={closeAllMenus}
                                  className="flex items-center min-h-[42px] px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#0E4D7B]/[0.08] dark:hover:bg-sky-400/12 hover:text-[#0E4D7B] dark:hover:text-sky-300 transition-colors"
                                >
                                  {svc.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ),
                      )}
                      <Link
                        href="/#services"
                        onClick={closeAllMenus}
                        className="inline-block px-2 text-xs font-bold text-[#0E4D7B] dark:text-sky-300 underline underline-offset-4 pt-1"
                      >
                        View all services on homepage
                      </Link>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeAllMenus}
                className={`flex items-center gap-3 min-h-[48px] text-base font-semibold px-4 py-3 rounded-xl transition-colors ${
                  isActive
                    ? "text-[#0E4D7B] dark:text-sky-300 bg-[#0E4D7B]/10 dark:bg-sky-400/12"
                    : "text-slate-700 dark:text-slate-200 hover:text-[#0E4D7B] dark:hover:text-sky-300 hover:bg-slate-100/70 dark:hover:bg-white/[0.06]"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}

          {/* Mobile Drawer Direct Contact Card */}
          <div className="mt-4 rounded-2xl bg-[#0B2545] dark:bg-[#0D213A] p-5 text-white border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="select-all">GSTIN: {siteConfig.gstin}</span>
            </div>
            <p className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span>{siteConfig.fullAddress}</span>
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center justify-center gap-2 h-11 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold"
              >
                <Phone className="w-4 h-4 text-slate-200" />
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
            <a
              href={siteConfig.emailHref}
              className="flex items-center justify-center gap-2 py-2.5 text-xs text-slate-300 hover:text-white break-all"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
