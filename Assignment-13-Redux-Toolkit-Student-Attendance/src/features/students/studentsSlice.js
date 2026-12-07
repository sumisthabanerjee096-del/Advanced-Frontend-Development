import { createSlice } from '@reduxjs/toolkit';
import { initialStudents } from '../../data';
const load = () => { try { return JSON.parse(localStorage.getItem('attendly-students')) || initialStudents; } catch { return initialStudents; } };
const slice = createSlice({ name:'students', initialState:{items:load(),search:'',department:'All',semester:'All',section:'All'}, reducers:{
 addStudent:(s,a)=>{ if(!s.items.some(x=>x.id.toLowerCase()===a.payload.id.toLowerCase())) s.items.push(a.payload); },
 updateStudent:(s,a)=>{const i=s.items.findIndex(x=>x.id===a.payload.id); if(i>=0)s.items[i]=a.payload;},
 deleteStudent:(s,a)=>{s.items=s.items.filter(x=>x.id!==a.payload);},
 setStudentSearch:(s,a)=>{s.search=a.payload;}, setDepartment:(s,a)=>{s.department=a.payload;},
 setSemester:(s,a)=>{s.semester=a.payload;}, setSection:(s,a)=>{s.section=a.payload;}
}});
export const {addStudent,updateStudent,deleteStudent,setStudentSearch,setDepartment,setSemester,setSection}=slice.actions;
export default slice.reducer;
