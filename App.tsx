import React, { useState, useEffect } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { Employee, LogEntry } from './types';
import { INITIAL_EMPLOYEES, INITIAL_LOGS } from './constants';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import EmployeeManager from './components/EmployeeManager';
import Login from './components/Login'; // <-- IMPORT THE NEW LOGIN COMPONENT
import { ChartBarIcon, UsersIcon } from './components/icons';

type View = 'dashboard' | 'employees';
type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [employees, setEmployees] = useLocalStorage<Employee[]>('employees', INITIAL_EMPLOYEES);
  const [logs, setLogs] = useLocalStorage<LogEntry[]>('logs', INITIAL_LOGS);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [theme, setTheme] = useLocalStorage<Theme>('theme', 'dark');

  // This state variable will track if the user is logged in
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleAddEmployee = (employee: Omit<Employee, 'id'>) => {
    const newEmployee: Employee = {
      id: new Date().toISOString() + Math.random(),
      ...employee
    };
    setEmployees(prev => [...prev, newEmployee]);
  };

  const handleAddLog = (log: Omit<LogEntry, 'id' | 'date'>) => {
    const newLog: LogEntry = {
      id: new Date().toISOString() + Math.random(),
      date: new Date().toISOString(),
      ...log
    };
    setLogs(prev => [...prev, newLog]);
  };

  // This function will be passed to the Login component.
  // When login is successful, this function is called and updates the state.
  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  // *** THIS IS THE MAIN LOGIC ***
  // If the user is NOT authenticated, show only the Login page.
  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // If the user IS authenticated, show the main application.
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0A192F] text-slate-800 dark:text-gray-200 selection:bg-sky-500 selection:text-white custom-bg">
      <div className="relative z-10">
        <Header theme={theme} toggleTheme={toggleTheme} />

        <main className="container mx-auto px-4 py-6">
            <div className="bg-white dark:bg-blue-900/40 backdrop-blur-sm border border-slate-200 dark:border-blue-800/30 rounded-full p-1.5 max-w-sm mx-auto mb-8 flex items-center justify-center gap-2 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <button
                    onClick={() => setCurrentView('dashboard')}
                    className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${currentView === 'dashboard' ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/20' : 'text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-blue-800/40'}`}
                >
                    <ChartBarIcon className="w-5 h-5"/>
                    داشبۆرد
                </button>
                <button
                    onClick={() => setCurrentView('employees')}
                    className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${currentView === 'employees' ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/20' : 'text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-blue-800/40'}`}
                >
                    <UsersIcon className="w-5 h-5" />
                    کارمەندان
                </button>
            </div>

            <div key={currentView}>
                {currentView === 'dashboard' && <Dashboard employees={employees} logs={logs} theme={theme} />}
                {currentView === 'employees' && <EmployeeManager employees={employees} logs={logs} onAddEmployee={handleAddEmployee} onAddLog={handleAddLog}/>}
            </div>
        </main>
      </div>
    </div>
  );
};

export default App;