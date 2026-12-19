import type { Child } from './types'

export const children: Child[] = [
  { id: 'lily', name: 'Lily Harper', firstName: 'Lily', classroomId: 1, avatar: 'mini-sprout.jpg', sproutPoints: 42 },
  { id: 'emma', name: 'Emma Cole', firstName: 'Emma', classroomId: 1, avatar: 'mini-bunny.jpg', sproutPoints: 36 },
  { id: 'jonah', name: 'Jonah Brooks', firstName: 'Jonah', classroomId: 2, avatar: 'mini-raincoat.jpg', sproutPoints: 58 },
  { id: 'caleb', name: 'Caleb Nguyen', firstName: 'Caleb', classroomId: 2, avatar: 'mini-fox.jpg', sproutPoints: 51 },
  { id: 'ava', name: 'Ava Morales', firstName: 'Ava', classroomId: 3, avatar: 'mini-bunny.jpg', sproutPoints: 74 },
  { id: 'mia', name: 'Mia Patel', firstName: 'Mia', classroomId: 3, avatar: 'mini-sprout.jpg', sproutPoints: 69 },
  { id: 'mateo', name: 'Mateo Ruiz', firstName: 'Mateo', classroomId: 4, avatar: 'mini-fox.jpg', sproutPoints: 88 },
  { id: 'eli', name: 'Eli Warren', firstName: 'Eli', classroomId: 4, avatar: 'mini-bear.jpg', sproutPoints: 81 },
  { id: 'noah', name: 'Noah Ellis', firstName: 'Noah', classroomId: 5, avatar: 'mini-bear.jpg', sproutPoints: 96 },
  { id: 'grace', name: 'Grace Kim', firstName: 'Grace', classroomId: 5, avatar: 'mini-raincoat.jpg', sproutPoints: 91 },
]

export const featuredChild = children.find((child) => child.id === 'ava') ?? children[0]

export const subjects = ['Language', 'Math', 'Science', 'Art', 'Faith'] as const
