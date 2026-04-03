'use client';

import React from 'react';
import {
    Search,
    Bell,
    Globe,
    Activity,
    Wifi,
    WifiOff
} from 'lucide-react';

interface TopbarProps {
    connected: boolean;
    lastUpdate?: string;
}

export function Topbar({ connected, lastUpdate }: TopbarProps) {
    return (
        <header className="h-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl flex items-center justify-between px-8 sticky top-0 z-50">
            <div className="flex items-center gap-6">
                <div className="relative group">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search monitoring data..."
                        className="bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl pl-10 pr-4 py-2.5 w-80 focus:outline-none focus:border-blue-500/50 transition-all placeholder:text-slate-600"
                    />
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800">
                    <Activity className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Live System Health</span>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
                    <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        <span>US-EAST-1</span>
                    </div>
                    <div className="w-1 h-1 bg-slate-700 rounded-full" />
                    <div className="flex items-center gap-2">
                        {connected ? (
                            <>
                                <div className="flex items-center gap-1.5 text-emerald-400">
                                    <Wifi className="w-4 h-4" />
                                    <span>ONLINE</span>
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-1.5 text-red-400">
                                <WifiOff className="w-4 h-4" />
                                <span>OFFLINE</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="h-8 w-px bg-slate-800" />

                <div className="flex items-center gap-3">
                    <button className="relative p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-slate-950" />
                    </button>
                </div>
            </div>
        </header>
    );
}
