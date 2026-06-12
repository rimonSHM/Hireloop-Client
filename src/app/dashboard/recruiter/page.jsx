


"use client";

import { useSession } from "@/lib/auth-client";
import React from "react";
import {
  Briefcase,
  Persons,
  Thunderbolt,
  CircleCheck,
} from "@gravity-ui/icons";
import { DashboardStats } from "@/components/DashboardStats";
import DashboardTable, { DashboardTablePage } from "@/components/DashboardTable";

const RecruiterDashboardHomePage = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <div className="w-full min-h-screen bg-black text-white p-6">Loading...</div>;
  }

  const recruiterStats = [
    { title: "Total Job Posts", value: "48", icon: Briefcase },
    { title: "Total Applicants", value: "1,284", icon: Persons },
    { title: "Active Jobs", value: "18", icon: Thunderbolt },
    { title: "Jobs Closed", value: "32", icon: CircleCheck },
  ];

  const user = session?.user;

  return (
    <div className="w-full max-w-none min-h-screen bg-black p-6 flex flex-col">
      <h2 className="text-4xl text-white mb-6">
        Welcome back, {user?.name}
      </h2>

      <div className="w-full">
        <DashboardStats statsData={recruiterStats} />
        <DashboardTable></DashboardTable>
      </div>

     
    </div>
  );   
};

export default RecruiterDashboardHomePage;