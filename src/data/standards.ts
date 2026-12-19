import type { Classroom, StandardTag } from './types'

const toddler: StandardTag[] = [
  { code: 'AL.13-24.2', label: 'Self-select play to follow curiosity' },
  { code: 'LE.13-24.1', label: 'Understand familiar words and gestures' },
  { code: 'S.13-24.1', label: 'Explore the natural world with senses' },
  { code: 'SE.13-24.1', label: 'Show preferences, likes, and dislikes' },
]

const young: StandardTag[] = [
  { code: 'AL.25-36.2', label: 'Pretend and imaginative play' },
  { code: 'LE.25-36.1', label: 'Follow simple directions and story ideas' },
  { code: 'MA.25-36.1', label: 'Notice more, less, and same' },
  { code: 'S.25-36.1', label: 'Ask simple questions about living things' },
]

const preschool: StandardTag[] = [
  { code: 'AL.37-48.1', label: 'Play alone or with others for longer stretches' },
  { code: 'LE.37-48.1', label: 'Listen with interest to stories and songs' },
  { code: 'MA.37-48.2', label: 'Count objects with one-to-one matching' },
  { code: 'S.37-48.1', label: 'Observe and describe plants and animals' },
]

const prek: StandardTag[] = [
  { code: 'PK.AL.CR.2', label: 'Self-select play and imaginative investigation' },
  { code: 'PK.RL.KID.1', label: 'Ask and answer questions about a story' },
  { code: 'PK.MD.C.4', label: 'Sort a collection by given categories' },
  { code: 'PK.SL.PKI.4', label: 'Describe familiar people, places, and events' },
]

const kready: StandardTag[] = [
  { code: 'PK.AL.CT.8', label: 'Ask what, how, why, and what if' },
  { code: 'PK.W.TTP.2', label: 'Draw, dictate, or write to explain a topic' },
  { code: 'PK.MD.A.2', label: 'Compare length, weight, and size in words' },
  { code: 'PK.RI.KID.2', label: 'Retell a main topic and key details' },
]

export function standardsFor(classroom: Classroom, weekNumber: number): StandardTag[] {
  const pool =
    classroom.band === 'toddler'
      ? toddler
      : classroom.band === 'young'
        ? young
        : classroom.band === 'preschool'
          ? preschool
          : classroom.band === 'prek'
            ? prek
            : kready

  const start = weekNumber % pool.length
  return [pool[start], pool[(start + 1) % pool.length], pool[(start + 2) % pool.length]]
}
