import { standardsFor } from './standards'
import type { Classroom, ClassroomId, StandardTag, ThemeWeek } from './types'

export type ParentInsight = {
  intro: string
  milestones: [string, string, string]
  standards: StandardTag[]
  videoPairing: [string, string, string]
}

const weekOneStandards: Record<ClassroomId, StandardTag[]> = {
  1: [
    { code: 'LE.13-24.1', label: 'Respond to familiar words, pictures, and sounds' },
    { code: 'MA.13-24.1', label: 'Explore basic shapes, sizes, and quantity with hands' },
    { code: 'S.13-24.1', label: 'Explore the natural world through sensory play' },
  ],
  2: [
    { code: 'LE.25-36.2', label: 'Match spoken words to pictures and practice pre-writing strokes' },
    { code: 'MA.25-36.2', label: 'Count small sets (1–3) and trace simple shapes' },
    { code: 'S.25-36.1', label: 'Notice and compare living things in nature' },
  ],
  3: [
    { code: 'LE.37-48.3', label: 'Recognize letter shapes and hear beginning speech sounds' },
    { code: 'MA.37-48.2', label: 'Count objects 1–5 with one-to-one matching and AB patterns' },
    { code: 'S.37-48.1', label: 'Observe, sort, and describe plants and animals' },
  ],
  4: [
    { code: 'PK.FL.PA.2', label: 'Isolate beginning sounds and form upper/lowercase letters' },
    { code: 'PK.CC.B.4', label: 'Represent quantities 1–10 on ten-frames and compare lengths' },
    { code: 'PK.RL.KID.2', label: 'Retell a sequence of events using First, Next, and Then' },
  ],
  5: [
    { code: 'K.FL.PWR.3', label: 'Decode CVC words, read short passages, and write a sentence' },
    { code: 'K.OA.A.1', label: 'Represent and solve addition and subtraction within 10' },
    { code: 'K.W.TTP.2', label: 'Observe, label a diagram, and write an informative sentence' },
  ],
}

const weekOneInsights: Record<ClassroomId, Omit<ParentInsight, 'intro' | 'standards'>> = {
  1: {
    milestones: [
      'Practiced big-grip dot-dauber control and downward crayon strokes.',
      'Spotted green versus brown in the garden pictures.',
      'Counted 1 and 2 seeds together, with a grown-up nearby.',
    ],
    videoPairing: [
      'When the seed appears, point and say “Seed!” together.',
      'During roots and sprouts, curl small, then stretch tall like a sprout.',
      'After the episode, dab or sticker the Classroom 1 seed page with a big grip.',
    ],
  },
  2: {
    milestones: [
      'Practiced big versus little comparisons in the garden pictures.',
      'Traced vertical pre-writing strokes and matched Seed, Root, and Sprout words.',
      'Counted 1–3 seeds, pots, or garden pictures.',
    ],
    videoPairing: [
      'Pause on the seed, root, and sprout and match each picture to its word.',
      'Trace a tall line in the air while the sprout grows up.',
      'Count 1–3 garden things from the episode, then look at this week’s match page.',
    ],
  },
  3: {
    milestones: [
      'Practiced beginning /s/ and /r/ sounds and uppercase S and R tracing.',
      'Finished garden AB patterns and counted 1–5.',
      'Put garden pictures in a 4-step sequence.',
    ],
    videoPairing: [
      'Listen for /s/ in Seed and Sun, then /r/ in Root.',
      'Trace S and R in the air after the letter moments.',
      'Retell the 4 garden steps, then glance at this week’s pattern and sequence pages.',
    ],
  },
  4: {
    milestones: [
      'Practiced beginning letter sounds and uppercase and lowercase Ss and Rr.',
      'Used ten-frames 1–10 and compared sprout heights.',
      'Retold the Seeds & Sprouts story with First, Next, and Then.',
    ],
    videoPairing: [
      'Name the beginning sound in Seed and Root after the episode.',
      'Compare two sprout heights with your hands, then talk about the ten-frame page.',
      'Retell the planting story in order, just like this week’s discovery page.',
    ],
  },
  5: {
    milestones: [
      'Practiced CVC word decoding: pot, sun, mud, and bug.',
      'Read a short garden passage and answered two gentle questions.',
      'Added and subtracted within 10, then wrote two journal sentences.',
    ],
    videoPairing: [
      'Tap and blend pot, sun, and mud after the planting scene.',
      'Ask what Sam put in the pot, and what helped the seed grow.',
      'Invite two journal sentences, matching this week’s Classroom 5 pages.',
    ],
  },
}

