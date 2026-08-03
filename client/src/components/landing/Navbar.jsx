import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaGraduationCap,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 20) {

        setScrolled(true);

      } else {

        setScrolled(false);

      }

    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  const navItems = [

    { title: "Home", href: "#" },

    { title: "Features", href: "#features" },

    { title: "Courses", href: "#courses" },

    { title: "Placements", href: "#placements" },

    { title: "Community", href: "#community" },

    { title: "About", href: "#about" },

  ];

  return (

    <motion.nav

      initial={{ y: -80 }}

      animate={{ y: 0 }}

      transition={{ duration: 0.6 }}

      className={`

      fixed

      top-0

      left-0

      w-full

      z-50

      transition-all

      duration-300

      ${

        scrolled

          ? "bg-white/80 backdrop-blur-lg shadow-lg"

          : "bg-transparent"

      }

      `}

    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex justify-between items-center">

          {/* Logo */}

          <Link
            to="/"
            className="flex items-center gap-3"
          >

            <motion.div

              whileHover={{
                rotate: 10,
                scale: 1.1,
              }}

              className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg"

            >

              <FaGraduationCap size={24} />

            </motion.div>

            <div>

              <h2 className="font-bold text-2xl text-blue-700">

                BridgeCampus

              </h2>

              <p className="text-xs text-gray-500">

                AI Campus Platform

              </p>

            </div>

          </Link>

          {/* Desktop Menu */}

          <div className="hidden lg:flex items-center gap-8">

            {

              navItems.map((item) => (

                <a

                  key={item.title}

                  href={item.href}

                  className="relative font-medium text-gray-700 hover:text-blue-600 transition"

                >

                  {item.title}

                </a>

              ))

            }

          </div>

          {/* Buttons */}

          <div className="hidden lg:flex items-center gap-4">

            <Link

              to="/login"

              className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-xl shadow-lg"

            >

              Login

            </Link>

           

          </div>

          {/* Mobile Button */}

          <button

            onClick={() =>
              setMenuOpen(!menuOpen)
            }

            className="lg:hidden text-2xl"

          >

            {

              menuOpen

                ? <FaTimes />

                : <FaBars />

            }

          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {

          menuOpen && (

            <motion.div

              initial={{
                opacity: 0,
                y: -20,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              exit={{
                opacity: 0,
                y: -20,
              }}

              className="lg:hidden bg-white shadow-xl"

            >

              <div className="flex flex-col p-6 gap-5">

                {

                  navItems.map((item) => (

                    <a

                      key={item.title}

                      href={item.href}

                      className="text-lg"

                      onClick={() =>
                        setMenuOpen(false)
                      }

                    >

                      {item.title}

                    </a>

                  ))

                }

                <Link
                  to="/login"
                  className="bg-blue-600 text-white rounded-lg p-3 text-center"
                >

                  Login

                </Link>

                

              </div>

            </motion.div>

          )

        }

      </AnimatePresence>

    </motion.nav>

  );

}

export default Navbar;