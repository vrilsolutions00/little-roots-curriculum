import type { Child, Subject } from './types'

export const children: Child[] = [
  { id: 'barnaby', name: 'Barnaby Pickles', firstName: 'Barnaby', classroomId: 1, avatar: 'mini-sprout.jpg', sproutPoints: 28, ring: '#c4a574' },
  { id: 'waffles', name: 'Waffles McGee', firstName: 'Waffles', classroomId: 1, avatar: 'mini-bear.jpg', sproutPoints: 22, ring: '#d4a5a5' },
  { id: 'noodle', name: 'Noodle Brooks', firstName: 'Noodle', classroomId: 1, avatar: 'mini-bunny.jpg', sproutPoints: 31, ring: '#8fa58a' },
  { id: 'pippa', name: 'Pippa Sprout', firstName: 'Pippa', classroomId: 1, avatar: 'mini-fox.jpg', sproutPoints: 19, ring: '#a5b8d4' },
  { id: 'ziggy', name: 'Ziggy Toast', firstName: 'Ziggy', classroomId: 1, avatar: 'mini-raincoat.jpg', sproutPoints: 25, ring: '#c9b6d9' },
  { id: 'mochi', name: 'Mochi Vance', firstName: 'Mochi', classroomId: 1, avatar: 'mini-sprout.jpg', sproutPoints: 34, ring: '#e0c36a' },
  { id: 'biscuit', name: 'Biscuit Holloway', firstName: 'Biscuit', classroomId: 2, avatar: 'mini-bear.jpg', sproutPoints: 41, ring: '#c4a574' },
  { id: 'tater', name: 'Tater Tot Ellis', firstName: 'Tater Tot', classroomId: 2, avatar: 'mini-bunny.jpg', sproutPoints: 37, ring: '#d4a5a5' },
  { id: 'puddle', name: 'Puddle Jenkins', firstName: 'Puddle', classroomId: 2, avatar: 'mini-fox.jpg', sproutPoints: 44, ring: '#8fa58a' },
  { id: 'sproutster', name: 'Sproutster Cole', firstName: 'Sproutster', classroomId: 2, avatar: 'mini-raincoat.jpg', sproutPoints: 39, ring: '#a5b8d4' },
  { id: 'muffin', name: 'Muffin Delgado', firstName: 'Muffin', classroomId: 2, avatar: 'mini-sprout.jpg', sproutPoints: 46, ring: '#c9b6d9' },
  { id: 'beans', name: 'Beans Callahan', firstName: 'Beans', classroomId: 2, avatar: 'mini-bear.jpg', sproutPoints: 33, ring: '#e0c36a' },
  { id: 'giggles', name: 'Giggles Patel', firstName: 'Giggles', classroomId: 3, avatar: 'mini-bunny.jpg', sproutPoints: 58, ring: '#c4a574' },
  { id: 'sunny', name: 'Sunny Crumb', firstName: 'Sunny', classroomId: 3, avatar: 'mini-fox.jpg', sproutPoints: 62, ring: '#d4a5a5' },
  { id: 'boop', name: 'Boop Henderson', firstName: 'Boop', classroomId: 3, avatar: 'mini-raincoat.jpg', sproutPoints: 55, ring: '#8fa58a' },
  { id: 'dumpling', name: 'Dumpling Cho', firstName: 'Dumpling', classroomId: 3, avatar: 'mini-sprout.jpg', sproutPoints: 67, ring: '#a5b8d4' },
  { id: 'crayon', name: 'Crayon Whitaker', firstName: 'Crayon', classroomId: 3, avatar: 'mini-bear.jpg', sproutPoints: 51, ring: '#c9b6d9' },
  { id: 'jellybean', name: 'Jellybean Ortiz', firstName: 'Jellybean', classroomId: 3, avatar: 'mini-bunny.jpg', sproutPoints: 64, ring: '#e0c36a' },
  { id: 'nugget', name: 'Nugget Alvarez', firstName: 'Nugget', classroomId: 4, avatar: 'mini-fox.jpg', sproutPoints: 73, ring: '#c4a574' },
  { id: 'pebble', name: 'Pebble Singh', firstName: 'Pebble', classroomId: 4, avatar: 'mini-raincoat.jpg', sproutPoints: 79, ring: '#d4a5a5' },
  { id: 'cookie', name: 'Cookie Marlowe', firstName: 'Cookie', classroomId: 4, avatar: 'mini-sprout.jpg', sproutPoints: 81, ring: '#8fa58a' },
  { id: 'twinkle', name: 'Twinkle Abbott', firstName: 'Twinkle', classroomId: 4, avatar: 'mini-bear.jpg', sproutPoints: 70, ring: '#a5b8d4' },
  { id: 'maple', name: 'Maple Quinn', firstName: 'Maple', classroomId: 4, avatar: 'mini-bunny.jpg', sproutPoints: 76, ring: '#c9b6d9' },
  { id: 'button', name: 'Button Hayes', firstName: 'Button', classroomId: 5, avatar: 'mini-fox.jpg', sproutPoints: 88, ring: '#c4a574' },
  { id: 'clover', name: 'Clover Bennett', firstName: 'Clover', classroomId: 5, avatar: 'mini-raincoat.jpg', sproutPoints: 92, ring: '#d4a5a5' },
  { id: 'pancake', name: 'Pancake Rivera', firstName: 'Pancake', classroomId: 5, avatar: 'mini-sprout.jpg', sproutPoints: 85, ring: '#8fa58a' },
  { id: 'acorn', name: 'Acorn Walsh', firstName: 'Acorn', classroomId: 5, avatar: 'mini-bear.jpg', sproutPoints: 97, ring: '#a5b8d4' },
  { id: 'pickle', name: 'Pickle Day', firstName: 'Pickle', classroomId: 5, avatar: 'mini-bunny.jpg', sproutPoints: 90, ring: '#c9b6d9' },
]

export const featuredChild = children.find((child) => child.id === 'barnaby') ?? children[0]

export const subjects: Subject[] = ['Literacy', 'Math', 'Art', 'Fine Motor']

export function childById(id: string): Child {
  return children.find((child) => child.id === id) ?? children[0]
}
