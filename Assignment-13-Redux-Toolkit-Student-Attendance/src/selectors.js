import {createSelector} from '@reduxjs/toolkit';
export const selectFilteredStudents=createSelector([s=>s.students.items,s=>s.students.search,s=>s.students.department,s=>s.students.semester,s=>s.students.section],(items,search,department,semester,section)=>items.filter(x=>(!search||x.name.toLowerCase().includes(search.toLowerCase())||x.id.toLowerCase().includes(search.toLowerCase()))&&(department==='All'||x.department===department)&&(semester==='All'||x.semester===semester)&&(section==='All'||x.section===section)));
export const selectAttendanceSummary=createSelector([s=>s.students.items,s=>s.attendance.records,s=>s.attendance.threshold],(students,records,threshold)=>{
 const total=records.length,present=records.filter(r=>r.status==='P').length,absent=records.filter(r=>r.status==='A').length,placed=records.filter(r=>r.status==='PL').length,official=records.filter(r=>r.status==='E').length;
 const perStudent=students.map(st=>{const own=records.filter(r=>r.studentId===st.id);const attended=own.filter(r=>r.status==='P'||r.status==='PL'||r.status==='E').length;const pct=own.length?attended/own.length*100:0;return {...st,total:own.length,attended,percentage:pct,low:own.length>0&&pct<threshold};});
 return {total,present,absent,placed,official,perStudent,low:perStudent.filter(s=>s.low)};
});
export const selectReportRecords=createSelector([s=>s.attendance.records,s=>s.attendance.reportMonth],(records,month)=>records.filter(r=>r.date.startsWith(month)));
