import React, { useState } from 'react';
import { Employee, LogEntry, LogType } from '../types';
import { PlusIcon } from './icons';
import LogModal from './LogModal';

interface EmployeeManagerProps {
  employees: Employee[];
  logs: LogEntry[];
  onAddEmployee: (employee: Omit<Employee, 'id'>) => void;
  onAddLog: (log: Omit<LogEntry, 'id' | 'date'>) => void;
}

const EmployeeCard: React.FC<{ employee: Employee; logs: LogEntry[]; onCardClick: (employee: Employee) => void }> = ({ employee, logs, onCardClick }) => {
  const goodLogs = logs.filter(l => l.employeeId === employee.id && l.type === LogType.GOOD).length;
  const badLogs = logs.filter(l => l.employeeId === employee.id && l.type === LogType.BAD).length;
  
  return (
    <div 
      onClick={() => onCardClick(employee)}
      className="bg-white dark:bg-gradient-to-br from-blue-900/50 dark:to-[#0A192F]/50 border border-slate-200 dark:border-blue-800/40 rounded-2xl p-5 cursor-pointer group dark:hover:border-sky-500 dark:hover:bg-blue-900/70 transition-all duration-300 transform hover:-translate-y-1 shadow-md hover:shadow-lg hover:border-sky-500"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-sky-500 dark:group-hover:text-sky-300 transition-colors">{employee.name}</h3>
          <p className="text-slate-500 dark:text-gray-300">{employee.role}</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-emerald-500 dark:text-emerald-400">{goodLogs}</p>
            <p className="text-xs text-slate-400 dark:text-gray-500">باش</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-rose-500 dark:text-rose-400">{badLogs}</p>
            <p className="text-xs text-slate-400 dark:text-gray-500">خراپ</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const AddEmployeeForm: React.FC<{ onAddEmployee: (employee: Omit<Employee, 'id'>) => void; onCancel: () => void }> = ({ onAddEmployee, onCancel }) => {
    const [name, setName] = useState('');
    const [role, setRole] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(name.trim() && role.trim()) {
            onAddEmployee({ name, role });
            setName('');
            setRole('');
        }
    }

    return (
        <div className="bg-sky-50/50 dark:bg-blue-900/20 border-2 border-dashed border-sky-300 dark:border-blue-800/60 rounded-2xl p-5">
            <form onSubmit={handleSubmit} className="space-y-3">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">زیادکردنی کارمەندی نوێ</h3>
                <input
                    type="text"
                    placeholder="ناوی کارمەند"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white dark:bg-gray-900/70 border border-slate-300 dark:border-blue-900 rounded-md py-2 px-3 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    required
                />
                <input
                    type="text"
                    placeholder="پلە و پایە"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-white dark:bg-gray-900/70 border border-slate-300 dark:border-blue-900 rounded-md py-2 px-3 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    required
                />
                <div className="flex gap-2 pt-2">
                    <button type="submit" className="flex-1 bg-sky-600 text-white font-bold py-2 px-4 rounded-md hover:bg-sky-500 transition-colors shadow-lg shadow-sky-600/20">زیادکردن</button>
                    <button type="button" onClick={onCancel} className="flex-1 bg-slate-200 dark:bg-gray-700 text-slate-700 dark:text-gray-300 font-bold py-2 px-4 rounded-md hover:bg-slate-300 dark:hover:bg-gray-600 transition-colors">پاشگەزبوونەوە</button>
                </div>
            </form>
        </div>
    )
}

const EmployeeManager: React.FC<EmployeeManagerProps> = ({ employees, logs, onAddEmployee, onAddLog }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const handleCardClick = (employee: Employee) => {
    setSelectedEmployee(employee);
  };

  const handleCloseModal = () => {
    setSelectedEmployee(null);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {employees.map((emp, index) => (
          <div key={emp.id} className="animate-fade-in-up" style={{ animationDelay: `${100 + index * 50}ms` }}>
            <EmployeeCard employee={emp} logs={logs} onCardClick={handleCardClick} />
          </div>
        ))}

        <div className="animate-fade-in-up" style={{ animationDelay: `${100 + employees.length * 50}ms` }}>
        {showAddForm ? (
            <AddEmployeeForm onAddEmployee={(emp) => { onAddEmployee(emp); setShowAddForm(false); }} onCancel={() => setShowAddForm(false)} />
        ) : (
            <button onClick={() => setShowAddForm(true)} className="border-2 border-dashed border-slate-300 dark:border-blue-800/60 rounded-2xl p-5 flex flex-col items-center justify-center text-slate-500 dark:text-gray-500 hover:border-sky-500 hover:text-sky-500 dark:hover:text-sky-400 transition-all duration-300 w-full min-h-[148px]">
                <PlusIcon className="w-10 h-10" />
                <span className="mt-2 font-semibold">زیادکردنی کارمەند</span>
            </button>
        )}
        </div>
      </div>

      <LogModal 
        isOpen={!!selectedEmployee} 
        onClose={handleCloseModal} 
        employee={selectedEmployee} 
        logs={logs}
        onAddLog={onAddLog}
      />
    </div>
  );
};

export default EmployeeManager;