"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "@/lib/gsap";
import { FaBars, FaTimes } from "react-icons/fa";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  const [isOpen, setIsOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);

  const pathname = usePathname();
  const isHome = pathname === "/";

  // White navbar only on homepage hero. Everywhere else: glassmorphism.
  const isWhite = isHome && !scrolledPastHero;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-gsap="navbar-logo"]', {
        x: -50,
        opacity: 0,
        duration: 1,
      });
      gsap.from('[data-gsap="navbar-item"]', {
        y: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.2,
      });
      gsap.from('[data-gsap="navbar-cta"]', {
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.4,
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    const tween = isOpen
      ? gsap.to(sidebar, { x: 0, duration: 0.5, ease: "power3.out" })
      : gsap.to(sidebar, { x: "100%", duration: 0.5, ease: "power3.in" });

    return () => {
      tween.kill();
    };
  }, [isOpen]);

  // Single scroll listener: handles hero detection + hide-on-scroll-down / show-on-scroll-up
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hero background detection
      const hero = document.getElementById("hero");
      if (hero) {
        const heroBottom = hero.getBoundingClientRect().bottom;
        setScrolledPastHero(heroBottom <= 0);
      } else {
        setScrolledPastHero(true);
      }

      // Direction detection — ignore tiny jitters and don't hide near the top
      const delta = currentScrollY - lastScrollY.current;
      const threshold = 8;

      if (currentScrollY < 80) {
        setHeaderHidden(false);
      } else if (delta > threshold) {
        // scrolling down
        setHeaderHidden(true);
        setIsOpen(false); // close mobile drawer if it was open while hiding
      } else if (delta < -threshold) {
        // scrolling up
        setHeaderHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    handleScroll(); // run once on mount/page change
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 z-50 w-full px-4 py-2 transition-transform duration-300 ease-in-out md:px-6 md:py-4 ${
          headerHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-1 transition-all duration-300 ${
            isWhite
              ? "bg-white shadow-md border border-gray-200"
              : "backdrop-blur-md border border-white/20 bg-white/50"
          }`}
        >
          {/* Logo — always red logo */}
          <div data-gsap="navbar-logo">
            <Link href="/">
              <Image
                src="/logo1.png"
                alt="FAC Logo"
                width={56}
                height={56}
                priority
                className="h-12 w-12 shrink-0 object-contain md:h-14 md:w-14"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name} data-gsap="navbar-item">
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-300 ${
                    isWhite
                      ? "ty"
                      : "tn"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div data-gsap="navbar-cta">
            <Link
              href="/shop"
              className="hidden rounded-full border px-6 py-3 text-sm font-semibold md:block btn1"
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(true)}
            className={`text-xl transition-colors duration-300 md:hidden md:text-2xl ${
              isWhite ? "tt3" : "tt2"
            }`}
          >
            <FaBars />
          </button>
        </nav>
      </header>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className="fixed top-0 right-0 z-[60] h-dvh w-[280px] overflow-y-auto border-l bg-black/80 backdrop-blur-lg"
        style={{ transform: "translateX(100%)" }}
      >
        <div className="flex items-center justify-between p-6">
          <h2 className="text-lg font-semibold text-white">Menu</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-xl text-white"
          >
            <FaTimes />
          </button>
        </div>

        <div className="flex flex-col gap-6 p-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-white/80 hover:text-white transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-4 rounded-full border border-white text-white px-6 py-3 text-center font-semibold hover:bg-white hover:text-black transition-colors duration-200"
          >
            Get Info
          </Link>
        </div>
      </div>
    </>
  );
}