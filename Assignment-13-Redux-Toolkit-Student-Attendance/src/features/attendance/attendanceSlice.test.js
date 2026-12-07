import {describe,it,expect} from 'vitest';
import reducer,{markAttendance} from './attendanceSlice';
describe('attendance reducer',()=>{it('prevents duplicate entries and updates status',()=>{const record={studentId:'STU1',date:'2026-01-01',subject:'Math',status:'P'};let s=reducer(undefined,markAttendance(record));s=reducer(s,markAttendance({...record,status:'A'}));expect(s.records).toHaveLength(1);expect(s.records[0].status).toBe('A');});});
