'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useSocket } from '@/hooks/useSocket';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
    const { connected, data } = useSocket();

    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-200">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0">
                <Topbar connected={connected} lastUpdate={data?.timestamp} />
                <main className="flex-1 p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
