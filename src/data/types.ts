export type AvatarFile =
  | 'mini-bear.jpg'
  | 'mini-bunny.jpg'
  | 'mini-fox.jpg'
  | 'mini-raincoat.jpg'
  | 'mini-sprout.jpg'

export type ClassroomId = 1 | 2 | 3 | 4 | 5

export type Season = 'Spring' | 'Summer' | 'Fall' | 'Winter'

export type Quarter = 'Q1' | 'Q2' | 'Q3' | 'Q4'

export type ThemeWeek = {
  week: number
  monday: string
  theme: string
  emoji: string
  icon: string
  verse: string
  focus: string[]
}

export type Classroom = {
  id: ClassroomId
  label: string
  ages: string
  band: 'toddler' | 'young' | 'preschool' | 'prek' | 'kready'
}

export type Child = {
  id: string
  name: string
  firstName: string
  classroomId: ClassroomId
  avatar: AvatarFile
  sproutPoints: number
}

export type StandardTag = {
  code: string
  label: string
}

export type DayPlan = {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday'
  focus: string
  invitation: string
}

export type WeekPlan = {
  week: ThemeWeek
  classroom: Classroom
  season: Season
  quarter: Quarter
  days: DayPlan[]
  standards: StandardTag[]
  worksheets: string[]
  homeActivity: string
}

export type Subject = 'Language' | 'Math' | 'Science' | 'Art' | 'Faith'
