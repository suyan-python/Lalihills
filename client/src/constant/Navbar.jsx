import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronRight, Leaf, Sprout } from "lucide-react";

// import logo from "/gold.png"
import logo from "../assets/logo/logo5.svg";

import trending from "../assets/images/trending.jpg";
import shop from "../assets/images/shop.jpg";
import explore from "../assets/images/explore.jpg";
import stories from "../assets/images/stories.jpg";
import socials from "../assets/images/socials.jpg";
import about from "../assets/images/about.jpg";
import support from "../assets/images/support.jpg";
import FloatingCartButton from "../layouts/FloatingCartButton";

const menuItems = [
  {
    title: "Trending",
    path: "/trending",
    description: "What's happening around Laali Hills.",
    preview: "Discover what is new, loved and happening.",
    image: trending,
    subItems: [
      {
        title: "Top",
        path: "/trending/top",
      },
      {
        title: "Newest",
        path: "/trending/newest",
      },
      {
        title: "Hot",
        path: "/trending/hot",
      },
    ],
  },

  {
    title: "Shop",
    path: "/shop",
    description: "Explore coffee, tea and collections.",
    preview: "Exceptional products, sourced from the hills of Nepal.",
    image: shop,
    subItems: [
      {
        title: "Coffee",
        items: [
          {
            title: "Beans (Coffee)",
            path: "/shop/coffee",
          },
        ],
      },

      {
        title: "Tea",
        items: [
          {
            title: "Leaves (Tea)",
            path: "/shop/tea",
          },
        ],
      },

      {
        title: "Collection",
        items: [
          {
            title: "Gifts",
            path: "/shop/collection/gifts",
          },
          {
            title: "Accessories",
            path: "/shop/collection/accessories",
          },
          {
            title: "Bulk (Wholesale)",
            path: "/shop/collection/accessories",
          },
        ],
      },
    ],
  },

  {
    title: "Explore",
    path: "/explore",
    description: "Go beyond the cup.",
    preview: "Discover the places, people and processes behind Laali Hills.",
    image: explore,
    subItems: [
      {
        title: "Origins",
        path: "/explore#origins",
      },
      {
        title: "Farmers",
        path: "/explore/farmers",
      },
      {
        title: "Our Processes",
        path: "/explore/processes",
      },
      {
        title: "Why Laali Hills",
        path: "/explore/why-laali-hills",
      },
      {
        title: "Nepal Coffee",
        path: "/explore/nepal-coffee",
      },
    ],
  },

  {
    title: "Stories",
    path: "/stories",
    description: "Stories from the hills.",
    preview: "People, places and moments behind every cup.",
    image: stories,
    subItems: [
      {
        title: "Farm Stories",
        path: "/stories/farm",
      },
      {
        title: "Coffee Blog",
        path: "/stories/coffee",
      },
      {
        title: "Tea Blog",
        path: "/stories/tea",
      },
      {
        title: "Culture",
        path: "/stories/culture",
      },
    ],
  },

  {
    title: "Socials",
    path: "/socials",
    description: "Connect with Laali Hills.",
    preview: "Follow us on social media for the latest updates.",
    image: socials,
    subItems: [],
  },
  {
    title: "About",
    path: "/about",
    description: "The story of Laali Hills.",
    preview: "Where the hills become an experience.",
    image: about,
    subItems: [],
  },

  {
    title: "Support",
    path: "/support",
    description: "We're here to help.",
    preview: "Questions, orders, shipping and everything in between.",
    image: support,
    subItems: [],
  },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Trending");
  const [navbarHidden, setNavbarHidden] = useState(false);
  const { pathname } = useLocation();

  const activeMenu =
    menuItems.find((item) => item.title === activeItem) || menuItems[0];

  useEffect(() => {
    if (pathname !== "/") {
      setNavbarHidden(false);
      return undefined;
    }

    let previousScrollY = window.scrollY;
    let frameId;

    const updateNavbarVisibility = () => {
      const hero = document.querySelector("[data-navbar-hero]");
      const currentScrollY = window.scrollY;

      if (!hero) {
        setNavbarHidden(false);
        return;
      }

      const heroHeight = hero.offsetHeight;
      const heroTop = hero.getBoundingClientRect().top;
      const halfwayPoint = heroTop + heroHeight * 0.5;

      if (halfwayPoint > 0) {
        setNavbarHidden(false);
      } else if (currentScrollY > previousScrollY) {
        setNavbarHidden(true);
      } else if (currentScrollY < previousScrollY) {
        setNavbarHidden(false);
      }

      previousScrollY = currentScrollY;
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateNavbarVisibility);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    updateNavbarVisibility();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  // Prevent background scrolling while menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isNavbarHidden = navbarHidden && !menuOpen;

  return (
    <>
      <motion.header
        animate={{
          y: isNavbarHidden ? "-150%" : 0,
          opacity: isNavbarHidden ? 0 : 1,
        }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={isNavbarHidden}
        style={{ pointerEvents: isNavbarHidden ? "none" : "auto" }}
        className="fixed inset-x-0 top-0 z-[100]"
      >
        <div className="relative flex h-[4rem] w-full items-center justify-between border-b border-[#D7C8E4] bg-[#F8F4FB]/95 px-5 text-[#40344D] shadow-[0_4px_18px_rgba(64,52,77,0.05)] sm:h-[4.75rem] sm:px-8 lg:px-12">
          {/* LEFT COLLECTION NAVIGATION */}
          <nav className="hidden items-center gap-8 md:flex">
            {[
              { label: "Beans", href: "/#beans" },
              { label: "Leaves", href: "/#leaves" },
              { label: "Gifts", href: "/#gifts" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="header group relative py-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-darkPurple transition-colors duration-200 hover:text-[#795A9C]"
              >
                {item.label}

                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#795A9C] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* CENTERED LOGO */}
          <Link
            to="/"
            className="absolute md:left-1/2 md:top-1/2 z-[110] md:-translate-x-1/2 md:-translate-y-1/2"
            aria-label="Laali Hills home"
            tabIndex={isNavbarHidden ? -1 : 0}
          >
            <img
              src={logo}
              alt="Laali Hills"
              className="block h-5 w-auto object-contain transition-opacity duration-200 hover:opacity-75 md:h-8"
            />
          </Link>

          {/* RIGHT CART */}
          <div className="ml-auto">
            <FloatingCartButton />
          </div>
        </div>

        {/* MENU BUTTON */}
        {/* <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            tabIndex={isNavbarHidden ? -1 : 0}
            className="group relative z-[110] flex h-11 items-center gap-3 rounded-full border border-[#D7C8E4]/80 bg-[#EEE6F4]/70 px-4 transition-colors duration-200 hover:border-[#B99AD8] hover:bg-[#EEE6F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795A9C] focus-visible:ring-offset-2"
          >
            <span className="relative flex h-5 w-5 flex-col items-end justify-center gap-[5px]">
              <motion.span
                animate={
                  menuOpen
                    ? { rotate: 45, y: 3, width: "100%" }
                    : { rotate: 0, y: 0, width: "100%" }
                }
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="h-px rounded-full bg-[#795A9C]"
              />

              <motion.span
                animate={
                  menuOpen
                    ? { rotate: -45, y: -3, width: "100%" }
                    : { rotate: 0, y: 0, width: "65%" }
                }
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="h-px rounded-full bg-[#795A9C]"
              />
            </span>
            </button> */}
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[90] bg-darkPurple/45 backdrop-blur-[3px]"
            />
            {/* =================================================
                DESKTOP MENU
            ================================================== */}
            <motion.div
              initial={{
                opacity: 0,
                y: "-100%",
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: "-100%",
              }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-x-3 bottom-3 top-8 z-[95] hidden overflow-hidden rounded-[2rem] border border-soil/10 bg-lightCream shadow-[0_24px_80px_rgba(25,20,38,0.22)] lg:block"
            >
              <div className="flex h-full w-full">
                {/* ==========================================
                    LEFT NAVIGATION
                =========================================== */}

                <div className="relative flex w-[20%] flex-col border-r border-soil/10 bg-[#F7F1E8] px-7 pb-10 pt-32 xl:px-12">
                  <div className="mb-7 px-3">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-red">
                      A little hello
                    </p>
                    <p className="header mt-2 text-lg text-soil">
                      Where shall we wander?
                    </p>
                  </div>

                  {/* Main menu */}
                  <nav className="flex flex-1 flex-col justify-start ">
                    {menuItems.map((item, index) => {
                      const isActive = activeItem === item.title;

                      return (
                        <motion.div
                          key={item.title}
                          onMouseEnter={() => setActiveItem(item.title)}
                          onFocus={() => setActiveItem(item.title)}
                          onClick={() => setActiveItem(item.title)}
                          initial={{
                            opacity: 0,
                            x: -20,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            delay: 0.08 + index * 0.045,
                            duration: 0.5,
                          }}
                          className={`group flex w-full items-center justify-between border-b border-soil/10 px-4 py-4 text-left transition-colors duration-300 ${
                            isActive
                              ? "rounded-2xl border-transparent bg-white/70 shadow-sm"
                              : "hover:rounded-2xl hover:bg-white/45"
                          }`}
                        >
                          <Link
                            to={item.path}
                            onClick={() => setMenuOpen(false)}
                            className="flex flex-1 items-center gap-4"
                          >
                            {/* Active indicator */}

                            <motion.span
                              animate={{
                                width: isActive ? 24 : 0,
                                opacity: isActive ? 1 : 0,
                              }}
                              transition={{
                                duration: 0.3,
                              }}
                              className="h-px bg-red"
                            />

                            <span
                              className={` header md:text-base tracking-[-0.025em] transition-colors duration-300 xl:text-2xl ${
                                isActive
                                  ? "text-red"
                                  : "text-soil/55 group-hover:text-soil"
                              }`}
                            >
                              {item.title}
                            </span>
                          </Link>

                          <ChevronRight
                            size={18}
                            strokeWidth={1}
                            className={`transition-all duration-300 ${
                              isActive
                                ? "translate-x-0 text-red opacity-100"
                                : "-translate-x-2 text-soil/35 opacity-0"
                            }`}
                          />
                        </motion.div>
                      );
                    })}
                  </nav>
                </div>

                {/* ===========================================
    RIGHT PREVIEW
=========================================== */}

                <div className="relative flex w-[80%] overflow-hidden bg-[#40344D]">
                  <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    {/* Large leaf */}
                    <Leaf
                      size={230}
                      strokeWidth={0.7}
                      className="absolute -left-16 -top-16 rotate-[25deg] text-lightWhite/[0.095]"
                    />

                    {/* Small leaf */}
                    <Leaf
                      size={110}
                      strokeWidth={0.8}
                      className="absolute left-[24%] top-[18%] -rotate-[35deg] text-ivory/[0.055]"
                    />

                    {/* Sprout */}
                    <Sprout
                      size={180}
                      strokeWidth={0.7}
                      className="absolute bottom-[-35px] left-[12%] rotate-[18deg] text-lightWhite/[0.045]"
                    />

                    {/* Small botanical detail */}
                    <Leaf
                      size={75}
                      strokeWidth={0.8}
                      className="absolute bottom-[20%] left-[8%] rotate-[70deg] text-ivory/[0.095]"
                    />
                  </div>
                  {/* ===========================================
        LEFT — EDITORIAL PREVIEW
    =========================================== */}

                  <div className="relative flex w-[40%] flex-col px-12 pb-4 pt-32 xl:px-16">
                    <div className="relative flex h-full flex-col">
                      {/* Preview heading */}

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeMenu.title}
                          initial={{
                            opacity: 0,
                            y: 15,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            y: -10,
                          }}
                          transition={{
                            duration: 0.35,
                          }}
                          className="mb-12"
                        >
                          <p className="mb-5 text-[9px] uppercase tracking-[0.35em] text-lightWhite/90">
                            {String(menuItems.indexOf(activeMenu) + 1).padStart(
                              2,
                              "0",
                            )}
                          </p>

                          <h2 className="max-w-xl header text-5xl leading-[0.9] tracking-[-0.035em] text-lightWhite xl:text-6xl">
                            {activeMenu.title}
                          </h2>

                          <p className=" mt-4 max-w-md text-sm italic leading-relaxed text-ivory/70 ">
                            {activeMenu.preview}
                          </p>
                        </motion.div>
                      </AnimatePresence>

                      {/* ======================================
                SUB NAVIGATION
            ======================================= */}

                      <div className="relative flex-1">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeMenu.title}
                            initial={{
                              opacity: 0,
                              y: 15,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            exit={{
                              opacity: 0,
                              y: -10,
                            }}
                            transition={{
                              duration: 0.35,
                              delay: 0.05,
                            }}
                          >
                            {activeMenu.subItems?.length > 0 && (
                              <div className="grid max-w-2xl grid-cols-2 gap-x-8 gap-y-8">
                                {activeMenu.subItems.map((subItem) => {
                                  if (
                                    typeof subItem === "string" ||
                                    subItem.path
                                  ) {
                                    return (
                                      <Link
                                        to={
                                          typeof subItem === "string"
                                            ? subItem
                                            : subItem.path
                                        }
                                        onClick={() => setMenuOpen(false)}
                                        key={
                                          typeof subItem === "string"
                                            ? subItem
                                            : subItem.path
                                        }
                                        className="group flex items-center justify-between border-b border-lightWhite/20 pb-2"
                                      >
                                        <span className="header text-sm text-lightWhite/85 transition-colors duration-300 group-hover:text-lightWhite">
                                          {typeof subItem === "string"
                                            ? subItem
                                            : subItem.title}
                                        </span>

                                        <ArrowUpRight
                                          size={14}
                                          strokeWidth={1}
                                          className="text-lightWhite/55 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lightWhite"
                                        />
                                      </Link>
                                    );
                                  }

                                  return (
                                    <div
                                      key={subItem.title}
                                      className="space-y-3"
                                    >
                                      <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-lightWhite/55">
                                        {subItem.title}
                                      </p>

                                      {subItem.items?.map((child) => (
                                        <Link
                                          to={child.path}
                                          onClick={() => setMenuOpen(false)}
                                          key={child.path}
                                          className="group flex items-center gap-3 text-sm text-lightWhite/85"
                                        >
                                          <span className="h-px w-2 bg-lightWhite transition-all duration-300 group-hover:w-5" />

                                          <span className="transition-colors duration-300 group-hover:text-lightWhite">
                                            {child.title}
                                          </span>
                                        </Link>
                                      ))}
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* No subnav */}

                            {(!activeMenu.subItems ||
                              activeMenu.subItems.length === 0) && (
                              <Link
                                to={activeMenu.path}
                                onClick={() => setMenuOpen(false)}
                                className="group inline-flex items-center gap-4 border-b border-lightWhite/50 pb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-lightWhite"
                              >
                                Discover {activeMenu.title}
                                <ArrowUpRight
                                  size={14}
                                  strokeWidth={1}
                                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                              </Link>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  <div className="relative w-full overflow-hidden ">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeMenu.title}
                        initial={{
                          opacity: 0,
                          scale: 1.08,
                        }}
                        animate={{
                          opacity: 1,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          scale: 1.03,
                        }}
                        transition={{
                          duration: 0.7,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0 px-5 py-5"
                      >
                        <img
                          src={activeMenu.image}
                          alt={`${activeMenu.title} preview`}
                          className="h-full w-full rounded-[1.5rem] object-cover"
                        />

                        {/* Bottom information */}

                        <div className="absolute inset-x-0 bottom-0 py-16 px-10">
                          <motion.div
                            initial={{
                              opacity: 0,
                              y: 15,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            transition={{
                              duration: 0.5,
                              delay: 0.2,
                            }}
                          >
                            <span className="text-[7px] uppercase tracking-[0.35em] text-lightWhite/80">
                              Discover
                            </span>

                            <p className="mt-2 font-title text-2xl leading-none text-lightWhite">
                              {activeMenu.title}
                            </p>
                          </motion.div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: "-100%",
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: "-100%",
              }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-0 z-[90] overflow-y-auto bg-lightCream lg:hidden"
            >
              <div className="min-h-full px-6 pb-10 pt-32 sm:px-10">
                <div className="mb-8">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-red">
                    A little hello from the hills
                  </p>
                  <p className="header mt-2 text-2xl text-soil">
                    Where shall we wander?
                  </p>
                </div>

                {/* Mobile menu */}
                <nav>
                  {menuItems.map((item, index) => {
                    const isActive = activeItem === item.title;
                    return (
                      <motion.div
                        key={item.title}
                        initial={{
                          opacity: 0,
                          y: 15,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.08 + index * 0.05,
                          duration: 0.45,
                        }}
                        className={`border-b border-soil/10 ${
                          isActive ? "rounded-2xl bg-white/70 px-4" : "px-4"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between py-5 text-left">
                          <div>
                            <Link
                              to={item.path}
                              onClick={() => setMenuOpen(false)}
                              className={`header text-lg ${
                                isActive ? "text-red" : "text-darkPurple/80"
                              }`}
                            >
                              {item.title}
                            </Link>
                            <p className="mt-1 text-[10px] leading-relaxed text-soil/60">
                              {item.description}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setActiveItem(isActive ? "" : item.title)
                            }
                            aria-expanded={isActive}
                            aria-label={`${isActive ? "Collapse" : "Expand"} ${
                              item.title
                            } submenu`}
                            className="ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-deepPurple transition-colors hover:bg-purple/60"
                          >
                            <motion.span
                              animate={{
                                rotate: isActive ? 90 : 0,
                              }}
                              transition={{
                                duration: 0.3,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="block"
                            >
                              <ChevronRight
                                size={18}
                                strokeWidth={1}
                                className={
                                  isActive ? "text-red" : "text-soil/55"
                                }
                              />
                            </motion.span>
                          </button>
                        </div>

                        {/* Mobile subnav */}

                        <AnimatePresence initial={false}>
                          {isActive && item.subItems?.length > 0 && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                height: {
                                  duration: 0.35,
                                  ease: [0.22, 1, 0.36, 1],
                                },
                                opacity: {
                                  duration: 0.25,
                                },
                              }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 gap-3 pb-5 pl-2 pr-1 xs:gap-3.5 sm:gap-4 sm:pb-6 sm:pl-3">
                                {item.subItems.map((subItem) => {
                                  if (
                                    typeof subItem === "string" ||
                                    subItem.path
                                  ) {
                                    return (
                                      <Link
                                        to={
                                          typeof subItem === "string"
                                            ? subItem
                                            : subItem.path
                                        }
                                        onClick={() => setMenuOpen(false)}
                                        key={
                                          typeof subItem === "string"
                                            ? subItem
                                            : subItem.path
                                        }
                                        className="block w-full py-1 text-[11px] leading-5 text-soil/65 transition-colors duration-300 hover:text-red sm:text-xs sm:leading-6"
                                      >
                                        {typeof subItem === "string"
                                          ? subItem
                                          : subItem.title}
                                      </Link>
                                    );
                                  }

                                  return (
                                    <div
                                      key={subItem.title}
                                      className="space-y-2.5 sm:space-y-3"
                                    >
                                      <p className="text-[7px] font-semibold uppercase tracking-[0.25em] text-deepPurple/70 sm:text-[8px]">
                                        {subItem.title}
                                      </p>

                                      <div className="grid grid-cols-1 gap-1.5 sm:gap-2">
                                        {subItem.items?.map((child) => (
                                          <Link
                                            to={child.path}
                                            onClick={() => setMenuOpen(false)}
                                            key={child.path}
                                            className="block w-full py-1 text-[11px] leading-5 text-soil/65 transition-colors duration-300 hover:text-red sm:text-xs sm:leading-6"
                                          >
                                            {child.title}
                                          </Link>
                                        ))}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Mobile footer */}

                <div className="mt-10">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-deepPurple/60">
                    Nepal • Origin • Craft
                  </p>

                  <p className="mt-2 text-xs italic text-soil/70">
                    The hills are our beginning.
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
