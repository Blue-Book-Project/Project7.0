'use client';

import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { KPICard } from '@/components/KPICard';
import { Chart } from '@/components/Chart';
import { AlertPanel } from '@/components/AlertPanel';
import { CameraGrid } from '@/components/CameraGrid';
import { useSocket, Alert } from '@/hooks/useSocket';
import {
  Users,
  ShieldAlert,
  Camera,
  Search,
  Activity,
  Cpu,
  Database
} from 'lucide-react';

export default function DashboardPage() {
  const { data, connected } = useSocket();
  const [history, setHistory] = useState<{ name: string; value: number }[]>([]);
  const [allAlerts, setAllAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    if (data) {
      // Add new detection value to history
      setHistory(prev => {
        const newHistory = [...prev, {
          name: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          value: data.systemStats.peopleCount
        }];
        return newHistory.slice(-10); // Keep last 10 points
      });

      // Maintain alerts log
      if (data.alerts.length > 0) {
        setAllAlerts(prev => [...data.alerts, ...prev].slice(0, 50));

        // Play notification sound (Bonus Feature)
        const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
        audio.play().catch(e => console.log('Audio play failed'));
      }
    }
  }, [data]);

  if (!data) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
            <p className="text-slate-500 font-medium animate-pulse">Establishing secure link...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight mb-2">System Overview</h1>
            <p className="text-slate-500 font-medium">Real-time monitoring and threat detection active.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm font-bold text-slate-300 hover:text-white hover:border-slate-700 transition-all flex items-center gap-2">
              <Search className="w-4 h-4" />
              Download Report
            </button>
            <button className="px-5 py-2.5 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              Emergency Lockdown
            </button>
          </div>
        </div>

        {/* KPI Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            label="People Detected"
            value={data.systemStats.peopleCount}
            icon={Users}
            color="blue"
            trend={{ value: 12, isUp: true }}
          />
          <KPICard
            label="Total Detections"
            value={data.systemStats.detections.toLocaleString()}
            icon={Activity}
            color="emerald"
            trend={{ value: 5.4, isUp: true }}
          />
          <KPICard
            label="System Health (CPU)"
            value={`${Math.round(data.systemStats.cpu)}%`}
            icon={Cpu}
            color="purple"
          />
          <KPICard
            label="Active Alerts"
            value={allAlerts.filter(a => a.priority === 'CRITICAL' || a.priority === 'HIGH').length}
            icon={ShieldAlert}
            color="red"
          />
        </div>

        {/* Charts & Alerts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Chart
              title="Live People Detection Count"
              data={history}
              type="line"
            />
            <Chart
              title="Alerts Distribution"
              data={data.alertStats}
              type="bar"
            />
          </div>
          <div className="lg:col-span-1">
            <AlertPanel alerts={allAlerts} />
          </div>
        </div>

        {/* Camera Section */}
        <div className="space-y-6 pb-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Camera className="w-5 h-5 text-blue-500" />
              <h2 className="text-xl font-bold text-white tracking-tight">Active Camera Feeds</h2>
            </div>
            <button className="text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors">
              View All Feeds
            </button>
          </div>
          <CameraGrid />
        </div>
      </div>
    </DashboardLayout>
  );
}
