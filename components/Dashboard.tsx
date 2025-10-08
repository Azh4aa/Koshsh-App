import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Employee, LogEntry, LogType } from '../types';
import StatCard from './StatCard';
import { UsersIcon, ChartBarIcon } from './icons';

interface DashboardProps {
  employees: Employee[];
  logs: LogEntry[];
  theme: 'light' | 'dark';
}

const Dashboard: React.FC<DashboardProps> = ({ employees, logs, theme }) => {
  const totalEmployees = employees.length;
  const totalBadLogs = logs.filter(log => log.type === LogType.BAD).length;
  const totalGoodLogs = logs.filter(log => log.type === LogType.GOOD).length;
  
  const badLogsByEmployee = employees.map(emp => {
    const count = logs.filter(log => log.employeeId === emp.id && log.type === LogType.BAD).length;
    return { name: emp.name, 'ڕووداوەکان': count };
  }).filter(item => item['ڕووداوەکان'] > 0)
  .sort((a,b) => b['ڕووداوەکان'] - a['ڕووداوەکان']);
  
  const recentLogs = logs
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const chartTextColor = theme === 'dark' ? '#a0aec0' : '#475569';
  const tooltipStyle = {
      backgroundColor: theme === 'dark' ? '#0A192F' : '#ffffff',
      border: `1px solid ${theme === 'dark' ? '#1e40af' : '#e2e8f0'}`,
      borderRadius: '0.75rem',
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <StatCard icon={<UsersIcon className="w-8 h-8 text-white"/>} label="کۆی کارمەندان" value={totalEmployees} colorClass="bg-sky-500" />
            </div>
             <div className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <StatCard icon={<ChartBarIcon className="w-8 h-8 text-white"/>} label="کۆی ڕووداوە خراپەکان" value={totalBadLogs} colorClass="bg-rose-500" />
            </div>
             <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                <StatCard icon={<ChartBarIcon className="w-8 h-8 text-white"/>} label="کۆی خاڵە باشەکان" value={totalGoodLogs} colorClass="bg-emerald-500" />
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 bg-white dark:bg-blue-900/30 border border-slate-200 dark:border-blue-800/30 rounded-2xl p-6 shadow-md dark:shadow-lg animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">زۆرترین ڕووداوەکان بۆ هەر کارمەندێک</h2>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <BarChart data={badLogsByEmployee} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? 'rgba(56, 189, 248, 0.1)' : 'rgba(0,0,0,0.05)'} />
                            <XAxis dataKey="name" stroke={chartTextColor} tick={{ fill: chartTextColor, fontSize: 12 }} />
                            <YAxis stroke={chartTextColor} allowDecimals={false} />
                            <Tooltip 
                                contentStyle={tooltipStyle} 
                                labelStyle={{ color: theme === 'dark' ? '#e2e8f0' : '#1e293b' }}
                                cursor={{ fill: 'rgba(14, 165, 233, 0.1)' }}
                            />
                            <Bar dataKey="ڕووداوەکان" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="lg:col-span-2 bg-white dark:bg-blue-900/30 border border-slate-200 dark:border-blue-800/30 rounded-2xl p-6 shadow-md dark:shadow-lg animate-fade-in-up" style={{ animationDelay: '600ms' }}>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">دوایین تۆمارەکان</h2>
                <div className="space-y-4">
                {recentLogs.map(log => {
                    const employee = employees.find(e => e.id === log.employeeId);
                    return (
                        <div key={log.id} className={`p-3 rounded-lg border-r-4 ${log.type === LogType.GOOD ? 'bg-emerald-50 dark:bg-emerald-900/50 border-emerald-500' : 'bg-rose-50 dark:bg-rose-900/50 border-rose-500'}`}>
                            <p className="font-semibold text-slate-800 dark:text-white">{employee?.name}</p>
                            <p className="text-sm text-slate-600 dark:text-gray-300">{log.description}</p>
                            <p className="text-xs text-slate-500 dark:text-gray-400 text-left mt-1">{new Date(log.date).toLocaleDateString('ku-IQ')}</p>
                        </div>
                    );
                })}
                </div>
            </div>
        </div>
    </div>
  );
};

export default Dashboard;