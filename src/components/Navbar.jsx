// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { Menu, X } from "lucide-react";

// const navLinks = [
//   {
//     label: "Browse Jobs",
//     href: "/jobs",
//   },
//   {
//     label: "Company",
//     href: "/companies",
//   },
//   {
//     label: "Pricing",
//     href: "/pricing",
//   },
// ];

// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#111111]/80 backdrop-blur-xl">
//       <header className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-6">
//         {/* Logo */}
//         <Link href="/" className="flex items-center">
//           <span className="text-3xl font-bold">
//             <span className="text-blue-500">hire</span>
//             <span className="text-orange-500">loop</span>
//           </span>
//         </Link>

//         {/* Desktop Navigation */}
//         <ul className="hidden items-center gap-10 lg:flex">
//           {navLinks.map((link) => (
//             <li key={link.href}>
//               <Link
//                 href={link.href}
//                 className="text-sm text-zinc-300 transition-colors hover:text-white"
//               >
//                 {link.label}
//               </Link>
//             </li>
//           ))}
//         </ul>

//         {/* Desktop Actions */}
//         <div className="hidden items-center gap-6 lg:flex">
//           <Link
//             href="/login"
//             className="text-sm font-medium text-violet-400 hover:text-violet-300"
//           >
//             Sign In
//           </Link>

//           <Link
//             href="/register"
//             className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-violet-500"
//           >
//             Get Started
//           </Link>
//         </div>

//         {/* Mobile Toggle */}
//         <button
//           onClick={() => setIsMenuOpen((prev) => !prev)}
//           className="lg:hidden"
//           aria-label="Toggle Menu"
//         >
//           {isMenuOpen ? (
//             <X className="h-6 w-6 text-white" />
//           ) : (
//             <Menu className="h-6 w-6 text-white" />
//           )}
//         </button>
//       </header>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="border-t border-white/10 lg:hidden">
//           <ul className="flex flex-col p-6">
//             {navLinks.map((link) => (
//               <li key={link.href}>
//                 <Link
//                   href={link.href}
//                   className="block py-3 text-zinc-300"
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   {link.label}
//                 </Link>
//               </li>
//             ))}

//             <li className="mt-4">
//               <Link
//                 href="/login"
//                 className="block py-3 text-violet-400"
//               >
//                 Sign In
//               </Link>
//             </li>

//             <li>
//               <Link
//                 href="/register"
//                 className="mt-2 block rounded-xl bg-violet-600 px-4 py-3 text-center text-white"
//               >
//                 Get Started
//               </Link>
//             </li>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// }





"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { Button } from "@heroui/react"


const navLinks = [
  {
    label: "Browse Jobs",
    href: "/jobs",
  },
  {
    label: "Companies",
    href: "/companies",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();
  // console.log("Session:", session, "Pending:", isPending);
  const user = session?.user;

  const handleSignOut = async () => {
    await signOut();
  }

  return (
    <nav className="sticky font-medium top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <header className="mx-auto flex h-20 max-w-7xl items-center px-6">
        {/* Logo */}
        <Link href="/" className="text-3xl font-bold">
          <span className="text-blue-500">hire</span>
          <span className="text-orange-500">loop</span>
        </Link>

        {/* Desktop Right Side */}
        <div className="ml-auto hidden items-center lg:flex">
          {/* Navigation */}
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm  font-semibold text-zinc-300 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div className="mx-8 h-5 w-px bg-zinc-700" />

          {/* Auth Buttons */}
          <div className="flex items-center gap-6">
        {  user ? <>
             Hi, {user.name}!
             <Button onClick={handleSignOut} variant="ghost">Sign Out</Button>
        </> :
              <Link
              href="/login"
              className="text-sm font-semibold text-zinc-300 transition hover:text-white"
            >
              Sign In
            </Link>
        }

            <Link
              href="/register"
              className="rounded-xl font-semibold bg-violet-600 px-5 py-2.5 text-sm  text-white transition hover:bg-violet-500"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="ml-auto lg:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <svg
              className="h-6 w-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-white/10 lg:hidden">
          <ul className="flex flex-col p-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 text-zinc-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li className="mt-4 border-t border-white/10 pt-4">
              <Link
                href="/signin"
                className="block py-3 text-zinc-300"
              >
                Sign In
              </Link>
            </li>

            <li>
              <Link
                href="/register"
                className="mt-2 block rounded-xl bg-violet-600 px-4 py-3 text-center font-medium text-white"
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}