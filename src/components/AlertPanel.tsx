'use client';

import React from 'react';
import { AlertCircle, Clock } from 'lucide-react';
import { Alert } from '@/hooks/useSocket';
import { cn } from '@/lib/utils';

interface AlertPanelProps {
    alerts: Alert[];
}

const priorityColors = {
    CRITICAL: 'bg-red-500/10 text-red-400 border-red-500/20',
    HIGH: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    MEDIUM: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    LOW: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
};

export function AlertPanel({ alerts }: AlertPanelProps) {
    return (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col h-full overflow-hidden">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-500/10 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-red-500" />
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight">System Alerts</h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-slate-800 text-slate-400 rounded-full border border-slate-700">
                    Live
                </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                {alerts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-slate-600 italic py-10">
                        <AlertCircle className="w-8 h-8 mb-2 opacity-20" />
                        <p>No active alerts</p>
                    </div>
                ) : (
                    alerts.map((alert) => (
                        <div
                            key={alert.id}
                            className={cn(
                                "p-4 rounded-2xl border animate-in slide-in-from-right duration-500",
                                priorityColors[alert.priority]
                            )}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-bold uppercase tracking-wider">{alert.type}</span>
                                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
                                    <Clock className="w-3 h-3" />
                                    {alert.timestamp}
                                </div>
                            </div>
                            <p className="text-sm font-medium leading-relaxed">{alert.message}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