function fallbackMilestones(classroom: Classroom, week: ThemeWeek): [string, string, string] {
  const theme = week.theme
  const first = week.focus[0] ?? theme
  const last = week.focus[4] ?? theme

  if (classroom.id === 1) {
    return [
      `Explored ${theme.toLowerCase()} with hands, songs, and a grown-up nearby.`,
      `Practiced big-grip marks while noticing “${first}.”`,
      `Counted a few ${theme.toLowerCase()} pictures together.`,
    ]
  }
  if (classroom.id === 2) {
    return [
      `Matched pictures and words from ${theme}.`,
      `Traced simple pre-writing strokes connected to “${first}.”`,
      `Counted small sets of 1–3 while talking about “${last}.”`,
    ]
  }
  if (classroom.id === 3) {
    return [
      `Listened for beginning sounds in ${theme} words.`,
      `Traced this week’s letters and counted 1–5.`,
      `Finished a simple pattern and sequenced “${last}.”`,
    ]
  }
  if (classroom.id === 4) {
    return [
      `Practiced beginning letter sounds from ${theme}.`,
      `Used ten-frames and compared sizes from the week’s pictures.`,
      `Retold the ${theme} story with First, Next, and Then.`,
    ]
  }
  return [
    `Decoded short ${theme} words and read a brief passage.`,
    `Solved addition and subtraction within 10.`,
    `Wrote two journal sentences about “${last}.”`,
  ]
}

function fallbackPairing(classroom: Classroom, week: ThemeWeek): [string, string, string] {
  const theme = week.theme
  if (classroom.id === 1) {
    return [
      `Watch the ${theme} episode together and name one picture you see.`,
      'Move with the story: stretch, sway, or clap once.',
      'Afterward, look at this week’s Classroom 1 picture page and say one word.',
    ]
  }
  if (classroom.id === 2) {
    return [
      `Match one ${theme} picture from the episode to a spoken word.`,
      'Trace a simple line in the air with the story.',
      'Count 1–3 things you noticed, then peek at this week’s match page.',
    ]
  }
  if (classroom.id === 3) {
    return [
      `Listen for a beginning sound from ${theme}.`,
      'Trace this week’s letter in the air after the episode.',
      'Retell three moments, then look at this week’s pattern page.',
    ]
  }
  if (classroom.id === 4) {
    return [
      `Name a beginning sound from the ${theme} episode.`,
      'Compare two things you saw, taller or shorter, more or fewer.',
      'Retell the story with First, Next, and Then.',
    ]
  }
  return [
    `Find two short ${theme} words from the episode and blend them.`,
    'Ask one gentle question about what happened.',
    'Write or dictate two sentences, matching this week’s Classroom 5 pages.',
  ]
}

export function insightFor(classroom: Classroom, week: ThemeWeek, firstName: string): ParentInsight {
  const curated = week.week === 1 && week.theme === 'Seeds & Sprouts' ? weekOneInsights[classroom.id] : null
  const milestones = curated?.milestones ?? fallbackMilestones(classroom, week)
  const videoPairing = curated?.videoPairing ?? fallbackPairing(classroom, week)

  return {
    intro: `${firstName}’s class spent the week with ${week.theme}. Here is a gentle Friday look at the growing they practiced — nothing to catch up on at home.`,
    milestones,
    standards: week.week === 1 ? weekOneStandards[classroom.id] : standardsFor(classroom, week.week),
    videoPairing,
  }
}
