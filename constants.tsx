
import { Employee, LogEntry, LogType } from './types';

export const INITIAL_EMPLOYEES: Employee[] = [
  { id: '1', name: 'دلێر مەجید', role: 'مراقیب' },
  { id: '2', name: 'کامەران', role: 'کارەبایی' },
  { id: '3', name: 'رێکەوت', role: 'فیتەر' },
  { id: '4', name: 'محەمەد', role: 'فیتەر' },
  { id: '5', name: 'سەباح محەمەد رەحیم', role: 'چاودێری گەراج' },
  { id: '6', name: 'سیلاح محەمەد رەحیم', role: 'چاودێری مەخزەن' },
  { id: '7', name: 'بیلال محەمەد', role: 'مراقیب و محاسیب' },
  { id: '8', name: 'ئەحمەد کەرکوکی', role: 'زاریفە' },
  { id: '9', name: 'هونەر مەجید', role: 'مراقیب' },
  { id: '10', name: 'یاسر', role: 'دەقاق' },
  { id: '11', name: 'حەسەن', role: 'دۆزەر' },
  { id: '12', name: 'هیوا', role: 'زاریفە' },
  { id: '13', name: 'سەروەر', role: 'شۆفڵ' },
  { id: '14', name: 'حەمە عەشایەر', role: 'شۆفڵ' },
  { id: '15', name: 'سەی یاسین', role: 'سایەق' },
];

export const INITIAL_LOGS: LogEntry[] = [
    { id: 'log1', employeeId: '13', date: new Date(2023, 10, 15).toISOString(), type: LogType.BAD, description: 'سۆندە تەقاندن' },
    { id: 'log2', employeeId: '15', date: new Date(2023, 10, 20).toISOString(), type: LogType.BAD, description: 'تایە تەقاندن' },
    { id: 'log3', employeeId: '13', date: new Date(2023, 11, 1).toISOString(), type: LogType.BAD, description: 'تایە تەقاندن' },
    { id: 'log4', employeeId: '1', date: new Date(2023, 11, 5).toISOString(), type: LogType.GOOD, description: 'یارمەتیدانی هاوکاران' },
    { id: 'log5', employeeId: '11', date: new Date(2024, 0, 10).toISOString(), type: LogType.BAD, description: 'مەکینە هەستان' },
    { id: 'log6', employeeId: '13', date: new Date(2024, 0, 22).toISOString(), type: LogType.BAD, description: 'ئینجێکتەر شکان' },
    { id: 'log7', employeeId: '2', date: new Date(2024, 1, 1).toISOString(), type: LogType.GOOD, description: 'چارەسەرکردنی کێشەیەکی کارەبایی بە خێرایی' },
    { id: 'log8', employeeId: '13', date: new Date(2024, 1, 12).toISOString(), type: LogType.BAD, description: 'سۆندە تەقاندن' },
];
