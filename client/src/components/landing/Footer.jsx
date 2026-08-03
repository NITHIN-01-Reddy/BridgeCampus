import { Mail, ArrowUpRight } from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const productLinks = [
  "Features",
  "Courses",
  "AI Mentor",
  "Job Portal",
  "Community",
];

const companyLinks = [
  "About",
  "Careers",
  "Contact",
  "Privacy Policy",
  "Terms of Service",
];

const resources = [
  "Documentation",
  "Help Center",
  "Blog",
  "FAQs",
  "Support",
];

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-slate-200 bg-gradient-to-b from-white to-slate-50">

      <div className="mx-auto max-w-7xl px-6 py-20">

        {/* Main Footer */}
        <div className="grid gap-14 lg:grid-cols-5">

          {/* Brand */}
          <div className="lg:col-span-2">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-2xl font-bold text-white shadow-lg">
                B
              </div>

              <div>

                <h2 className="text-2xl font-bold text-slate-900">
                  BridgeCampus
                </h2>

                <p className="text-sm text-slate-500">
                  AI Powered Campus Collaboration Platform
                </p>

              </div>

            </div>

            <p className="mt-6 max-w-md leading-8 text-slate-600">
              BridgeCampus empowers students by connecting them with mentors,
              alumni, teachers, and recruiters in one AI-powered ecosystem.
              Learn, collaborate, build projects, attend webinars, and get
              hired faster.
            </p>

            {/* Newsletter */}

            <div className="mt-8">

              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                Stay Updated
              </h3>

              <div className="flex flex-col gap-3 sm:flex-row">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                />

                <button className="rounded-xl bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700">
                  Subscribe
                </button>

              </div>

            </div>

          </div>

          {/* Product */}

          <FooterColumn
            title="Product"
            links={productLinks}
          />

          {/* Company */}

          <FooterColumn
            title="Company"
            links={companyLinks}
          />

          {/* Resources */}

          <FooterColumn
            title="Resources"
            links={resources}
          />

        </div>

        {/* Bottom */}

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-slate-200 pt-8 md:flex-row">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} BridgeCampus. All rights reserved.
          </p>

          <div className="flex items-center gap-4">

            <SocialIcon
              href="#"
              label="GitHub"
            >
              <FaGithub />
            </SocialIcon>

            <SocialIcon
              href="#"
              label="LinkedIn"
            >
              <FaLinkedinIn />
            </SocialIcon>

            <SocialIcon
              href="#"
              label="X"
            >
              <FaXTwitter />
            </SocialIcon>

            <SocialIcon
              href="#"
              label="Instagram"
            >
              <FaInstagram />
            </SocialIcon>

            <SocialIcon
              href="mailto:contact@bridgecampus.com"
              label="Email"
            >
              <Mail size={18} />
            </SocialIcon>

          </div>

        </div>

      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>

      <h3 className="mb-5 text-lg font-semibold text-slate-900">
        {title}
      </h3>

      <div className="space-y-4">

        {links.map((link) => (
          <a
            key={link}
            href="#"
            className="group flex items-center gap-2 text-slate-600 transition hover:text-sky-600"
          >
            {link}

            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />

          </a>
        ))}

      </div>

    </div>
  );
}

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-sky-600 hover:text-white hover:shadow-lg"
    >
      {children}
    </a>
  );
}