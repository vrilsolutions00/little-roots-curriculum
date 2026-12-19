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
  ring: string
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

export type Subject = 'Literacy' | 'Math' | 'Art' | 'Fine Motor'

export type Presence = 'not-yet-in' | 'homeroom' | 'in-classroom' | 'picked-up'

export type StaffRoleId =
  | 'teacher-1'
  | 'teacher-2'
  | 'teacher-3'
  | 'teacher-4'
  | 'teacher-5'
  | 'director'

export type ScopePreset = 'full-roster' | 'my-classroom'

export type StaffProfile = {
  id: StaffRoleId
  label: string
  title: string
  classroomId: ClassroomId
  isDirector: boolean
}

export type StaffPreset = {
  teacherId: StaffRoleId
  classroomId: ClassroomId
  scope: ScopePreset
  expiresAt: number
}

export type StaffView = 'today' | 'qr' | 'curriculum' | 'settings'

export type PortalRoute =
  | { portal: 'staff'; view: StaffView }
  | { portal: 'parent' }

export type RosterChild = Child & {
  presence: Presence
  assigned: ClassroomId
}
