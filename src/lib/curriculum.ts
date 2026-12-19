import themes from '../data/themes-52.json'
import { classroomById } from '../data/classrooms'
import { standardsFor } from '../data/standards'
import type { ClassroomId, DayPlan, Quarter, Season, ThemeWeek, WeekPlan } from '../data/types'

export const weeks = themes as ThemeWeek[]

const DAYS: DayPlan['day'][] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export function seasonForWeek(week: number): Season {
  if (week <= 13) return 'Spring'
  if (week <= 26) return 'Summer'
  if (week <= 39) return 'Fall'
  return 'Winter'
}

export function quarterForWeek(week: number): Quarter {
  if (week <= 13) return 'Q1'
  if (week <= 26) return 'Q2'
  if (week <= 39) return 'Q3'
  return 'Q4'
}

export function formatMonday(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function invitationFor(
  band: ReturnType<typeof classroomById>['band'],
  focus: string,
  theme: string,
  dayIndex: number,
): string {
  const topic = `“${focus}”`
  const toddler = [
    `Point to today’s focus, ${topic}, say the words, and try it with a song.`,
    `Explore ${topic} with hands, songs, and a grown-up nearby.`,
    `Find ${topic} in a picture book and name one thing you see.`,
    `Move with today’s idea, ${topic}: clap, hop, or sway, then rest.`,
    `Take a simple drawing of ${topic} home to share at pickup.`,
  ]
  const young = [
    `Match two pictures for ${topic} and say the words out loud.`,
    `Act out ${topic} with a friend, then switch turns.`,
    `Sort pictures of ${topic} into two baskets.`,
    `Listen for ${topic} in today’s story and clap when you hear it.`,
    `Tell a grown-up one thing you remember about ${topic}.`,
  ]
  const preschool = [
    `Talk about ${topic}, then sort two examples on the table.`,
    `Count or compare objects that belong with ${topic} from the ${theme} basket.`,
    `Retell one detail about ${topic} from the read-aloud.`,
    `Build or pretend a scene about ${topic} in centers with a partner.`,
    `Draw ${topic} and dictate one word for the teacher to write.`,
  ]
  const prek = [
    `Investigate ${topic}, draw what you notice, and share one observation.`,
    `Ask a what or why question about ${topic} and test a simple idea.`,
    `Label a picture of ${topic} with beginning sounds or letters.`,
    `Work with a partner to sort examples of ${topic} by one attribute.`,
    `Record ${topic} on the class ${theme} chart and explain your choice.`,
  ]
  const kready = [
    `Explain ${topic} in a full sentence and compare two examples.`,
    `Measure, count, or sequence something related to ${topic}.`,
    `Write or dictate two facts about ${topic} in the ${theme} journal.`,
    `Read the picture page for ${topic} and retell the main idea.`,
    `Teach a friend one thing you learned about ${topic} this week.`,
  ]

  const lines =
    band === 'toddler' ? toddler : band === 'young' ? young : band === 'preschool' ? preschool : band === 'prek' ? prek : kready
  return lines[dayIndex] ?? lines[0]
}

function worksheetsFor(theme: string, classroomId: ClassroomId): string[] {
  const level =
    classroomId === 1
      ? 'Look and point'
      : classroomId === 2
        ? 'Match and name'
        : classroomId === 3
          ? 'Trace and tell'
          : classroomId === 4
            ? 'Draw and label'
            : 'Write and explain'

  return [
    `${level}: ${theme} picture page`,
    `${theme} vocabulary card`,
    `Monday–Friday ${theme} journal`,
    `Family take-home: tonight’s 2-minute prompt`,
  ]
}

function homeActivity(theme: string, fridayFocus: string, verse: string): string {
  return `Tonight, spend two quiet minutes with ${theme}. Ask your child to tell you about “${fridayFocus}.” Then say the verse together: ${verse}`
}

export function planFor(weekNumber: number, classroomId: ClassroomId): WeekPlan {
  const week = weeks.find((item) => item.week === weekNumber) ?? weeks[0]
  const classroom = classroomById(classroomId)
  const days = DAYS.map((day, index) => {
    const focus = week.focus[index] ?? week.theme
    return {
      day,
      focus,
      invitation: invitationFor(classroom.band, focus, week.theme, index),
    }
  })

  return {
    week,
    classroom,
    season: seasonForWeek(week.week),
    quarter: quarterForWeek(week.week),
    days,
    standards: standardsFor(classroom, week.week),
    worksheets: worksheetsFor(week.theme, classroom.id),
    homeActivity: homeActivity(week.theme, week.focus[4] ?? week.theme, week.verse),
  }
}

export function matchesQuery(week: ThemeWeek, query: string): boolean {
  if (!query.trim()) return true
  const haystack = [week.theme, week.verse, week.emoji, ...week.focus, `week ${week.week}`]
    .join(' ')
    .toLowerCase()
  return haystack.includes(query.trim().toLowerCase())
}
