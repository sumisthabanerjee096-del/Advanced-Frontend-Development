import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
const load = () => { try { return JSON.parse(localStorage.getItem('attendly-attendance')) || []; } catch { return []; } };
export const saveAttendanceDemo = createAsyncThunk('attendance/saveDemo', async (records) => {
  await new Promise(resolve=>setTimeout(resolve,350)); return records;
});
const slice = createSlice({name:'attendance',initialState:{records:load(),date:new Date().toISOString().slice(0,10),subject:'Data Structures',semester:'4',section:'A',threshold:75,reportMonth:new Date().toISOString().slice(0,7),saveStatus:'idle'},reducers:{
 setDate:(s,a)=>{s.date=a.payload;},setSubject:(s,a)=>{s.subject=a.payload;},setAttendanceSemester:(s,a)=>{s.semester=a.payload;},setAttendanceSection:(s,a)=>{s.section=a.payload;},setThreshold:(s,a)=>{s.threshold=Number(a.payload);},setReportMonth:(s,a)=>{s.reportMonth=a.payload;},
 markAttendance:(s,a)=>{const r=a.payload;const key=x=>x.studentId===r.studentId&&x.subject===r.subject&&x.date===r.date;const old=s.records.find(key);if(old)old.status=r.status;else s.records.push(r);},
 removeStudentAttendance:(s,a)=>{s.records=s.records.filter(x=>x.studentId!==a.payload);},
 setManyAttendance:(s,a)=>{a.payload.forEach(r=>{const old=s.records.find(x=>x.studentId===r.studentId&&x.subject===r.subject&&x.date===r.date);if(old)old.status=r.status;else s.records.push(r);});}
},extraReducers:b=>b.addCase(saveAttendanceDemo.pending,s=>{s.saveStatus='loading';}).addCase(saveAttendanceDemo.fulfilled,(s)=>{s.saveStatus='succeeded';}).addCase(saveAttendanceDemo.rejected,s=>{s.saveStatus='failed';})});
export const {setDate,setSubject,setAttendanceSemester,setAttendanceSection,setThreshold,setReportMonth,markAttendance,removeStudentAttendance,setManyAttendance}=slice.actions;
export default slice.reducer;
