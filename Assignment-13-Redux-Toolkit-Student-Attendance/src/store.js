import {configureStore} from '@reduxjs/toolkit';import students from './features/students/studentsSlice';import attendance from './features/attendance/attendanceSlice';
const logger=()=>next=>action=>{if(import.meta.env.DEV)console.info('[Attendly action]',action.type);return next(action);};
export const store=configureStore({reducer:{students,attendance},middleware:g=>g().concat(logger)});
store.subscribe(()=>{const s=store.getState();localStorage.setItem('attendly-students',JSON.stringify(s.students.items));localStorage.setItem('attendly-attendance',JSON.stringify(s.attendance.records));});
