'use client';

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export interface SystemStats {
    cpu: number;
    memory: number;
    peopleCount: number;
    activeAlerts: number;
    camerasOnline: number;
    detections: number;
}

export interface Alert {
    id: number;
    type: string;
    priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    message: string;
    timestamp: string;
}

export interface AlertStat {
    name: string;
    value: number;
}

export interface DashboardData {
    systemStats: SystemStats;
    alerts: Alert[];
    alertStats: AlertStat[];
    timestamp: string;
}

export const useSocket = () => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [data, setData] = useState<DashboardData | null>(null);
    const [connected, setConnected] = useState(false);

    useEffect(() => {
        const socketInstance = io('http://localhost:3001');

        socketInstance.on('connect', () => {
            setConnected(true);
            console.log('Connected to WebSocket server');
        });

        socketInstance.on('data-update', (newData: DashboardData) => {
            setData(newData);
        });

        socketInstance.on('disconnect', () => {
            setConnected(false);
            console.log('Disconnected from WebSocket server');
        });

        setSocket(socketInstance);

        return () => {
            socketInstance.disconnect();
        };
    }, []);

    return { socket, data, connected };
};
