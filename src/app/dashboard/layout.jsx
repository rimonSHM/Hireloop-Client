


import { DashboardSidebar } from '@/components/DashboardSidebar';
import React from 'react';

const DashboardLayout = ({ children }) => {
    return (
        <div className="flex min-h-screen">
            <DashboardSidebar />

            <main className="flex-1 w-full">
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;