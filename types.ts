
export enum LogType {
  GOOD = 'باش',
  BAD = 'خراپ',
}

export interface LogEntry {
  id: string;
  employeeId: string;
  date: string;
  type: LogType;
  description: string;
}

export interface Employee {
  id:string;
  name: string;
  role: string;
}
