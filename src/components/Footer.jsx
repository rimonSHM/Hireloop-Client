import Link from "next/link";
import {
  FaFacebookF,
  FaPinterestP,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="h-full w-full bg-[radial-gradient(circle_at_center,#4338ca20_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo Section */}
          <div>
            <Link href="/" className="text-3xl font-bold">
              <span className="text-blue-500">hire</span>
              <span className="text-orange-500">loop</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-400">
              The AI-native career platform. Built for people
              who take their work seriously.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-zinc-400 transition hover:bg-violet-600 hover:text-white"
              >
                <FaFacebookF size={14} />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-600 text-white"
              >
                <FaPinterestP size={14} />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-zinc-400 transition hover:bg-violet-600 hover:text-white"
              >
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-violet-400">
              Product
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  href="/jobs"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Job Discovery
                </Link>
              </li>

              <li>
                <Link
                  href="/workers"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Worker AI
                </Link>
              </li>

              <li>
                <Link
                  href="/companies"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Companies
                </Link>
              </li>

              <li>
                <Link
                  href="/salary"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Salary Data
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-violet-400">
              Navigation
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  href="/help"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Help Center
                </Link>
              </li>

              <li>
                <Link
                  href="/career-library"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Career Library
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-violet-400">
              Resources
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  href="/brand"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Brand Guideline
                </Link>
              </li>

              <li>
                <Link
                  href="/newsroom"
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Newsroom
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 md:flex-row">
          <p>Copyright 2024 — HireLoop</p>

          <div className="flex gap-6">
            <Link href="/terms">Terms & Policy</Link>
            <Link href="/privacy">Privacy Guideline</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}