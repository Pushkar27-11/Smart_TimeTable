# API contract

All endpoints are prefixed with `/api` and use JSON. The frontend uses mocks when `VITE_USE_MOCKS=true`.

| Method | Endpoint | Request | Response |
|---|---|---|---|
| GET/POST | `/courses` | course on POST: `{code,name,credits,type,weeklyHours,department,semester}` | `Course[]` / `Course` |
| GET/PUT/DELETE | `/courses/{id}` | course on PUT | `Course` / `204` |
| GET/POST | `/faculty` | `{name,department,subjects,availability,maxHoursDay,maxHoursWeek,preferences}` | `Faculty[]` / `Faculty` |
| GET/POST | `/sections` | `{name,semester,strength,subjects}` | `Section[]` / `Section` |
| GET/POST | `/rooms` | `{name,building,floor,capacity,type,equipment,accessible}` | `Room[]` / `Room` |
| GET/POST | `/timeslots` | `{day,start,end,type,isBreak,isLunch}` | `Timeslot[]` / `Timeslot` |
| POST | `/timetable/generate` | `{constraints:{facultyAvailability:number,capacity:number,equipment:number,accessibility:number,lunch:boolean}}` | `{conflicts,resolved,satisfaction,utilization,time}` |
| GET | `/timetable?view=section&id=s3` | — | `TimetableEntry[]` |
| POST | `/timetable/validate` | `{entries: TimetableEntry[]}` | `{valid:boolean, conflicts: Conflict[]}` |
| GET | `/analytics/utilization` | filters: `department,semester,building` | `{room,percentage,heatmap}[]` |
| GET | `/analytics/workload` | filters | `{faculty,hours,maxHours}[]` |
| GET | `/analytics/history` | — | `{generatedAt,time,conflicts}[]` |
| GET | `/notifications` | — | `{id,title,type,unread,time}[]` |

`TimetableEntry` is `{id,day,slot,course,section,room,faculty,conflict}`. `Conflict` is `{type,message,entryIds}`. Resource update/delete endpoints follow the courses pattern for faculty, sections, rooms, and timeslots.
