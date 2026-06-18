

// import {LayoutSideContentLeft, Bell, Envelope, Gear, House, Magnifier, Person} from "@gravity-ui/icons";
// import {Button, Drawer} from "@heroui/react";

// export function DashboardSidebar() {
//   const navItems = [
//     {icon: House, label: "Home"},
//     {icon: Magnifier, label: "Search"},
//     {icon: Bell, label: "Notifications"},
//     {icon: Envelope, label: "Messages"},
//     {icon: Person, label: "Profile"},
//     {icon: Gear, label: "Settings"},
//   ];

//   const navContent = <nav className="flex flex-col gap-1">
//                 {navItems.map((item) => (
//                   <button
//                     key={item.label}
//                     className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
//                     type="button"
//                   >
//                     <item.icon className="size-5 text-muted" />
//                     {item.label}
//                   </button>
//                 ))}
//               </nav>

//   return (
//   <>

//   <aside className="hidden  w-64 shrink-0 rounded-xl border-r border-default lg:block p-4">
//      {navContent}
//   </aside>


//       <Drawer>
//       <Button className="lg:hidden" variant="secondary">
//         <LayoutSideContentLeft />
//         Menu
//       </Button>
//       <Drawer.Backdrop>
//         <Drawer.Content placement="left">
//           <Drawer.Dialog>
//             <Drawer.CloseTrigger />
//             <Drawer.Header>
//               <Drawer.Heading>Navigation</Drawer.Heading>
//             </Drawer.Header>
//             <Drawer.Body>
//             {navContent}
//             </Drawer.Body>
//           </Drawer.Dialog>
//         </Drawer.Content>
//       </Drawer.Backdrop>
//     </Drawer>
//   </>
//   );
// }






"use client";

import { LayoutSideContentLeft, Bell, Briefcase, Envelope, Gear, House, Magnifier, Person } from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import Link from "next/link";

export function DashboardSidebar() {
const navItems = [
  { icon: House, href: "/dashboard/recruiter", label: "Home" },
  { icon: Magnifier, href: "/dashboard/recruiter/jobs", label: "Jobs" },
  { icon: Bell, href: "/dashboard/recruiter/jobs/new", label: "Create A Jobs"},
  { icon: Briefcase, href: "/dashboard/recruiter/company", label: "Company Profile" },
  { icon: Envelope, href: "/messages", label: "Messages" },
  { icon: Person, href: "/profile", label: "Profile" },
  { icon: Gear, href: "/settings", label: "Settings" },
];

  const navContent = (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => (
        <Link
          key={item.label}
          // Changed text-foreground to text-zinc-400 and added a sleek bg change on hover
          className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-zinc-400 font-medium transition-colors hover:bg-zinc-900 hover:text-white"
          href={item.href}
        >
          {/* Icons turn white on parent hover */}
          <item.icon className="size-5 text-zinc-500 transition-colors group-hover:text-white" />
          {item.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar: Styled pitch black with subtle dark borders */}
      <aside className="hidden w-64 shrink-0 rounded-xl border border-zinc-800 bg-black text-white lg:block p-4">
        <div className="mb-6 px-3">
          <span className="font-bold text-sm tracking-wider text-zinc-500">DASHBOARD</span>
        </div>
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      <Drawer>
        <Button 
          className="lg:hidden bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-800" 
          variant="secondary"
        >
          <LayoutSideContentLeft />
          Menu
        </Button>
        
        {/* Semi-transparent black backdrop */}
        <Drawer.Backdrop className="bg-black/60 backdrop-blur-sm" />
        
        {/* Force Drawer body background to pitch black */}
        <Drawer.Content placement="left" className="!bg-black bg-black border-r border-zinc-800">
          <Drawer.Dialog>
            <Drawer.CloseTrigger className="text-zinc-400 hover:text-white" />
            <Drawer.Header className="border-b border-zinc-900 pb-2">
              <Drawer.Heading className="text-white text-lg font-bold">Navigation</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body className="pt-4">
              {navContent}
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer>
    </>
  );
}