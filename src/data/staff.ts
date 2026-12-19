import type { ClassroomId, StaffProfile, StaffRoleId } from './types'

export const staffProfiles: StaffProfile[] = [
  { id: 'teacher-1', label: 'Teacher 1', title: 'Classroom 1 · Age 2', classroomId: 1, isDirector: false },
  { id: 'teacher-2', label: 'Teacher 2', title: 'Classroom 2 · Ages 2–3', classroomId: 2, isDirector: false },
  { id: 'teacher-3', label: 'Teacher 3', title: 'Classroom 3 · Age 3', classroomId: 3, isDirector: false },
  { id: 'teacher-4', label: 'Teacher 4', title: 'Classroom 4 · Age 4', classroomId: 4, isDirector: false },
  { id: 'teacher-5', label: 'Teacher 5', title: 'Classroom 5 · Ages 5–6', classroomId: 5, isDirector: false },
  { id: 'director', label: 'Director / Admin', title: 'Full Roster · All Classrooms', classroomId: 1, isDirector: true },
]

export function staffById(id: StaffRoleId): StaffProfile {
  return staffProfiles.find((profile) => profile.id === id) ?? staffProfiles[0]
}

export function defaultClassroomFor(id: StaffRoleId, override?: ClassroomId): ClassroomId {
  if (override) return override
  return staffById(id).classroomId
}
