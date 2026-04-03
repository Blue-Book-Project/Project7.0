'use client';

import React from 'react';
import { Camera, Signal, SignalLow, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const cameras = [
    { id: 1, name: 'Main Entrance - West', status: 'Online', signal: 'High', area: 'Zone A' },
    { id: 2, name: 'Parking Lot B - South', status: 'Online', signal: 'Medium', area: 'Zone C' },
    { id: 3, name: 'Server Room Main', status: 'Online', signal: 'High', area: 'Internal' },
    { id: 4, name: 'Lobby Reception', status: 'Offline', signal: 'None', area: 'Zone A' },
];

export function CameraGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cameras.map((cam) => (
                <div key={cam.id} className="group bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 transition-all duration-300">
                    <div className="relative aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
                        {cam.status === 'Online' ? (
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                        ) : (
                            <div className="flex flex-col items-center gap-2 opacity-20">
                                <SignalLow className="w-8 h-8" />
                                <span className="text-xs font-bold uppercase tracking-widest">No Signal</span>
                            </div>
                        )}

                        <div className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1 bg-slate-950/80 backdrop-blur-md rounded-lg border border-slate-800/50">
                            <div className={cn("w-2 h-2 rounded-full", cam.status === 'Online' ? "bg-emerald-500 animate-pulse" : "bg-red-500")} />
                            <span className="text-[10px] font-bold text-white uppercase tracking-wider">{cam.status}</span>
                        </div>

                        <button className="absolute bottom-4 right-4 p-2 bg-slate-950/80 backdrop-blur-md rounded-lg border border-slate-800/50 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-white">
                            <Maximize2 className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="p-4 flex items-center justify-between">
                        <div>
                            <h4 className="text-sm font-bold text-white mb-0.5">{cam.name}</h4>
                            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest">{cam.area}</p>
                        </div>
                        <div className="p-2 bg-slate-800/50 rounded-xl">
                            <Camera className="w-4 h-4 text-slate-400" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
