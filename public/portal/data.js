// ============================================================================
// Little Roots OS — Complete Structured Demo Dataset
// 5 Classrooms · 16 Demo Students · Exact TN DHS Ratios · 7 Video Tie-Ins
// Publishable Research Schema (research-schema.json v1.0.0) · Marketing Copy
// ============================================================================

window.LR_DATA = {
  brandPresets: {
    littleroots: {
      id: "littleroots",
      name: "Little Roots Academy",
      tagline: "Rooted Inside & Out · White House, TN",
      initials: "LR",
      accent: "#2D6A4F"
    },
    oakridge: {
      id: "oakridge",
      name: "Oakridge Early Learning",
      tagline: "Modern Nature-Forward Preschool",
      initials: "OE",
      accent: "#1E40AF"
    }
  },

  customSwatches: [
    { name: "Forest", hex: "#2D6A4F" },
    { name: "Indigo", hex: "#3B5BDB" },
    { name: "Terracotta", hex: "#B4533C" },
    { name: "Plum", hex: "#6D28D9" },
    { name: "Teal", hex: "#0F766E" }
  ],

  demoAccounts: [
    {
      email: "director@littleroots.demo",
      pass: "roots2026",
      role: "admin",
      name: "Teri Huff",
      title: "Academy Director",
      badge: "All 5 Rooms · 16 Students"
    },
    {
      email: "ms.claire@littleroots.demo",
      pass: "roots2026",
      role: "teacher",
      classroomId: "C4",
      name: "Ms. Claire Vance",
      title: "Lead Teacher · C4 Pre-K",
      badge: "C4 + Floater + Offline"
    },
    {
      email: "sarah.chen@family.demo",
      pass: "roots2026",
      role: "parent",
      childId: "s-maya",
      childIds: ["s-maya", "s-noah"],
      name: "Sarah Chen",
      title: "Parent · Maya Chen (Age 4, C4)",
      badge: "Growth Trends · Pre-K"
    },
    {
      email: "david.brooks@family.demo",
      pass: "roots2026",
      role: "parent",
      childId: "s-leo",
      childIds: ["s-leo"],
      name: "David Brooks",
      title: "Parent · Leo Brooks (Age 3, C3)",
      badge: "Age-3 Differentiated View"
    }
  ],

  marketing: {
    headline: "More than a daycare. Rooted Inside & Out.",
    subheadline: "A modern, science-driven early learning academy where children build calm, focus, and real-world curiosity—and families see visible growth every day through Rooted Progress™.",
    pillars: [
      {
        title: "Rooted Inside & Out",
        desc: "Outdoor discovery, hands-on sensory play, and gentle body awareness woven into age-tailored learning."
      },
      {
        title: "Rooted Progress™ You Can See",
        desc: "Go beyond diaper logs. View real completed classroom work paired with TN-ELDS developmental milestones."
      },
      {
        title: "2-Minute Tonight at Home",
        desc: "Screen-free kitchen-table prompts and printable activities that connect school to home every evening."
      },
      {
        title: "Teachers With Kids, Not Paperwork",
        desc: "Sub-3-second care logging and effortless end-of-day portfolios keep teachers present on the rug."
      }
    ],
    b2bHooks: [
      {
        title: "Show families the learning, under your own name.",
        desc: "Generic apps track bottles while hiding your curriculum. Showcase real student work, state-aligned milestones, and your own brand."
      },
      {
        title: "Built for how classrooms actually run.",
        desc: "Role-specific workspaces for directors, lead teachers, floaters, and parents—with TN ratio alerts and offline resilience."
      },
      {
        title: "Protect your curriculum while delighting families.",
        desc: "Share completed child work and 2-minute home sheets automatically without ever exposing blank lesson masters."
      }
    ]
  },

  campuses: {
    flagship: {
      id: "flagship",
      label: "White House Flagship",
      multiplier: 1,
      campusesCount: 1,
      enrolledTotal: 54,
      presentToday: 49,
      staffOnFloor: 9
    },
    enterprise: {
      id: "enterprise",
      label: "All 3 Campuses Rollup",
      multiplier: 3,
      campusesCount: 3,
      enrolledTotal: 162,
      presentToday: 148,
      staffOnFloor: 27
    }
  },

  classrooms: [
    {
      id: "C1",
      name: "Classroom 1 · Sprouts",
      ageLabel: "Age 2",
      teacher: "Ms. Hannah",
      teacherHash: "90d2541f29692fe1c6fd98072d1ee43c6b32c63ee760995505b8418d3926068f",
      tnRatioMax: 7,
      tnRatioLabel: "1:7 (TN DHS 2yr)",
      presentCount: 6,
      enrolledCount: 7,
      staffCount: 1,
      ritualCompleted: false,
      ritualTitle: "Warm Palms & Seed Stretch (30s)",
      ritualSteps: "Rub palms together for 5 seconds, press gently to cheeks, curl small like a seed, then stretch arms tall toward the window.",
      ritualBenefit: "Grounds tactile sensory systems before crayon or dot-dauber table work.",
      takeaways: [
        {
          domain: "Fine Motor",
          code: "TN-ELDS.PD.2.1",
          affected: "5 of 7 kids · 71%",
          title: "Palmar grasp stabilizing on big-grip daubers",
          action: "Use 60s vertical easel dotting before table sheets to strengthen wrist extension."
        },
        {
          domain: "Early Math",
          code: "TN-ELDS.M.2.1",
          affected: "6 of 7 kids · 86%",
          title: "Strong 2-choice color & big/small sorting",
          action: "Introduce 2-object seed vs. leaf trays during morning rug transitions."
        },
        {
          domain: "Sensory & SEL",
          code: "TN-ELDS.SE.2.2",
          affected: "4 of 7 kids · 57%",
          title: "Faster calm-down after tactile transitions",
          action: "Pair clean-up chime with 3 slow 'smell the sprout' breaths."
        }
      ],
      outliers: [
        {
          childId: "s-ezra",
          kind: "support",
          zScore: "-1.6 SD",
          note: "Prefers hand-over-hand on sticker peel; pre-lift sticker corners for 1 week."
        }
      ],
      coaching: {
        fidelity: 94,
        scaffoldingTrend: [38, 44, 51, 56, 62, 68],
        scaffoldingDelta: "+30% Independent",
        verifyLatency: "14 min",
        cohortVelocity: "+0.6 stage",
        cue: "Strong sensory transitions; model pre-lifted stickers for Ezra to boost solo starts."
      }
    },
    {
      id: "C2",
      name: "Classroom 2 · Seedlings",
      ageLabel: "Ages 2–3",
      teacher: "Ms. Brianna",
      teacherHash: "a1f9c22083de19b8c74e1029a8f1b0d5c9e3f4a120b7d8e9f0c1a2b3d4e5f601",
      tnRatioMax: 7,
      tnRatioLabel: "1:7 (TN DHS 2–3yr)",
      presentCount: 7,
      enrolledCount: 8,
      staffCount: 1,
      ritualCompleted: true,
      ritualTitle: "Raindrop Finger Tap (30s)",
      ritualSteps: "Tap thumb to each finger softly like spring raindrops on a leaf, then shake hands loose and take two slow belly breaths.",
      ritualBenefit: "Wakes up finger isolation right before pre-writing line tracing.",
      takeaways: [
        {
          domain: "Fine Motor",
          code: "TN-ELDS.PD.2.3",
          affected: "6 of 8 kids · 75%",
          title: "Vertical line tracing steady; curved loops emerging",
          action: "Trace big rainbow arches in sand trays for 2 minutes before paper work."
        },
        {
          domain: "Early Math",
          code: "TN-ELDS.M.2.2",
          affected: "7 of 8 kids · 88%",
          title: "1–3 touch-and-count accuracy jumping",
          action: "Tap real acorns 1-2-3 on table mats before circling the matching group."
        },
        {
          domain: "Literacy",
          code: "TN-ELDS.L.2.4",
          affected: "5 of 8 kids · 63%",
          title: "Picture-to-word naming strong on garden nouns",
          action: "Pause 3 seconds on picture cards so quieter speakers answer first."
        }
      ],
      outliers: [
        {
          childId: "s-chloe",
          kind: "stretch",
          zScore: "+1.6 SD",
          note: "Independently counting to 6; offer 1–5 matching strip during center time."
        }
      ],
      coaching: {
        fidelity: 96,
        scaffoldingTrend: [45, 50, 58, 63, 70, 74],
        scaffoldingDelta: "+29% Independent",
        verifyLatency: "11 min",
        cohortVelocity: "+0.7 stage",
        cue: "Consistent ritual rhythm; extend Chloe with C3 1–5 counting mats."
      }
    },
    {
      id: "C3",
      name: "Classroom 3 · Saplings",
      ageLabel: "Age 3",
      teacher: "Ms. Rachel",
      teacherHash: "f483c7d79b360efb619f0dfa5b174c31fa08def0e6aef1988075ec53c9902ed9",
      tnRatioMax: 9,
      tnRatioLabel: "1:9 (TN DHS 3yr)",
      presentCount: 9,
      enrolledCount: 10,
      staffCount: 1,
      ritualCompleted: true,
      ritualTitle: "Roots Down, Shoulders Soft (30s)",
      ritualSteps: "Plant both feet flat like deep oak roots, roll shoulders back twice, and hum one steady 'mmm' breath together.",
      ritualBenefit: "Anchors posture and seated attention for uppercase letter formation.",
      takeaways: [
        {
          domain: "Literacy",
          code: "TN-ELDS.L.3.4",
          affected: "7 of 10 kids · 70%",
          title: "Uppercase S & R starting cleanly from the top dot",
          action: "Keep the green top-start dot cue for 1 more week before fading to blank guides."
        },
        {
          domain: "Early Math",
          code: "TN-ELDS.M.3.2",
          affected: "8 of 10 kids · 80%",
          title: "AB patterns & 1–5 one-to-one tagging mastered",
          action: "Introduce AAB leaf-twig-twig pattern strips at morning table."
        },
        {
          domain: "Fine Motor",
          code: "TN-ELDS.PD.3.1",
          affected: "6 of 10 kids · 60%",
          title: "Tripod grip holding through 3+ minutes of work",
          action: "Use short broken golf crayons on Tuesday to reinforce natural finger pinch."
        }
      ],
      outliers: [
        {
          childId: "s-caleb",
          kind: "support",
          zScore: "-1.7 SD",
          note: "Reversing stroke start on curved letters; 90-second rainbow chalk warm-up."
        },
        {
          childId: "s-leo",
          kind: "stretch",
          zScore: "+1.5 SD",
          note: "Blending initial sounds early; add picture-to-letter sound sort."
        }
      ],
      coaching: {
        fidelity: 92,
        scaffoldingTrend: [52, 56, 61, 67, 73, 79],
        scaffoldingDelta: "+27% Independent",
        verifyLatency: "16 min",
        cohortVelocity: "+0.8 stage",
        cue: "Great top-down letter cues; short crayon grip prompt will lift fine-motor endurance."
      }
    },
    {
      id: "C4",
      name: "Classroom 4 · Oaks (Pre-K)",
      ageLabel: "Age 4 · Pre-K",
      teacher: "Ms. Claire",
      teacherHash: "3b71e9012cf490d81ab64c3e2098765f4321fedcba09876543210abcdef98765",
      tnRatioMax: 13,
      tnRatioLabel: "1:13 (TN DHS 4yr)",
      presentCount: 12,
      enrolledCount: 13,
      staffCount: 1,
      ritualCompleted: false,
      ritualTitle: "4-Count Box Breath & Palm Press (30s)",
      ritualSteps: "Press palms together at heart level for 4 counts, inhale 4, hold 2, exhale 4 like wind through tall oak leaves.",
      ritualBenefit: "Builds proprioceptive focus and calm before ten-frame math & phonics.",
      takeaways: [
        {
          domain: "Literacy",
          code: "TN-ELDS.PK.FL.PC.1",
          affected: "9 of 12 kids · 75%",
          title: "Beginning sounds (/s/, /m/, /r/) rock-solid; lowercase tail drops need cue",
          action: "Use 2-minute sky-grass-dirt line cues before daily handwriting block."
        },
        {
          domain: "Early Math",
          code: "TN-ELDS.PK.CC.B.4",
          affected: "10 of 12 kids · 83%",
          title: "Ten-frames 1–10 subitizing fast up to 7",
          action: "Flash 8–10 dot cards for 2 seconds during rug check-in to build instant grouping."
        },
        {
          domain: "Sensory & SEL",
          code: "TN-ELDS.PK.SE.3",
          affected: "11 of 12 kids · 92%",
          title: "Self-initiating calm breaths during partner turns",
          action: "Let a rotating student 'Root Leader' cue the 30-second afternoon reset."
        }
      ],
      outliers: [
        {
          childId: "s-liam",
          kind: "support",
          zScore: "-1.7 SD",
          note: "Losing 1:1 count past 6 on scattered sets; add line-up wooden tray for 5 days."
        },
        {
          childId: "s-maya",
          kind: "stretch",
          zScore: "+1.6 SD",
          note: "Ready for CVC blending (-at, -un); offer bonus mini-reader card at table."
        }
      ],
      coaching: {
        fidelity: 97,
        scaffoldingTrend: [58, 63, 69, 75, 81, 86],
        scaffoldingDelta: "+28% Independent",
        verifyLatency: "9 min",
        cohortVelocity: "+0.9 stage",
        cue: "Benchmark fidelity & fastest scan verification; share sky-grass-dirt cue with C3."
      }
    },
    {
      id: "C5",
      name: "Classroom 5 · Canopy (K)",
      ageLabel: "Ages 5–6 · K",
      teacher: "Mr. Daniel",
      teacherHash: "7c44b019e82f4a19d3e87c65b4a3210987654321fedcba9876543210abcdef12",
      tnRatioMax: 16,
      tnRatioLabel: "1:16 (TN DHS 5–6yr)",
      presentCount: 15,
      enrolledCount: 16,
      staffCount: 1,
      ritualCompleted: true,
      ritualTitle: "Cross-Crawl Focus Reset (30s)",
      ritualSteps: "Slow right-elbow to left-knee taps (6 reps), stand tall like a canopy tree, and finish with 2 quiet nasal breaths.",
      ritualBenefit: "Activates bilateral coordination prior to CVC decoding & sentence writing.",
      takeaways: [
        {
          domain: "Literacy",
          code: "TN-ELDS.K.FL.PWR.3",
          affected: "12 of 15 kids · 80%",
          title: "Short-a & short-u CVC blending fluent; medial /e/ vs /i/ needs contrast",
          action: "Run 2-minute minimal-pair sound swaps (pen/pin, bed/bid) on whiteboard."
        },
        {
          domain: "Early Math",
          code: "TN-ELDS.K.OA.A.1",
          affected: "13 of 15 kids · 87%",
          title: "Addition within 10 solid; missing-addend stories emerging",
          action: "Use 10-bead rekenreks to hide part of a group and ask 'how many hiding?'"
        },
        {
          domain: "Fine Motor",
          code: "TN-ELDS.K.W.1",
          affected: "11 of 15 kids · 73%",
          title: "Finger spacing between words improving on 5-word sentences",
          action: "Offer a popsicle-stick 'sprout spacer' for students writing fast."
        }
      ],
      outliers: [
        {
          childId: "s-lucas",
          kind: "support",
          zScore: "-1.6 SD",
          note: "Guessing CVC endings from first letter; tap all 3 sound boxes left-to-right."
        }
      ],
      coaching: {
        fidelity: 95,
        scaffoldingTrend: [64, 69, 73, 78, 84, 89],
        scaffoldingDelta: "+25% Independent",
        verifyLatency: "12 min",
        cohortVelocity: "+0.8 stage",
        cue: "High decoding momentum; brief medial-vowel drills will close the last phonics gap."
      }
    }
  ],

  students: [
    // C1 (Age 2)
    {
      id: "s-noah", name: "Noah Chen", age: "2y 3m", classroomId: "C1", avatar: "./assets/avatars/mini-bear.jpg",
      checkedIn: true, checkInTime: "7:51 AM", allergy: "None",
      parentName: "Sarah Chen",
      pickups: ["Sarah Chen (Mom)", "Kevin Chen (Dad)", "Aunt Mei Lin"],
      lastCare: "Meal · 11:40 AM",
      joyCount: 1,
      tuitionStatus: "Auto-Pay Active · Sibling Plan",
      stages: { literacy: 2, math: 2, motor: 2, sensory: 3 },
      careTimeline: [
        { time: "7:51 AM", type: "Check-In", note: "Arrived with big sister Maya; hugged Bear Mini badge." },
        { time: "9:15 AM", type: "Sensory Ritual", note: "Stretched tall like a seed during Warm Palms warm-up." },
        { time: "11:40 AM", type: "Lunch", note: "Ate soft peaches, turkey, and sipped full water cup." },
        { time: "12:25 PM", type: "Rest", note: "Settled smoothly on cot for afternoon nap." }
      ],
      trends6: {
        labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"],
        literacy: [1.3, 1.5, 1.7, 1.9, 2.1, 2.3],
        math:     [1.4, 1.6, 1.8, 2.0, 2.2, 2.4],
        motor:    [1.2, 1.4, 1.7, 1.9, 2.1, 2.3],
        sensory:  [1.8, 2.1, 2.4, 2.6, 2.9, 3.1],
        milestones: [
          { wk: "Wk 1", domain: "Fine Motor", text: "Week 1: Explored big-grip dot daubers with hand guidance." },
          { wk: "Wk 3", domain: "Early Math", text: "Week 3: Matched big vs. small garden leaves with 2 choices." },
          { wk: "Wk 5", domain: "Sensory & Calm", text: "Week 5: Used 3 gentle 'smell the sprout' breaths at clean-up." },
          { wk: "Wk 6", domain: "Literacy", text: "Week 6: Pointed to and named 4 garden picture words at circle time." }
        ]
      },
      trends12: {
        labels: ["W1","W2","W3","W4","W5","W6","W7","W8","W9","W10","W11","W12"],
        literacy: [1.0,1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.9,2.0,2.2,2.3],
        math:     [1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,2.0,2.1,2.3,2.4],
        motor:    [1.0,1.1,1.1,1.2,1.3,1.4,1.6,1.7,1.9,2.0,2.2,2.3],
        sensory:  [1.3,1.4,1.5,1.6,1.8,2.0,2.2,2.4,2.6,2.8,3.0,3.1]
      },
      thenNow: {
        thenLabel: "6 Weeks Ago · Week 1",
        thenCaption: "Wide whole-arm dauber taps, needed gentle hand cue to aim near circles.",
        nowLabel: "This Week · Week 6",
        nowCaption: "Steady two-hand paper hold, landing big green dots right inside the sprout circles!"
      },
      completedWork: [
        {
          id: "cw-noah-1",
          date: "Today · 10:35 AM",
          subject: "Sensory & Shapes",
          title: "Seeds & Sprouts — Big-Grip Dot Dauber Match",
          tnCode: "Early Math · Sorting",
          support: "Light Prompt",
          skills: ["Matched big & small seeds", "Steady palmar dauber grip", "Stayed engaged for full activity"],
          teacherNote: "Noah beamed every time a green dot landed inside a sprout circle!"
        }
      ],
      tonightAtHome: {
        title: "2-Minute Floor Play: Big & Small",
        prompt: "Hold up one big spoon and one baby spoon at dinner and let Noah tap which one is 'big' and which one is 'little.'",
        rootedMoment: "Rub warm palms together before pajamas and stretch arms high like a growing sprout."
      }
    },
    {
      id: "s-lily", name: "Lily Patel", age: "2y 5m", classroomId: "C1", avatar: "./assets/avatars/mini-bunny.jpg",
      checkedIn: true, checkInTime: "8:08 AM", allergy: "Dairy-Free",
      pickups: ["Priya Patel (Mom)", "Dev Patel (Dad)"],
      lastCare: "Nap · 12:30 PM",
      stages: { literacy: 2, math: 3, motor: 2, sensory: 2 }
    },
    {
      id: "s-ezra", name: "Ezra Kim", age: "2y 1m", classroomId: "C1", avatar: "./assets/avatars/mini-sprout.jpg",
      checkedIn: true, checkInTime: "8:15 AM", allergy: "None",
      pickups: ["Grace Kim (Mom)", "Daniel Kim (Dad)"],
      lastCare: "Joy · 10:20 AM",
      stages: { literacy: 1, math: 2, motor: 1, sensory: 2 }
    },
    // C2 (Ages 2-3)
    {
      id: "s-owen", name: "Owen Miller", age: "2y 9m", classroomId: "C2", avatar: "./assets/avatars/mini-raincoat.jpg",
      checkedIn: true, checkInTime: "7:48 AM", allergy: "Peanut Allergy (EpiPen)",
      pickups: ["Hannah Miller (Mom)", "Josh Miller (Dad)"],
      lastCare: "Meal · 11:45 AM",
      stages: { literacy: 2, math: 2, motor: 2, sensory: 3 }
    },
    {
      id: "s-chloe", name: "Chloe Bennett", age: "2y 11m", classroomId: "C2", avatar: "./assets/avatars/mini-fox.jpg",
      checkedIn: true, checkInTime: "8:02 AM", allergy: "None",
      pickups: ["Megan Bennett (Mom)", "Luke Bennett (Dad)"],
      lastCare: "Joy · 10:50 AM",
      stages: { literacy: 3, math: 4, motor: 3, sensory: 3 }
    },
    {
      id: "s-mateo", name: "Mateo Cruz", age: "2y 8m", classroomId: "C2", avatar: "./assets/avatars/mini-bear.jpg",
      checkedIn: true, checkInTime: "8:22 AM", allergy: "None",
      pickups: ["Sofia Cruz (Mom)", "Diego Cruz (Dad)"],
      lastCare: "Potty · 11:10 AM",
      stages: { literacy: 2, math: 2, motor: 2, sensory: 2 }
    },
    // C3 (Age 3) — Leo Brooks is Demo Parent #2!
    {
      id: "s-leo", name: "Leo Brooks", age: "3y 6m", classroomId: "C3", avatar: "./assets/avatars/mini-bear.jpg",
      checkedIn: true, checkInTime: "7:58 AM", allergy: "None",
      parentName: "David Brooks",
      pickups: ["David Brooks (Dad)", "Rachel Brooks (Mom)", "Nana Kay Brooks"],
      lastCare: "Joy · 11:15 AM",
      tuitionStatus: "Auto-Pay Active · $245/wk",
      stages: { literacy: 3, math: 3, motor: 3, sensory: 4 },
      careTimeline: [
        { time: "7:58 AM", type: "Check-In", note: "Arrived excited with rain boots; greeted Ms. Rachel." },
        { time: "9:20 AM", type: "Sensory Ritual", note: "Led 'Roots Down' breathing before letter work." },
        { time: "11:15 AM", type: "Joyful Moment", note: "Matched all 4 garden picture cards to starting sounds!" },
        { time: "11:50 AM", type: "Lunch", note: "Ate 100% turkey roll-ups, apple slices, and water." },
        { time: "12:45 PM", type: "Rest", note: "Asleep within 8 minutes; woke refreshed at 2:05 PM." }
      ],
      trends6: {
        labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"],
        literacy: [1.7, 2.0, 2.3, 2.6, 2.9, 3.2],
        math:     [1.9, 2.2, 2.4, 2.7, 3.0, 3.2],
        motor:    [1.5, 1.8, 2.1, 2.3, 2.6, 2.9],
        sensory:  [2.2, 2.5, 2.9, 3.2, 3.5, 3.8],
        milestones: [
          { wk: "Wk 1", domain: "Fine Motor", text: "Week 1: Used fist grasp on thick crayons; needed hand-over-hand start." },
          { wk: "Wk 3", domain: "Literacy", text: "Week 3: Began starting uppercase S & R cleanly from the top dot." },
          { wk: "Wk 4", domain: "Early Math", text: "Week 4: Counted 1–5 garden seeds with zero double-tapping." },
          { wk: "Wk 6", domain: "Sensory & Inner Calm", text: "Week 6: Independently used 3 deep breaths during partner turn-taking." }
        ]
      },
      trends12: {
        labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"],
        literacy: [1.2, 1.4, 1.6, 1.7, 1.9, 2.0, 2.2, 2.3, 2.5, 2.7, 3.0, 3.2],
        math:     [1.3, 1.5, 1.7, 1.9, 2.1, 2.2, 2.4, 2.5, 2.7, 2.9, 3.1, 3.2],
        motor:    [1.1, 1.2, 1.4, 1.5, 1.7, 1.8, 2.0, 2.1, 2.3, 2.5, 2.7, 2.9],
        sensory:  [1.6, 1.8, 2.0, 2.2, 2.4, 2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8]
      },
      thenNow: {
        thenLabel: "6 Weeks Ago · Week 1",
        thenCaption: "Wide shaky strokes, needed light hand guidance to stay on the curved seed path.",
        nowLabel: "This Week · Week 6",
        nowCaption: "Steady tripod hold, clean top-down uppercase S & R starts with zero prompts."
      },
      completedWork: [
        {
          id: "cw-leo-1",
          date: "Today · 1:45 PM",
          subject: "Literacy",
          title: "Seeds & Sprouts — Uppercase S & Sound Match",
          tnCode: "TN-ELDS.L.3.4",
          support: "Independent",
          skills: ["Top-down stroke start on S", "4/4 garden sound matches", "Steady tripod crayon hold"],
          teacherNote: "Leo spotted the /s/ sound in 'sprout' and 'sun' right away and stayed locked in for the whole sheet!"
        }
      ],
      tonightAtHome: {
        title: "2-Minute Kitchen Table: Sound Hunt",
        prompt: "Point to 3 things on the dinner table (spoon, salt, strawberry) and stretch the first sound together: 'Sss-spoon!'",
        rootedMoment: "Try 3 'Roots Down' deep breaths before brushing teeth tonight—feet flat on the floor like an oak tree."
      }
    },
    {
      id: "s-ava", name: "Ava Thompson", age: "3y 4m", classroomId: "C3", avatar: "./assets/avatars/mini-bunny.jpg",
      checkedIn: true, checkInTime: "8:10 AM", allergy: "Egg Sensitivity",
      pickups: ["Claire Thompson (Mom)", "Ryan Thompson (Dad)"],
      lastCare: "Meal · 11:50 AM",
      stages: { literacy: 3, math: 2, motor: 3, sensory: 3 }
    },
    {
      id: "s-caleb", name: "Caleb Foster", age: "3y 2m", classroomId: "C3", avatar: "./assets/avatars/mini-raincoat.jpg",
      checkedIn: true, checkInTime: "8:24 AM", allergy: "None",
      pickups: ["Lauren Foster (Mom)", "Mark Foster (Dad)"],
      lastCare: "Nap · 12:45 PM",
      stages: { literacy: 2, math: 2, motor: 1, sensory: 2 }
    },
    // C4 (Age 4 / Pre-K) — Maya Chen is Demo Parent #1!
    {
      id: "s-maya", name: "Maya Chen", age: "4y 5m", classroomId: "C4", avatar: "./assets/avatars/mini-fox.jpg",
      checkedIn: true, checkInTime: "7:51 AM", allergy: "Tree Nuts (Carry EpiPen)",
      parentName: "Sarah Chen",
      pickups: ["Sarah Chen (Mom)", "Kevin Chen (Dad)", "Aunt Mei Lin"],
      lastCare: "Joy · 11:30 AM",
      tuitionStatus: "Auto-Pay Active · $235/wk",
      stages: { literacy: 4, math: 3, motor: 3, sensory: 4 },
      careTimeline: [
        { time: "7:51 AM", type: "Check-In", note: "Walked in smiling with Sarah; picked the Fox Mini badge." },
        { time: "9:30 AM", type: "Sensory Ritual", note: "Guided her table in 4-count Oak Leaf box breathing." },
        { time: "10:45 AM", type: "Garden Discovery", note: "Measured sprout height with wooden cubes (4 cubes tall!)." },
        { time: "11:55 AM", type: "Lunch", note: "Finished chicken, sweet potato, berries, and full water cup." },
        { time: "1:10 PM", type: "Rest & Quiet Book", note: "Rested calmly 45 min, then read seed picture cards." }
      ],
      trends6: {
        labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"],
        literacy: [2.2, 2.5, 2.9, 3.2, 3.5, 3.9],
        math:     [2.0, 2.3, 2.5, 2.8, 3.1, 3.4],
        motor:    [1.8, 2.1, 2.5, 2.8, 3.1, 3.4],
        sensory:  [2.4, 2.7, 3.0, 3.3, 3.6, 3.9],
        milestones: [
          { wk: "Wk 2", domain: "Fine Motor", text: "Week 2: Grip support needed on lowercase curves → Week 6: independent top-down letter starts." },
          { wk: "Wk 3", domain: "Early Math", text: "Week 3: Counted one-by-one to 6 → Week 6: instantly subitizes 7–8 on a ten-frame." },
          { wk: "Wk 5", domain: "Literacy", text: "Week 5: Blended first 3-letter CVC words (sun, mud, bug) without sound prompts." },
          { wk: "Wk 6", domain: "Sensory & Inner Calm", text: "Week 6: Volunteered as 'Root Leader' to calm the rug before story time." }
        ]
      },
      trends12: {
        labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"],
        literacy: [1.5, 1.7, 1.9, 2.0, 2.2, 2.4, 2.6, 2.8, 3.1, 3.4, 3.6, 3.9],
        math:     [1.4, 1.6, 1.8, 1.9, 2.0, 2.2, 2.4, 2.6, 2.8, 3.0, 3.2, 3.4],
        motor:    [1.2, 1.4, 1.6, 1.7, 1.9, 2.1, 2.3, 2.5, 2.8, 3.0, 3.2, 3.4],
        sensory:  [1.8, 2.0, 2.1, 2.3, 2.5, 2.7, 2.9, 3.1, 3.3, 3.5, 3.7, 3.9]
      },
      thenNow: {
        thenLabel: "6 Weeks Ago · Week 1",
        thenCaption: "Heavy pencil pressure, drifted below the grass line, needed verbal cues on starting point.",
        nowLabel: "This Week · Week 6",
        nowCaption: "Relaxed tripod control, crisp top-down M & s formation, independent ten-frame shading."
      },
      completedWork: [
        {
          id: "cw-maya-1",
          date: "Today · 11:20 AM",
          subject: "Early Math",
          title: "Seeds & Sprouts — Ten-Frame Garden Count (1–10)",
          tnCode: "TN-ELDS.PK.CC.B.4",
          support: "Independent",
          skills: ["Accurate 1:1 count to 9", "Filled top row of 5 first", "Self-corrected stray dot"],
          teacherNote: "Maya filled the top five boxes automatically and said, 'Five and four more makes nine!'"
        }
      ],
      tonightAtHome: {
        title: "2-Minute Kitchen Table: Five-and-Some-More",
        prompt: "Line up 5 blueberries or crackers in a row, then put 3 underneath. Ask Maya: 'Without counting from 1, how many altogether?'",
        rootedMoment: "Ask Maya to teach you her 4-count Oak Leaf breath before bedtime—kids love being the teacher."
      }
    },
    {
      id: "s-liam", name: "Liam Walker", age: "4y 2m", classroomId: "C4", avatar: "./assets/avatars/mini-raincoat.jpg",
      checkedIn: true, checkInTime: "8:04 AM", allergy: "None",
      pickups: ["Ashley Walker (Mom)", "Brett Walker (Dad)"],
      lastCare: "Meal · 11:55 AM",
      stages: { literacy: 2, math: 2, motor: 2, sensory: 3 }
    },
    {
      id: "s-zoe", name: "Zoe Jackson", age: "4y 7m", classroomId: "C4", avatar: "./assets/avatars/mini-sprout.jpg",
      checkedIn: true, checkInTime: "8:12 AM", allergy: "Asthma Inhaler (Office)",
      pickups: ["Monique Jackson (Mom)", "Marcus Jackson (Dad)"],
      lastCare: "Joy · 10:40 AM",
      stages: { literacy: 3, math: 3, motor: 3, sensory: 3 }
    },
    {
      id: "s-elijah", name: "Elijah Brooks", age: "4y 4m", classroomId: "C4", avatar: "./assets/avatars/mini-bear.jpg",
      checkedIn: false, checkInTime: "—", allergy: "None",
      pickups: ["Rachel Brooks (Mom)", "David Brooks (Dad)"],
      lastCare: "Scheduled 9:00 AM",
      stages: { literacy: 3, math: 3, motor: 3, sensory: 3 }
    },
    // C5 (Ages 5-6 / K)
    {
      id: "s-harper", name: "Harper Reed", age: "5y 6m", classroomId: "C5", avatar: "./assets/avatars/mini-bunny.jpg",
      checkedIn: true, checkInTime: "7:45 AM", allergy: "None",
      pickups: ["Emily Reed (Mom)", "Tyler Reed (Dad)"],
      lastCare: "Joy · 11:25 AM",
      stages: { literacy: 4, math: 4, motor: 4, sensory: 4 }
    },
    {
      id: "s-lucas", name: "Lucas Hayes", age: "5y 3m", classroomId: "C5", avatar: "./assets/avatars/mini-sprout.jpg",
      checkedIn: true, checkInTime: "8:00 AM", allergy: "Bee Sting (EpiPen)",
      pickups: ["Katie Hayes (Mom)", "Nathan Hayes (Dad)"],
      lastCare: "Meal · 12:05 PM",
      stages: { literacy: 2, math: 3, motor: 3, sensory: 3 }
    },
    {
      id: "s-sofia", name: "Sofia Morales", age: "5y 8m", classroomId: "C5", avatar: "./assets/avatars/mini-fox.jpg",
      checkedIn: true, checkInTime: "8:16 AM", allergy: "None",
      pickups: ["Carmen Morales (Mom)", "Luis Morales (Dad)"],
      lastCare: "Joy · 11:00 AM",
      stages: { literacy: 4, math: 3, motor: 4, sensory: 4 }
    }
  ],

  pendingBatchScans: [
    {
      id: "scan-maya-lit",
      childId: "s-maya",
      classroomId: "C4",
      qrCode: "LR|W1|D3|C4|LIT|MAYA",
      subject: "Literacy",
      title: "Seeds & Sprouts — Beginning Sounds & Letter Formation",
      tnCode: "TN-ELDS.PK.FL.PC.1",
      aiConfidence: 0.93,
      defaultSupport: "Independent",
      observedSkills: [
        "Top-down stroke start on S, M, R (94% path adherence)",
        "4 of 4 beginning sound picture matches correct",
        "Consistent light-medium pencil pressure on lines"
      ],
      suggestedNote: "Maya sounded out every picture card independently and kept her lowercase letters neatly seated on the baseline."
    },
    {
      id: "scan-liam-math",
      childId: "s-liam",
      classroomId: "C4",
      qrCode: "LR|W1|D3|C4|MATH|LIAM",
      subject: "Early Math",
      title: "Seeds & Sprouts — Ten-Frame Garden Count (1–10)",
      tnCode: "TN-ELDS.PK.CC.B.4",
      aiConfidence: 0.89,
      defaultSupport: "Light Prompt",
      observedSkills: [
        "Accurate 1:1 count through 6 without skips",
        "Needed gentle finger-tap cue on rows 7–9",
        "Strong completion stamina (100% of boxes attempted)"
      ],
      suggestedNote: "Liam worked steadily through the ten-frame! With a quick finger-tap cue after 6, he nailed every final seed box."
    },
    {
      id: "scan-zoe-motor",
      childId: "s-zoe",
      classroomId: "C4",
      qrCode: "LR|W1|D3|C4|MOTOR|ZOE",
      subject: "Fine Motor",
      title: "Seeds & Sprouts — Stem & Leaf Curve Tracing",
      tnCode: "TN-ELDS.PK.PD.2",
      aiConfidence: 0.91,
      defaultSupport: "Independent",
      observedSkills: [
        "Smooth continuous curve loops with minimal lift",
        "Dynamic tripod grip maintained through full sheet",
        "Clean left-to-right directional tracking"
      ],
      suggestedNote: "Zoe glided through every stem curve with relaxed shoulders and proud focus!"
    }
  ],

  videoTieins: [
    {
      week: "w1",
      theme: "Seeds & Sprouts",
      video_title: "Roots Go Down, Sprouts Go Up!",
      duration_label: "1:15 · Sing with Carrot",
      all_ages_hook: "Cora the Carrot bounces through 'Roots go DOWN, what goes UP? The LEAVES!' so toddlers clap while Pre-K stretches tall.",
      scripture_or_value: "Genesis 1:11 — God made plants and seeds.",
      tonight_at_home_bridge: "Crouch low like a seed and pop up with Cora's hook while naming one plant or food God grew from a tiny seed."
    },
    {
      week: "w2",
      theme: "Rain, Puddles & Mud",
      video_title: "Puddle Jump! (Splish, Splash, Rainbow!)",
      duration_label: "1:20 · Move-Along",
      all_ages_hook: "Steady raindrop rhythms and two-foot puddle hops invite every age to tap, splash, and spot rainbow colors.",
      scripture_or_value: "Genesis 9:13 — The rainbow is God's promise.",
      tonight_at_home_bridge: "Do three silly puddle jumps on a towel together and name one rainbow color that reminds your family of God's promises."
    },
    {
      week: "w3",
      theme: "Birds & Nests",
      video_title: "Little Bird, Build Your Nest!",
      duration_label: "1:30 · Garden Stories",
      all_ages_hook: "Playful chirps and twig-by-twig nest building keep toddlers flapping while older kids count eggs and listen for bird songs.",
      scripture_or_value: "Matthew 6:26 — God feeds the birds; He cares for you too.",
      tonight_at_home_bridge: "Build a cozy pillow nest before bed and name one way God cares for birds and one way He cares for your family."
    },
    {
      week: "w4",
      theme: "He Is Risen: New Life",
      video_title: "Springtime New Life: He Is Risen!",
      duration_label: "1:30 · Garden Stories",
      all_ages_hook: "Warm springtime blooms, palm-branch waves, and gentle call-and-response moments celebrate new life all around.",
      scripture_or_value: "Matthew 28:6 — He is not here; He is risen!",
      tonight_at_home_bridge: "Share a cheerful 'He is risen!' high-five tonight and spot one sign of new spring life together."
    },
    {
      week: "w5",
      theme: "Bugs & Crawlers",
      video_title: "Busy Little Bugs in the Garden",
      duration_label: "1:25 · Move-Along",
      all_ages_hook: "Marching ants and spotted ladybugs let babies track bright colors while preschoolers count legs and practice teamwork.",
      scripture_or_value: "Proverbs 6:6 — Look at the ant and learn.",
      tonight_at_home_bridge: "March like helpful ants to put away toys together, then ask which tiny garden helper they liked best."
    },
    {
      week: "w6",
      theme: "Rocks, Dirt & Worms",
      video_title: "Wiggle Like a Worm, Stand on the Rock!",
      duration_label: "1:20 · Move-Along",
      all_ages_hook: "Wiggly worm moves contrast with strong rock poses so every age feels soft soil vs. a firm foundation.",
      scripture_or_value: "Matthew 7:24 — Build your house on the rock.",
      tonight_at_home_bridge: "Play a quick worm-wiggle-to-strong-rock freeze game and name one wise, kind choice from today."
    },
    {
      week: "w7",
      theme: "Butterflies & Change",
      video_title: "C Is for Caterpillar (Butterfly Change)",
      duration_label: "0:55 · Sing with Carrot Short",
      all_ages_hook: "A bouncy letter-C song follows a munching caterpillar into a cozy cocoon and out with fluttering wings.",
      scripture_or_value: "2 Corinthians 5:17 — God makes us new.",
      tonight_at_home_bridge: "Curl into a cozy blanket cocoon, pop out with butterfly wings, and celebrate one new skill your child grew this week."
    }
  ],

  adminDomainTrends: [
    { name: "Literacy & Phonics", pct: 84, delta: "+9%", pts: [68, 72, 77, 84], color: "#2D6A4F" },
    { name: "Early Math & Logic", pct: 81, delta: "+7%", pts: [69, 73, 76, 81], color: "#3B5BDB" },
    { name: "Fine Motor Control", pct: 78, delta: "+11%", pts: [61, 67, 73, 78], color: "#C26D4A" },
    { name: "Sensory & Inner Calm", pct: 91, delta: "+12%", pts: [74, 80, 86, 91], color: "#0F766E" }
  ],

  tuitionLedger: [
    { family: "Chen Family (Maya, C4)", plan: "Full-Time Pre-K", amount: "$235/wk", method: "ACH Auto-Pay", status: "Paid" },
    { family: "Brooks Family (Leo & Elijah)", plan: "2-Child Sibling", amount: "$455/wk", method: "ACH Auto-Pay", status: "Paid" },
    { family: "Miller Family (Owen, C2)", plan: "Full-Time Toddler", amount: "$265/wk", method: "Card Auto-Pay", status: "Paid" },
    { family: "Reed Family (Harper, C5)", plan: "Kindergarten Bridge", amount: "$225/wk", method: "ACH Auto-Pay", status: "Paid" },
    { family: "Walker Family (Liam, C4)", plan: "Full-Time Pre-K", amount: "$235/wk", method: "Invoice", status: "Due Fri" }
  ],

  tourPipeline: [
    { name: "Lauren & Brad Garrett", type: "Family Tour", room: "C3 (Age 3)", slot: "Tue 9:30 AM", status: "Confirmed" },
    { name: "Kelsey & Ben Moore", type: "Family Tour", room: "C1 (Age 2)", slot: "Thu 10:00 AM", status: "Confirmed" },
    { name: "Oakridge Early Learning (85 kids)", type: "B2B Director Demo", room: "White-Label OS", slot: "Fri 1:00 PM", status: "Hot Lead" },
    { name: "Cedar Creek Academy (110 kids)", type: "B2B Director Demo", room: "Multi-Campus", slot: "Next Mon", status: "Scheduled" }
  ],

  tnIncidentLog: [
    { time: "10:18 AM", room: "C2", child: "Owen Miller", type: "Minor Scrape", action: "Washed with soap, bandage applied, parent notified via portal.", signedBy: "Ms. Brianna" }
  ],

  researchSampleEvents: [
    {
      event_id: "evt_000142",
      cohort_id: "LR_2026_27",
      child_hash: "88c8053bde8ee87d1e6949696d857651ea5024e01634c65c4bbf11a1c2bd65d6",
      age_band_months: "48-60",
      classroom_id: "C4",
      teacher_hash: "3b71e9012cf490d81ab64c3e2098765f4321fedcba09876543210abcdef98765",
      week_number: 6,
      subject: "MATH",
      tn_elds_standard_code: "TN-ELDS.PK.CC.B.4",
      domain: "math",
      rubric_stage: 3,
      support_level: "independent",
      ai_confidence: 0.92,
      teacher_verified: true,
      teacher_override_flag: false,
      verification_latency_minutes: 9,
      sensory_ritual_completed: true,
      research_consent: true
    },
    {
      event_id: "evt_000143",
      cohort_id: "LR_2026_27",
      child_hash: "52aa27b4b48dadd44d200995b6e79e24837c49c6131e88152738a4e81a60da72",
      age_band_months: "36-48",
      classroom_id: "C3",
      teacher_hash: "f483c7d79b360efb619f0dfa5b174c31fa08def0e6aef1988075ec53c9902ed9",
      week_number: 6,
      subject: "LITERACY",
      tn_elds_standard_code: "TN-ELDS.L.3.4",
      domain: "literacy",
      rubric_stage: 3,
      support_level: "independent",
      ai_confidence: 0.91,
      teacher_verified: true,
      teacher_override_flag: false,
      verification_latency_minutes: 14,
      sensory_ritual_completed: true,
      research_consent: true
    },
    {
      event_id: "evt_000144",
      cohort_id: "LR_2026_27",
      child_hash: "a91f44e701c8b34d22e901a74b8c3210d9f8e7c6b5a4938271605f4e3d2c1b0a",
      age_band_months: "24-30",
      classroom_id: "C1",
      teacher_hash: "90d2541f29692fe1c6fd98072d1ee43c6b32c63ee760995505b8418d3926068f",
      week_number: 6,
      subject: "MOTOR",
      tn_elds_standard_code: "TN-ELDS.PD.2.1",
      domain: "fine_motor",
      rubric_stage: 2,
      support_level: "light_prompt",
      ai_confidence: 0.88,
      teacher_verified: true,
      teacher_override_flag: true,
      verification_latency_minutes: 16,
      sensory_ritual_completed: true,
      research_consent: true
    }
  ]
};
