import type { Classroom } from './types'

export const classrooms: Classroom[] = [
  { id: 1, label: 'Classroom 1', ages: 'Age 2', band: 'toddler' },
  { id: 2, label: 'Classroom 2', ages: 'Ages 2–3', band: 'young' },
  { id: 3, label: 'Classroom 3', ages: 'Age 3', band: 'preschool' },
  { id: 4, label: 'Classroom 4', ages: 'Age 4', band: 'prek' },
  { id: 5, label: 'Classroom 5', ages: 'Ages 5–6', band: 'kready' },
]

export function classroomById(id: number): Classroom {
  return classrooms.find((room) => room.id === id) ?? classrooms[0]
}
