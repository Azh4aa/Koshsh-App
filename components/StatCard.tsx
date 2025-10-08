import React from 'react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, colorClass }) => {
  return (
    <div className="bg-white dark:bg-gradient-to-br from-blue-900/50 dark:to-[#0A192F]/50 border border-slate-200 dark:border-blue-800/40 rounded-2xl p-6 flex items-center gap-6 transform hover:-translate-y-2 transition-transform duration-300 shadow-md dark:shadow-lg hover:shadow-sky-500/10 dark:hover:border-sky-600/60">
      <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${colorClass} shadow-md`}>
        {icon}
      </div>
      <div>
        <p className="text-slate-500 dark:text-gray-400 text-lg">{label}</p>
        <p className="text-3xl font-bold text-slate-800 dark:text-white">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;