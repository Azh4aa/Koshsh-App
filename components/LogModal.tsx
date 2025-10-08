import React, { useState } from 'react';
import { Employee, LogEntry, LogType } from '../types';
import { XMarkIcon } from './icons';

interface LogModalProps {
  isOpen: boolean;
  onClose: () => void;
  employee: Employee | null;
  logs: LogEntry[];
  onAddLog: (log: Omit<LogEntry, 'id' | 'date'>) => void;
}

const LogModal: React.FC<LogModalProps> = ({ isOpen, onClose, employee, logs, onAddLog }) => {
  const [description, setDescription] = useState('');
  const [logType, setLogType] = useState<LogType>(LogType.BAD);
  
  if (!isOpen || !employee) return null;

  const employeeLogs = logs
    .filter(log => log.employeeId === employee.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim()) {
      onAddLog({
        employeeId: employee.id,
        type: logType,
        description: description.trim(),
      });
      setDescription('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-blue-800/70 rounded-2xl shadow-2xl dark:shadow-sky-900/20 w-full max-w-3xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-200 dark:border-blue-800/50 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-sky-600 dark:text-sky-300">تۆماری ڕووداوەکانی: {employee.name}</h2>
            <p className="text-slate-500 dark:text-gray-400">{employee.role}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-slate-800 dark:hover:text-white transition-colors">
            <XMarkIcon className="w-8 h-8" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-grow bg-slate-50/50 dark:bg-transparent">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">تۆمارەکان</h3>
          {employeeLogs.length > 0 ? (
            <div className="space-y-4">
              {employeeLogs.map(log => (
                <div key={log.id} className={`p-4 rounded-lg border-l-4 ${log.type === LogType.GOOD ? 'bg-emerald-50 dark:bg-emerald-900/50 border-emerald-500' : 'bg-rose-50 dark:bg-rose-900/50 border-rose-500'}`}>
                  <div className="flex justify-between items-center">
                    <p className={`font-semibold ${log.type === LogType.GOOD ? 'text-emerald-800' : 'text-rose-800'} dark:text-white`}>{log.description}</p>
                    <span className="text-sm text-slate-500 dark:text-gray-400">{new Date(log.date).toLocaleDateString('ku-IQ')}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500 dark:text-gray-500 text-center py-8">هیچ تۆمارێک بۆ ئەم کارمەندە نییە.</p>
          )}
        </div>

        <div className="p-6 border-t border-slate-200 dark:border-blue-800/50 bg-white dark:bg-[#0A192F]/50 rounded-b-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">تۆمارێکی نوێ زیاد بکە</h3>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-600 dark:text-gray-300 mb-1">وەسف</label>
              <input
                id="description"
                type="text"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="بۆ نموونە: تایە تەقاندن"
                className="w-full bg-slate-100 dark:bg-gray-800 border border-slate-300 dark:border-blue-900 rounded-md py-2 px-3 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-gray-300 mb-2">جۆری تۆمار</label>
              <div className="flex gap-4">
                <button type="button" onClick={() => setLogType(LogType.BAD)} className={`flex-1 py-2 px-4 rounded-md transition-all font-semibold ${logType === LogType.BAD ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30' : 'bg-slate-200 dark:bg-gray-700 text-slate-700 dark:text-gray-300 hover:bg-slate-300 dark:hover:bg-gray-600'}`}>
                  خراپ
                </button>
                <button type="button" onClick={() => setLogType(LogType.GOOD)} className={`flex-1 py-2 px-4 rounded-md transition-all font-semibold ${logType === LogType.GOOD ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' : 'bg-slate-200 dark:bg-gray-700 text-slate-700 dark:text-gray-300 hover:bg-slate-300 dark:hover:bg-gray-600'}`}>
                  باش
                </button>
              </div>
            </div>
            <button type="submit" className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-500 transition-colors duration-300 shadow-lg shadow-sky-600/30">
              تۆمارکردن
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LogModal;