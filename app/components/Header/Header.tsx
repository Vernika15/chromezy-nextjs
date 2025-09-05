"use client";
import Image from "next/image";
import styles from "./Header.module.css";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [activeTab, setActiveTab] = useState<string>("/");

  // set initial active based on current URL and keep it in sync with hash changes
  useEffect(() => {
    const setFromLocation = () =>
      setActiveTab(window.location.hash || window.location.pathname || "/");

    setFromLocation();
    window.addEventListener("hashchange", setFromLocation);
    window.addEventListener("popstate", setFromLocation);
    return () => {
      window.removeEventListener("hashchange", setFromLocation);
      window.removeEventListener("popstate", setFromLocation);
    };
  }, []);

  const tabs = [
    { href: "/", label: "Home" },
    { href: "#ExploreAI", label: "Explore AI" },
    { href: "#Services", label: "Services" },
    { href: "#Ecommerce", label: "E-commerce" },
    { href: "#Products", label: "Products" },
    { href: "#Blogs", label: "Blogs" },
  ];

  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        {/* === View 1: Logo + Search (flex-2) === */}
        <div className={styles.left}>
          <Link href="/" className={styles.brand} aria-label="Chromezy Home">
            <span className={styles.logoWrap}>
              <Image
                src="/images/logo.svg"
                alt="Chromezy"
                className={styles.logoImg}
                width={128}
                height={26.48}
                priority
              />
            </span>
          </Link>

          <label className={styles.search} aria-label="Search site">
            {/* Inline SVG icon BEFORE the input */}
            <span className={styles.searchIcon} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 21l-4.3-4.3m1.3-5.4a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  color="#ffffff"
                />
              </svg>
            </span>
            <input className={styles.searchInput} placeholder="Search" />
          </label>
        </div>

        {/* === View 2: Tabs (flex-6) === */}
        <div className={styles.center}>
          <div className={styles.tabs}>
            <nav className={styles.nav} aria-label="Primary">
              {tabs.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  onClick={() => setActiveTab(t.href)}
                  className={activeTab === t.href ? styles.active : undefined}
                  aria-current={activeTab === t.href ? "page" : undefined}
                >
                  {t.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* === View 3: About + CTA (flex-2) === */}
        <div className={styles.right}>
          <Link href="#About" className={styles.aboutLink}>
            About Us
          </Link>
          <Link href="#Contact" className={styles.cta}>
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
