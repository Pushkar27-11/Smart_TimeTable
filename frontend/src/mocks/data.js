// Official Class 717 timetable data supplied by the AI & ML department.
export const courses=[['BCS501','Software Engineering & Project Management','Theory',4,'Dr. Manjunatha P B'],['BCS502','Computer Networks & Security','Theory',4,'Prof. Ashwini J K'],['BAI503','Machine Learning','Theory',4,'Prof. Manoj Kumar H'],['BAIL504','Machine Learning Lab','Lab',2,'Prof. Manoj Kumar H'],['BCS515C','Unix System Programming','Theory',3,'Dr. D G Jyothi'],['BAI586','Minor Project','Project',2,'Dr. Shobha Y'],['BRMK507','Research Methodology & IPR','Theory',3,'Prof. S Poornima Chandra Tejaswi'],['BESK508','Environmental Studies & Waste Management','Theory',2,'Prof. Suprith R'],['NSS/PE/YOGA','NSS / Physical Education / Yoga','Activity',2,'Department Activity']].map(([code,name,type,hours,faculty],i)=>({id:String(i+1),code,name,type,hours,faculty,department:'AI & ML',semester:5}));
export const faculty=[['Dr. Manjunatha P B',['BCS501']],['Prof. Ashwini J K',['BCS502']],['Prof. Manoj Kumar H',['BAI503','BAIL504']],['Dr. D G Jyothi',['BCS515C']],['Dr. Shobha Y',['BAI586']],['Prof. S Poornima Chandra Tejaswi',['BRMK507']],['Prof. Suprith R',['BESK508']],['Department Activity',['NSS/PE/YOGA']]].map(([name,subjects],i)=>({id:`f${i+1}`,name,department:'AI & ML',weekly:10+i%5,max:18,subjects}));
export const sections=[{id:'s1',name:'Class 717',semester:5,strength:71,subjects:courses.map(c=>c.code)}];
export const rooms=[{id:'r1',name:'MB717',building:'Main Block',floor:7,capacity:75,type:'Classroom',equipment:['Projector','Whiteboard'],accessible:true},{id:'r2',name:'721A',building:'Main Block',floor:7,capacity:30,type:'Lab',equipment:['Projector','Computer systems'],accessible:true},{id:'r3',name:'721B',building:'Main Block',floor:7,capacity:30,type:'Lab',equipment:['Projector','Computer systems'],accessible:true}];
export const slots=[['08:00','09:00'],['09:00','10:00'],['10:30','11:30'],['11:30','12:30'],['12:30','13:30'],['14:30','15:30'],['15:30','16:30'],['16:30','17:30']];
export const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const byCode=Object.fromEntries(courses.map(c=>[c.code,c])); const entry=(day,slot,code,room='MB717')=>({id:`${day}-${slot}-${code}`,day,slot,course:byCode[code],section:'Class 717',room,faculty:byCode[code].faculty,conflict:false});
export const schedule=[
 // Monday: classes end at 16:30; the final 16:30–17:30 period is free.
 entry('Monday',0,'BCS501'),entry('Monday',1,'BAI503'),entry('Monday',2,'BCS501'),entry('Monday',3,'BCS515C'),entry('Monday',4,'BAI503'),entry('Monday',5,'BCS501'),
 // Tuesday: ML lab is in 721A/721B until 10:00; classes end at 13:30.
 entry('Tuesday',0,'BAIL504','721A'),entry('Tuesday',1,'BAIL504','721B'),entry('Tuesday',2,'BCS502'),entry('Tuesday',3,'BCS515C'),entry('Tuesday',4,'BRMK507'),
 // Wednesday: scheduled only through 13:30, then Minor Project in the afternoon.
 entry('Wednesday',0,'BCS501'),entry('Wednesday',1,'BAI503'),entry('Wednesday',2,'BCS502'),entry('Wednesday',3,'BCS515C'),entry('Wednesday',4,'BESK508'),entry('Wednesday',5,'BAI586'),entry('Wednesday',6,'BAI586'),entry('Wednesday',7,'BAI586'),
 // Thursday: lab finishes at 12:30; activity starts after lunch.
 entry('Thursday',0,'BCS502'),entry('Thursday',1,'BRMK507'),entry('Thursday',2,'BAIL504','721A'),entry('Thursday',3,'BAIL504','721B'),entry('Thursday',5,'NSS/PE/YOGA'),entry('Thursday',6,'NSS/PE/YOGA'),entry('Thursday',7,'NSS/PE/YOGA'),
 // Friday starts after lunch and ends at 17:30.
 entry('Friday',5,'BCS501'),entry('Friday',6,'BAI503'),entry('Friday',7,'BRMK507'),
 // Saturday Minor Project is only scheduled until the lunch break.
 entry('Saturday',0,'BAI586'),entry('Saturday',1,'BAI586'),entry('Saturday',2,'BAI586'),entry('Saturday',3,'BAI586'),entry('Saturday',4,'BAI586')
];
export const notifications=[{id:1,title:'Class 717 timetable published',type:'published',unread:true,time:'Today'},{id:2,title:'Machine Learning Lab scheduled in 721A / 721B',type:'room',unread:true,time:'Today'},{id:3,title:'Classroom allocations updated for MB717',type:'room',unread:false,time:'Yesterday'}];
