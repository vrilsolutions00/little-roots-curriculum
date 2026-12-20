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

// === V4 INDIVIDUAL & FLAGSHIP KPI ENRICHMENT ===
(function () {
  const D = window.LR_DATA;
  if (!D) return;

  D.customSwatches = [
    { name: "Aurora Emerald", hex: "#10B981" },
    { name: "Cyber Cyan", hex: "#06B6D4" },
    { name: "Iris Violet", hex: "#8B5CF6" },
    { name: "Electric Indigo", hex: "#4F46E5" },
    { name: "Solar Amber", hex: "#D97706" }
  ];

  D.orgMetrics = {
    retentionHealthPct: 96,
    retentionWatchlistCount: 1,
    retentionDelta: "+3.4%",
    monthlyTuitionPerSeat: 1080,
    curriculumFidelityPct: 94,
    curriculumFidelityDelta: "+5.1%"
  };

  D.teacherMetricsByRoom = {
    C1: { interventionClosurePct: 86, adminHoursReclaimed: 3.8, quietChildId: "s-ezra", quietChildDays: 5 },
    C2: { interventionClosurePct: 90, adminHoursReclaimed: 4.0, quietChildId: "s-mateo", quietChildDays: 5 },
    C3: { interventionClosurePct: 84, adminHoursReclaimed: 4.1, quietChildId: "s-caleb", quietChildDays: 6 },
    C4: { interventionClosurePct: 88, adminHoursReclaimed: 4.2, quietChildId: "s-elijah", quietChildDays: 5 },
    C5: { interventionClosurePct: 93, adminHoursReclaimed: 4.5, quietChildId: "s-lucas", quietChildDays: 5 }
  };

  D.classroomBenchmarks = {
    C1: { literacy: 74, math: 76, motor: 73, sensory: 79, readiness: 75 },
    C2: { literacy: 78, math: 80, motor: 77, sensory: 82, readiness: 79 },
    C3: { literacy: 80, math: 81, motor: 78, sensory: 83, readiness: 80 },
    C4: { literacy: 83, math: 81, motor: 82, sensory: 84, readiness: 82 },
    C5: { literacy: 86, math: 85, motor: 84, sensory: 86, readiness: 85 }
  };

  const kpiByStudent = {
    "s-noah": {
      masteryIndex: 82, masteryDelta: "+7.4%", velocity: "+1.9/wk", velocitySeries: [66, 69, 73, 76, 79, 82],
      domainBalance: 91, domainBalanceLabel: "Balanced Growth",
      homeSchoolLift: "+12%", nextStageReadiness: 84, nextStageLabel: "C2 Toddler Transition",
      qrStreak: 11, qrCompletion: 92, attendance: 97, homeEngagement: 4.4, readiness: "On Track", daysSinceWin: 1,
      sensoryNote: "Loves deep-pressure palm warm-ups before table play; steady 2-hand dot-dauber control.",
      domains: {
        literacy: { pct: 79, prev: 65, delta: "+6%", label: "Picture-Word Naming" },
        math:     { pct: 81, prev: 66, delta: "+8%", label: "Big/Small 2-Choice Sort" },
        motor:    { pct: 78, prev: 60, delta: "+9%", label: "Palmar Dauber Precision" },
        sensory:  { pct: 90, prev: 74, delta: "+7%", label: "Breath & Calm Transition" }
      }
    },
    "s-lily": {
      masteryIndex: 85, masteryDelta: "+6.1%", velocity: "+1.6/wk", velocitySeries: [72, 74, 77, 80, 83, 85],
      domainBalance: 93, domainBalanceLabel: "Balanced Growth",
      homeSchoolLift: "+11%", nextStageReadiness: 87, nextStageLabel: "C2 Toddler Transition",
      qrStreak: 9, qrCompletion: 94, attendance: 96, homeEngagement: 4.2, readiness: "On Track", daysSinceWin: 2,
      sensoryNote: "Thrives with tactile wooden shape sorters; smooth nap transitions.",
      domains: {
        literacy: { pct: 82, prev: 71, delta: "+5%", label: "Story Pointing" },
        math:     { pct: 89, prev: 74, delta: "+8%", label: "Color & Shape Match" },
        motor:    { pct: 84, prev: 72, delta: "+6%", label: "Sticker Peel Control" },
        sensory:  { pct: 85, prev: 75, delta: "+5%", label: "Co-Regulation" }
      }
    },
    "s-ezra": {
      masteryIndex: 69, masteryDelta: "+3.8%", velocity: "+0.9/wk", velocitySeries: [61, 62, 64, 65, 67, 69],
      domainBalance: 74, domainBalanceLabel: "Motor Focus Gap",
      homeSchoolLift: "+9%", nextStageReadiness: 66, nextStageLabel: "C2 Toddler Transition",
      qrStreak: 5, qrCompletion: 78, attendance: 91, homeEngagement: 3.1, readiness: "Targeted Support", daysSinceWin: 5,
      sensoryNote: "Pre-lifting sticker corners boosts independent starts; responds warmly to 1:1 encouragement.",
      domains: {
        literacy: { pct: 68, prev: 60, delta: "+4%", label: "Gesture & Sound Echo" },
        math:     { pct: 74, prev: 64, delta: "+5%", label: "2-Choice Object Match" },
        motor:    { pct: 61, prev: 55, delta: "+3%", label: "Grip & Peel Support" },
        sensory:  { pct: 73, prev: 65, delta: "+4%", label: "Quiet Corner Reset" }
      }
    },
    "s-owen": {
      masteryIndex: 83, masteryDelta: "+6.8%", velocity: "+1.7/wk", velocitySeries: [69, 72, 74, 77, 80, 83],
      domainBalance: 89, domainBalanceLabel: "Balanced Growth",
      homeSchoolLift: "+13%", nextStageReadiness: 85, nextStageLabel: "C3 Preschool Ready",
      qrStreak: 12, qrCompletion: 93, attendance: 98, homeEngagement: 4.3, readiness: "On Track", daysSinceWin: 1,
      sensoryNote: "Strong auditory rhythm focus during Raindrop Finger Tap; peanut-safe table station verified.",
      domains: {
        literacy: { pct: 81, prev: 69, delta: "+6%", label: "Picture-to-Word Match" },
        math:     { pct: 82, prev: 68, delta: "+7%", label: "1–3 Counting Fluency" },
        motor:    { pct: 80, prev: 64, delta: "+8%", label: "Vertical & Curve Lines" },
        sensory:  { pct: 89, prev: 77, delta: "+6%", label: "Self-Soothing Cue" }
      }
    },
    "s-chloe": {
      masteryIndex: 92, masteryDelta: "+9.1%", velocity: "+2.4/wk", velocitySeries: [76, 80, 83, 86, 89, 92],
      domainBalance: 95, domainBalanceLabel: "Highly Balanced",
      homeSchoolLift: "+16%", nextStageReadiness: 94, nextStageLabel: "C3 Preschool Ready",
      qrStreak: 16, qrCompletion: 98, attendance: 99, homeEngagement: 4.8, readiness: "Ahead of Pace", daysSinceWin: 1,
      sensoryNote: "Independent shape tracing and peer helper during morning garden circle.",
      domains: {
        literacy: { pct: 91, prev: 75, delta: "+9%", label: "Vocabulary Recall" },
        math:     { pct: 95, prev: 78, delta: "+10%", label: "1–5 Early Extension" },
        motor:    { pct: 90, prev: 76, delta: "+8%", label: "Big Shape Precision" },
        sensory:  { pct: 92, prev: 77, delta: "+9%", label: "Peer Empathy" }
      }
    },
    "s-mateo": {
      masteryIndex: 78, masteryDelta: "+5.0%", velocity: "+1.3/wk", velocitySeries: [67, 69, 71, 73, 76, 78],
      domainBalance: 88, domainBalanceLabel: "Balanced Growth",
      homeSchoolLift: "+10%", nextStageReadiness: 79, nextStageLabel: "C3 Preschool Ready",
      qrStreak: 8, qrCompletion: 86, attendance: 94, homeEngagement: 3.7, readiness: "On Track", daysSinceWin: 5,
      sensoryNote: "Enjoys sand-tray tracing before marker sheets; steady bilingual vocabulary growth.",
      domains: {
        literacy: { pct: 76, prev: 66, delta: "+5%", label: "Dual-Language Naming" },
        math:     { pct: 80, prev: 68, delta: "+6%", label: "1–3 Object Count" },
        motor:    { pct: 77, prev: 67, delta: "+5%", label: "Curved Stroke Start" },
        sensory:  { pct: 79, prev: 70, delta: "+4%", label: "Group Transition" }
      }
    },
    "s-leo": {
      masteryIndex: 87, masteryDelta: "+8.0%", velocity: "+2.0/wk", velocitySeries: [71, 74, 78, 81, 84, 87],
      domainBalance: 92, domainBalanceLabel: "Balanced Growth",
      homeSchoolLift: "+14%", nextStageReadiness: 89, nextStageLabel: "C4 Pre-K Readiness",
      qrStreak: 13, qrCompletion: 95, attendance: 97, homeEngagement: 4.5, readiness: "On Track", daysSinceWin: 1,
      sensoryNote: "Confident big uppercase letter starts; loves leading the 30-second sprout stretch.",
      domains: {
        literacy: { pct: 86, prev: 70, delta: "+8%", label: "Letter-Sound S, M, R" },
        math:     { pct: 85, prev: 71, delta: "+7%", label: "1–5 & AB Patterns" },
        motor:    { pct: 84, prev: 67, delta: "+9%", label: "Uppercase Formation" },
        sensory:  { pct: 93, prev: 78, delta: "+8%", label: "Calm Focus Stamina" }
      }
    },
    "s-ava": {
      masteryIndex: 90, masteryDelta: "+7.8%", velocity: "+2.1/wk", velocitySeries: [75, 78, 81, 84, 87, 90],
      domainBalance: 94, domainBalanceLabel: "Highly Balanced",
      homeSchoolLift: "+15%", nextStageReadiness: 91, nextStageLabel: "C4 Pre-K Readiness",
      qrStreak: 15, qrCompletion: 97, attendance: 98, homeEngagement: 4.7, readiness: "Ahead of Pace", daysSinceWin: 2,
      sensoryNote: "Rapid AB/AAB pattern recognition and expressive story retelling.",
      domains: {
        literacy: { pct: 92, prev: 76, delta: "+8%", label: "Phonemic Awareness" },
        math:     { pct: 90, prev: 74, delta: "+9%", label: "Sorting & Patterns" },
        motor:    { pct: 88, prev: 74, delta: "+7%", label: "Pencil Tripod Grip" },
        sensory:  { pct: 90, prev: 76, delta: "+7%", label: "Collaborative Play" }
      }
    },
    "s-caleb": {
      masteryIndex: 71, masteryDelta: "+4.2%", velocity: "+1.0/wk", velocitySeries: [62, 64, 65, 67, 69, 71],
      domainBalance: 72, domainBalanceLabel: "Motor Spike Watch",
      homeSchoolLift: "+11%", nextStageReadiness: 70, nextStageLabel: "C4 Pre-K Readiness",
      qrStreak: 6, qrCompletion: 81, attendance: 93, homeEngagement: 3.4, readiness: "Targeted Support", daysSinceWin: 6,
      sensoryNote: "90-second rainbow chalk warm-up noticeably relaxes grip before curved letter strokes.",
      domains: {
        literacy: { pct: 76, prev: 66, delta: "+5%", label: "Initial Sound Recall" },
        math:     { pct: 78, prev: 67, delta: "+6%", label: "1–5 Counting" },
        motor:    { pct: 60, prev: 54, delta: "+3%", label: "Curved Stroke Control" },
        sensory:  { pct: 70, prev: 62, delta: "+4%", label: "Frustration Recovery" }
      }
    },
    "s-maya": {
      masteryIndex: 91, masteryDelta: "+8.6%", velocity: "+2.3/wk", velocitySeries: [74, 78, 82, 85, 88, 91],
      domainBalance: 95, domainBalanceLabel: "Highly Balanced",
      homeSchoolLift: "+15%", nextStageReadiness: 93, nextStageLabel: "Kindergarten TN-ELDS",
      qrStreak: 14, qrCompletion: 96, attendance: 98, homeEngagement: 4.7, readiness: "Ahead of Pace", daysSinceWin: 0,
      sensoryNote: "Dynamic tripod grip on baseline; uses 3 deep sprout breaths independently when tackling tricky math.",
      domains: {
        literacy: { pct: 93, prev: 75, delta: "+9%", label: "Beginning Sounds & Baseline" },
        math:     { pct: 89, prev: 73, delta: "+8%", label: "Ten-Frame 1–10 Fluency" },
        motor:    { pct: 90, prev: 70, delta: "+10%", label: "Upper/Lower Formation" },
        sensory:  { pct: 92, prev: 78, delta: "+7%", label: "Self-Regulation & Focus" }
      }
    },
    "s-liam": {
      masteryIndex: 74, masteryDelta: "+4.9%", velocity: "+1.1/wk", velocitySeries: [64, 66, 68, 70, 72, 74],
      domainBalance: 76, domainBalanceLabel: "Numeracy Focus Gap",
      homeSchoolLift: "+13%", nextStageReadiness: 73, nextStageLabel: "Kindergarten TN-ELDS",
      qrStreak: 7, qrCompletion: 84, attendance: 95, homeEngagement: 3.6, readiness: "Targeted Support", daysSinceWin: 2,
      sensoryNote: "Wooden line-up tray unlocks 1:1 counting past 6; strong completion stamina across full sheet.",
      domains: {
        literacy: { pct: 81, prev: 70, delta: "+6%", label: "Letter-Sound Match" },
        math:     { pct: 64, prev: 56, delta: "+4%", label: "Ten-Frame Past 6" },
        motor:    { pct: 76, prev: 67, delta: "+5%", label: "Baseline Control" },
        sensory:  { pct: 75, prev: 66, delta: "+5%", label: "Task Persistence" }
      }
    },
    "s-zoe": {
      masteryIndex: 89, masteryDelta: "+7.9%", velocity: "+2.1/wk", velocitySeries: [73, 76, 80, 83, 86, 89],
      domainBalance: 93, domainBalanceLabel: "Balanced Growth",
      homeSchoolLift: "+14%", nextStageReadiness: 90, nextStageLabel: "Kindergarten TN-ELDS",
      qrStreak: 15, qrCompletion: 97, attendance: 99, homeEngagement: 4.6, readiness: "Ahead of Pace", daysSinceWin: 1,
      sensoryNote: "Relaxed shoulders and fluid continuous stem loops; leads story retell circle.",
      domains: {
        literacy: { pct: 90, prev: 74, delta: "+8%", label: "Story Retell & Phonics" },
        math:     { pct: 87, prev: 73, delta: "+7%", label: "Measurement & Count" },
        motor:    { pct: 92, prev: 74, delta: "+9%", label: "Continuous Curve Loops" },
        sensory:  { pct: 87, prev: 74, delta: "+7%", label: "Mindful Listening" }
      }
    },
    "s-elijah": {
      masteryIndex: 84, masteryDelta: "+6.3%", velocity: "+1.6/wk", velocitySeries: [71, 74, 76, 79, 81, 84],
      domainBalance: 90, domainBalanceLabel: "Balanced Growth",
      homeSchoolLift: "+12%", nextStageReadiness: 85, nextStageLabel: "Kindergarten TN-ELDS",
      qrStreak: 10, qrCompletion: 91, attendance: 96, homeEngagement: 4.1, readiness: "On Track", daysSinceWin: 5,
      sensoryNote: "Quiet, thorough worker—due for an individual celebratory Joy note today.",
      domains: {
        literacy: { pct: 85, prev: 72, delta: "+7%", label: "Sound Blending Prep" },
        math:     { pct: 86, prev: 74, delta: "+6%", label: "Ten-Frame Accuracy" },
        motor:    { pct: 82, prev: 70, delta: "+6%", label: "Letter Sizing" },
        sensory:  { pct: 83, prev: 71, delta: "+6%", label: "Calm Independence" }
      }
    },
    "s-harper": {
      masteryIndex: 94, masteryDelta: "+9.4%", velocity: "+2.5/wk", velocitySeries: [77, 81, 85, 88, 91, 94],
      domainBalance: 96, domainBalanceLabel: "Highly Balanced",
      homeSchoolLift: "+17%", nextStageReadiness: 96, nextStageLabel: "1st Grade Mastery",
      qrStreak: 18, qrCompletion: 99, attendance: 99, homeEngagement: 4.9, readiness: "Ahead of Pace", daysSinceWin: 1,
      sensoryNote: "Decodes CVC + digraph mini-passages independently; writes 2-sentence reflections.",
      domains: {
        literacy: { pct: 96, prev: 78, delta: "+10%", label: "CVC & Passage Comp." },
        math:     { pct: 93, prev: 76, delta: "+9%", label: "Add/Sub Within 10" },
        motor:    { pct: 92, prev: 75, delta: "+9%", label: "Sentence Spacing" },
        sensory:  { pct: 95, prev: 79, delta: "+9%", label: "Executive Focus" }
      }
    },
    "s-lucas": {
      masteryIndex: 81, masteryDelta: "+5.8%", velocity: "+1.5/wk", velocitySeries: [69, 71, 74, 76, 79, 81],
      domainBalance: 84, domainBalanceLabel: "Math-Led Growth",
      homeSchoolLift: "+11%", nextStageReadiness: 83, nextStageLabel: "1st Grade Mastery",
      qrStreak: 9, qrCompletion: 89, attendance: 95, homeEngagement: 3.9, readiness: "On Track", daysSinceWin: 5,
      sensoryNote: "Fast mental math within 10; brief medial-vowel blending games boost reading confidence.",
      domains: {
        literacy: { pct: 75, prev: 64, delta: "+6%", label: "Medial Vowel CVC" },
        math:     { pct: 88, prev: 75, delta: "+7%", label: "Number Bonds to 10" },
        motor:    { pct: 80, prev: 70, delta: "+5%", label: "Sentence Lines" },
        sensory:  { pct: 81, prev: 71, delta: "+5%", label: "Peer Teamwork" }
      }
    },
    "s-sofia": {
      masteryIndex: 93, masteryDelta: "+8.9%", velocity: "+2.4/wk", velocitySeries: [77, 80, 84, 87, 90, 93],
      domainBalance: 94, domainBalanceLabel: "Highly Balanced",
      homeSchoolLift: "+16%", nextStageReadiness: 95, nextStageLabel: "1st Grade Mastery",
      qrStreak: 17, qrCompletion: 98, attendance: 98, homeEngagement: 4.8, readiness: "Ahead of Pace", daysSinceWin: 1,
      sensoryNote: "Expressive reader and kind classroom mentor; crisp sentence punctuation.",
      domains: {
        literacy: { pct: 95, prev: 78, delta: "+9%", label: "Fluency & Retell" },
        math:     { pct: 90, prev: 74, delta: "+8%", label: "Word Problems <=10" },
        motor:    { pct: 94, prev: 77, delta: "+9%", label: "Neat Print Control" },
        sensory:  { pct: 93, prev: 76, delta: "+9%", label: "Emotional Leadership" }
      }
    }
  };

  D.students.forEach((s) => {
    const k = kpiByStudent[s.id];
    if (k) s.kpi = k;
    if (!s.completedWork) {
      s.completedWork = [
        {
          id: "cw-" + s.id + "-1",
          date: "Today · 10:40 AM",
          subject: "Rooted Progress™ Daily Sheet",
          title: "Week 1: Seeds & Sprouts — Differentiated Practice",
          tnCode: "TN-ELDS Aligned",
          support: k && k.readiness === "Targeted Support" ? "Light Prompt" : "Independent",
          skills: ["Focused table engagement", "Age-matched skill growth", "Verified by lead teacher"],
          teacherNote: (k && k.sensoryNote) || "Steady progress across today's hands-on practice."
        }
      ];
    }
  });
})();

// === LRC-11 APPEND-ONLY COMMENTS & WIN HISTORY (seeded, timestamped) ===
(function () {
  const D = window.LR_DATA;
  if (!D || !D.students) return;
  const wins = {
    "s-noah": "Stacked three big rings in order and clapped for himself!",
    "s-lily": "Matched every color card on the first try during circle.",
    "s-ezra": "Peeled and placed all four stickers independently today.",
    "s-owen": "Sorted big and small leaves and named each one out loud.",
    "s-chloe": "Traced the big circle and proudly showed a friend.",
    "s-mateo": "Counted three sprouts in English and Spanish!",
    "s-leo": "Wrote a big uppercase S all by himself.",
    "s-ava": "Built an ABAB pattern with seed and leaf tiles.",
    "s-caleb": "Finished the curved-letter sheet with a calm, relaxed grip.",
    "s-maya": "Solved the ten-frame up to 8 and explained her thinking.",
    "s-liam": "Counted past 6 one-to-one with the wooden line-up tray.",
    "s-zoe": "Retold the sprout story from beginning to end.",
    "s-elijah": "Helped set out the ten-frames and smiled when thanked.",
    "s-harper": "Read a CVC mini-passage and answered the 'why' question.",
    "s-lucas": "Blended 'ship' and 'shop' correctly on the first try.",
    "s-sofia": "Wrote two neat sentences with capitals and periods."
  };
  const care = {
    "s-noah": "Ate a full lunch and napped 1 hr 20 min.",
    "s-lily": "Smooth nap transition after the calm-down song.",
    "s-ezra": "Tried peaches at lunch; drank a full water cup.",
    "s-owen": "Settled for rest with his favorite blanket.",
    "s-chloe": "Ate most of lunch; happy outdoor play afterward.",
    "s-mateo": "Napped well; woke up cheerful and ready for centers.",
    "s-leo": "Finished lunch and helped wipe the table.",
    "s-ava": "Rested quietly and read a picture book.",
    "s-caleb": "Ate lunch with friends; great handwashing routine.",
    "s-maya": "Enjoyed lunch; chose quiet reading during rest.",
    "s-liam": "Finished lunch; played building blocks at rest time.",
    "s-zoe": "Rested well and helped tidy the reading corner.",
    "s-elijah": "Ate a good lunch; enjoyed outdoor time.",
    "s-harper": "Lunch with friends; led clean-up afterward.",
    "s-lucas": "Finished lunch; chose the puzzle table at rest.",
    "s-sofia": "Lunch with friends; mentored a younger buddy at recess."
  };
  const stamp = (iso) => {
    const d = new Date(iso);
    const mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()];
    let h = d.getHours(); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
    return mon + " " + d.getDate() + ", " + d.getFullYear() + " · " + h + ":" + String(d.getMinutes()).padStart(2, "0") + " " + ap;
  };
  D.students.forEach((s) => {
    const room = (D.classrooms || []).find((c) => c.id === s.classroomId);
    const teacher = room ? room.teacher : "Lead Teacher";
    const first = s.name.split(" ")[0];
    const mk = (n, iso, category, text, visibility) => ({
      id: "c-" + s.id + "-" + n, dateISO: iso, timestamp: stamp(iso), author: teacher,
      category: category, text: text, visibility: visibility, seed: true
    });
    const note = (s.kpi && s.kpi.sensoryNote) || "Steady, focused engagement during table play.";
    s.comments = [
      mk(3, "2026-12-20T09:50:00", "Win / Joy", wins[s.id] || (first + " had a joyful learning moment today."), "family"),
      mk(2, "2026-12-19T14:40:00", "Care", care[s.id] || "Good lunch and rest today.", "family"),
      mk(1, "2026-12-18T10:15:00", "Sensory", note, "family")
    ];
    if (s.kpi && s.kpi.readiness === "Targeted Support") {
      s.comments.push(mk(0, "2026-12-17T13:05:00", "Coaching", "Staff plan: keep the light-prompt scaffold for one more week and re-check.", "staff"));
      s.comments.sort((a, b) => b.dateISO.localeCompare(a.dateISO));
    }
  });
})();

// === CURRICULUM_LIBRARY_V5 ===
window.LR_DATA.curriculum = {
  "liveWeeks": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10
  ],
  "totalLiveSheets": 750,
  "classroomsMeta": [
    {
      "id": "C1",
      "num": 1,
      "name": "Sprouts",
      "age": "Age 2",
      "skill": "Sensory · Dot-Daubers · 2-Choice Matching"
    },
    {
      "id": "C2",
      "num": 2,
      "name": "Seedlings",
      "age": "Ages 2–3",
      "skill": "Pre-Writing Lines · Counting 1–3 · Picture Match"
    },
    {
      "id": "C3",
      "num": 3,
      "name": "Saplings",
      "age": "Age 3",
      "skill": "Letter Sounds · Uppercase · Counting 1–5 & AB"
    },
    {
      "id": "C4",
      "num": 4,
      "name": "Oaks",
      "age": "Age 4 · Pre-K",
      "skill": "Beginning Sounds · Ten-Frames 1–10 · Story Retell"
    },
    {
      "id": "C5",
      "num": 5,
      "name": "Canopy",
      "age": "Ages 5–6 · K",
      "skill": "CVC Decoding · Add/Sub Within 10 · Sentence Writing"
    }
  ],
  "subjects": [
    {
      "id": "literacy",
      "label": "Literacy",
      "short": "Literacy",
      "qrCode": "LITERACY",
      "accent": "#059669"
    },
    {
      "id": "math",
      "label": "Math",
      "short": "Math",
      "qrCode": "MATH",
      "accent": "#0D9488"
    },
    {
      "id": "discovery",
      "label": "Motor / Sensory",
      "short": "Motor / Sensory",
      "qrCode": "DISCOVERY",
      "accent": "#D97706"
    }
  ],
  "tnEldsMap": {
    "C1|literacy": "LE.13-24.1",
    "C1|math": "MA.13-24.1",
    "C1|discovery": "S.13-24.1",
    "C2|literacy": "LE.25-36.2",
    "C2|math": "MA.25-36.2",
    "C2|discovery": "S.25-36.1",
    "C3|literacy": "LE.37-48.3",
    "C3|math": "MA.37-48.2",
    "C3|discovery": "S.37-48.1",
    "C4|literacy": "PK.FL.PA.2",
    "C4|math": "PK.CC.B.4",
    "C4|discovery": "PK.RL.KID.2",
    "C5|literacy": "K.FL.PWR.3",
    "C5|math": "K.OA.A.1",
    "C5|discovery": "K.W.TTP.2"
  },
  "weeks": [
    {
      "week": 1,
      "monday": "2027-03-01",
      "theme": "Seeds & Sprouts",
      "emoji": "🌱",
      "verse": "Genesis 1:11 — God made plants and seeds.",
      "focus": [
        "What is a seed?",
        "Roots grow down",
        "Sprouts grow up",
        "Seeds need water",
        "Plant a seed"
      ]
    },
    {
      "week": 2,
      "monday": "2027-03-08",
      "theme": "Rain, Puddles & Mud",
      "emoji": "🌧️",
      "verse": "Genesis 9:13 — The rainbow is God's promise.",
      "focus": [
        "Clouds",
        "Raindrops",
        "Puddle jumping",
        "Mud play",
        "Rainbows"
      ]
    },
    {
      "week": 3,
      "monday": "2027-03-15",
      "theme": "Birds & Nests",
      "emoji": "🐦",
      "verse": "Matthew 6:26 — God feeds the birds; He cares for you too.",
      "focus": [
        "Birds we see",
        "Feathers",
        "Building nests",
        "Eggs",
        "Bird songs"
      ]
    },
    {
      "week": 4,
      "monday": "2027-03-22",
      "theme": "He Is Risen: New Life",
      "emoji": "✝️",
      "verse": "Matthew 28:6 — He is not here; He is risen!",
      "focus": [
        "Palm Sunday joy",
        "Jesus loves us",
        "Jesus died for us",
        "New life in spring",
        "He is risen!"
      ]
    },
    {
      "week": 5,
      "monday": "2027-03-29",
      "theme": "Bugs & Crawlers",
      "emoji": "🐞",
      "verse": "Proverbs 6:6 — Look at the ant and learn.",
      "focus": [
        "Ladybugs",
        "Ants work together",
        "Bug legs",
        "Bug homes",
        "Gentle bug hunt"
      ]
    },
    {
      "week": 6,
      "monday": "2027-04-05",
      "theme": "Rocks, Dirt & Worms",
      "emoji": "🪱",
      "verse": "Matthew 7:24 — Build your house on the rock.",
      "focus": [
        "Rocks big and small",
        "Dirt and soil",
        "Worms",
        "Underground homes",
        "Build on the rock"
      ]
    },
    {
      "week": 7,
      "monday": "2027-04-12",
      "theme": "Butterflies & Change",
      "emoji": "🦋",
      "verse": "2 Corinthians 5:17 — God makes us new.",
      "focus": [
        "Caterpillars",
        "Cocoons",
        "Butterflies",
        "Wings and patterns",
        "Growing and changing"
      ]
    },
    {
      "week": 8,
      "monday": "2027-04-19",
      "theme": "Caring for God's Earth",
      "emoji": "🌍",
      "verse": "Genesis 2:15 — God asked us to care for the garden.",
      "focus": [
        "Earth is God's gift",
        "Pick up litter",
        "Save water",
        "Reuse and recycle",
        "Plant a tree"
      ]
    },
    {
      "week": 9,
      "monday": "2027-04-26",
      "theme": "Flowers & Bees",
      "emoji": "🌼",
      "verse": "Matthew 6:28 — See how the flowers grow.",
      "focus": [
        "Flower parts",
        "Bees and pollen",
        "Honey",
        "Colors of flowers",
        "Pick and press"
      ]
    },
    {
      "week": 10,
      "monday": "2027-05-03",
      "theme": "Moms & Families",
      "emoji": "💐",
      "verse": "Exodus 20:12 — Honor your father and mother.",
      "focus": [
        "My family",
        "Moms and grandmas",
        "Helping at home",
        "Family love",
        "A gift for Mom"
      ]
    },
    {
      "week": 11,
      "monday": "2027-05-10",
      "theme": "Frogs & Ponds",
      "emoji": "🐸",
      "verse": "Psalm 104:24 — God made so many creatures.",
      "focus": [
        "Pond life",
        "Tadpoles",
        "Frogs hop",
        "Lily pads",
        "Pond sounds"
      ]
    },
    {
      "week": 12,
      "monday": "2027-05-17",
      "theme": "Farm Animals",
      "emoji": "🐄",
      "verse": "Genesis 1:25 — God made the animals.",
      "focus": [
        "Cows",
        "Chickens",
        "Pigs",
        "Sheep",
        "Farmers"
      ]
    },
    {
      "week": 13,
      "monday": "2027-05-24",
      "theme": "Garden Helpers & Veggies",
      "emoji": "🥕",
      "verse": "Galatians 6:9 — Keep doing good; a harvest comes.",
      "focus": [
        "Garden tools",
        "Carrots",
        "Peas and beans",
        "Watering",
        "Taste test"
      ]
    },
    {
      "week": 14,
      "monday": "2027-05-31",
      "theme": "Sun, Shadows & Light",
      "emoji": "☀️",
      "verse": "Psalm 118:24 — This is the day the Lord has made.",
      "focus": [
        "The sun",
        "Shadows",
        "Light and dark",
        "Staying cool",
        "Jesus is the light"
      ]
    },
    {
      "week": 15,
      "monday": "2027-06-07",
      "theme": "Water & Creeks",
      "emoji": "💧",
      "verse": "John 4:14 — Jesus gives living water.",
      "focus": [
        "Water play",
        "Float or sink",
        "Creeks",
        "Water cycle",
        "Thirsty plants"
      ]
    },
    {
      "week": 16,
      "monday": "2027-06-14",
      "theme": "Dads & Helpers",
      "emoji": "🧰",
      "verse": "Psalm 103:13 — God loves us like a good father.",
      "focus": [
        "My dad",
        "Grandpas and helpers",
        "Tools",
        "Fixing things",
        "A gift for Dad"
      ]
    },
    {
      "week": 17,
      "monday": "2027-06-21",
      "theme": "Berries & Summer Fruit",
      "emoji": "🍓",
      "verse": "Galatians 5:22 — The fruit of the Spirit is love, joy, peace.",
      "focus": [
        "Strawberries",
        "Blueberries",
        "Watermelon",
        "Fruit colors",
        "Sharing fruit"
      ]
    },
    {
      "week": 18,
      "monday": "2027-06-28",
      "theme": "Fireflies & Night Sky",
      "emoji": "✨",
      "verse": "Genesis 1:16 — God made the sun, moon, and stars.",
      "focus": [
        "Fireflies",
        "The moon",
        "Stars",
        "Night sounds",
        "Thank you, God, for rest"
      ]
    },
    {
      "week": 19,
      "monday": "2027-07-05",
      "theme": "Our Town & Community Helpers",
      "emoji": "🏡",
      "verse": "Galatians 5:13 — Serve one another in love.",
      "focus": [
        "Our town",
        "Firefighters",
        "Doctors and nurses",
        "Mail carriers",
        "Being a good neighbor"
      ]
    },
    {
      "week": 20,
      "monday": "2027-07-12",
      "theme": "Fish, Turtles & Creek Life",
      "emoji": "🐢",
      "verse": "Genesis 1:21 — God made the creatures of the water.",
      "focus": [
        "Fish",
        "Turtles",
        "Crawdads",
        "Creek rocks",
        "Clean water"
      ]
    },
    {
      "week": 21,
      "monday": "2027-07-19",
      "theme": "Weather & Storms",
      "emoji": "⛈️",
      "verse": "Mark 4:39 — Jesus calmed the storm.",
      "focus": [
        "Sunny days",
        "Wind",
        "Thunder",
        "Staying safe",
        "Jesus calms storms"
      ]
    },
    {
      "week": 22,
      "monday": "2027-07-26",
      "theme": "Camping Out",
      "emoji": "⛺",
      "verse": "Psalm 4:8 — I lie down and sleep in peace.",
      "focus": [
        "Tents",
        "Campfire safety",
        "Trail walks",
        "Maps",
        "Stars at camp"
      ]
    },
    {
      "week": 23,
      "monday": "2027-08-02",
      "theme": "My Five Senses Outside",
      "emoji": "👂",
      "verse": "Psalm 34:8 — Taste and see that the Lord is good.",
      "focus": [
        "Seeing",
        "Hearing",
        "Smelling",
        "Touching",
        "Tasting"
      ]
    },
    {
      "week": 24,
      "monday": "2027-08-09",
      "theme": "Sunflowers",
      "emoji": "🌻",
      "verse": "Psalm 139:14 — I am wonderfully made.",
      "focus": [
        "Tall sunflowers",
        "Sunflower seeds",
        "Facing the sun",
        "Measuring tall",
        "Birds eat seeds"
      ]
    },
    {
      "week": 25,
      "monday": "2027-08-16",
      "theme": "Me & My Body",
      "emoji": "🧒",
      "verse": "Psalm 139:14 — I am fearfully and wonderfully made.",
      "focus": [
        "My face",
        "My hands",
        "My feet",
        "Healthy food",
        "Rest and sleep"
      ]
    },
    {
      "week": 26,
      "monday": "2027-08-23",
      "theme": "Friends & Kindness",
      "emoji": "🤝",
      "verse": "John 15:12 — Love each other.",
      "focus": [
        "Making friends",
        "Sharing",
        "Taking turns",
        "Kind words",
        "Helping a friend"
      ]
    },
    {
      "week": 27,
      "monday": "2027-08-30",
      "theme": "Hummingbirds & Late Summer",
      "emoji": "🌸",
      "verse": "Psalm 104:12 — The birds sing among the branches.",
      "focus": [
        "Hummingbirds",
        "Late summer flowers",
        "Fast wings",
        "Feeding nectar",
        "God gives us food"
      ]
    },
    {
      "week": 28,
      "monday": "2027-09-06",
      "theme": "Workers & Tools",
      "emoji": "🔨",
      "verse": "Colossians 3:23 — Work with all your heart.",
      "focus": [
        "Builders",
        "Farmers",
        "Bakers",
        "Tools we use",
        "We can work too"
      ]
    },
    {
      "week": 29,
      "monday": "2027-09-13",
      "theme": "Apples & Orchards",
      "emoji": "🍎",
      "verse": "Psalm 1:3 — Like a tree that bears fruit.",
      "focus": [
        "Apple trees",
        "Apple colors",
        "Inside an apple",
        "Apple tasting",
        "Johnny Appleseed"
      ]
    },
    {
      "week": 30,
      "monday": "2027-09-20",
      "theme": "Spiders & Webs",
      "emoji": "🕷️",
      "verse": "Psalm 104:24 — How many are your works, Lord!",
      "focus": [
        "Spiders",
        "Eight legs",
        "Webs",
        "Dew on webs",
        "Being brave"
      ]
    },
    {
      "week": 31,
      "monday": "2027-09-27",
      "theme": "Trees & Leaves",
      "emoji": "🌳",
      "verse": "Psalm 96:12 — The trees sing for joy.",
      "focus": [
        "Parts of a tree",
        "Leaves change",
        "Bark",
        "Tree homes",
        "Leaf piles"
      ]
    },
    {
      "week": 32,
      "monday": "2027-10-04",
      "theme": "Squirrels & Nuts",
      "emoji": "🐿️",
      "verse": "Proverbs 6:8 — The ant stores food in summer.",
      "focus": [
        "Squirrels",
        "Acorns",
        "Hiding food",
        "Getting ready",
        "Tails and fur"
      ]
    },
    {
      "week": 33,
      "monday": "2027-10-11",
      "theme": "Pumpkins & Harvest",
      "emoji": "🎃",
      "verse": "Genesis 8:22 — Seedtime and harvest will not stop.",
      "focus": [
        "Pumpkin patch",
        "Inside a pumpkin",
        "Pumpkin seeds",
        "Harvest time",
        "Sharing the harvest"
      ]
    },
    {
      "week": 34,
      "monday": "2027-10-18",
      "theme": "Owls & Night Animals",
      "emoji": "🦉",
      "verse": "Psalm 121:4 — God never sleeps; He watches over you.",
      "focus": [
        "Owls",
        "Bats",
        "Raccoons",
        "Night eyes",
        "God watches us"
      ]
    },
    {
      "week": 35,
      "monday": "2027-10-25",
      "theme": "Scarecrows & Fields",
      "emoji": "🌾",
      "verse": "Matthew 9:37 — The harvest is plenty.",
      "focus": [
        "Fields",
        "Hay and straw",
        "Scarecrows",
        "Corn",
        "Thank you for farmers"
      ]
    },
    {
      "week": 36,
      "monday": "2027-11-01",
      "theme": "Animals Get Ready for Winter",
      "emoji": "🦔",
      "verse": "Ecclesiastes 3:1 — There is a time for everything.",
      "focus": [
        "Migration",
        "Hibernation",
        "Storing food",
        "Warm coats",
        "Winter homes"
      ]
    },
    {
      "week": 37,
      "monday": "2027-11-08",
      "theme": "Bread & Grain",
      "emoji": "🍞",
      "verse": "John 6:35 — Jesus is the bread of life.",
      "focus": [
        "Wheat",
        "Flour",
        "Baking bread",
        "Sharing bread",
        "Bread of life"
      ]
    },
    {
      "week": 38,
      "monday": "2027-11-15",
      "theme": "Thankful Hearts",
      "emoji": "🙏",
      "verse": "1 Thessalonians 5:18 — Give thanks in all things.",
      "focus": [
        "Thank you, God",
        "Thankful for family",
        "Thankful for food",
        "Thankful for friends",
        "Thank-you notes"
      ]
    },
    {
      "week": 39,
      "monday": "2027-11-22",
      "theme": "Thanksgiving Table",
      "emoji": "🦃",
      "verse": "Psalm 100:4 — Enter His gates with thanksgiving.",
      "focus": [
        "Gathering together",
        "Setting the table",
        "Harvest foods",
        "Helping cook",
        "Thanksgiving prayer"
      ]
    },
    {
      "week": 40,
      "monday": "2027-11-29",
      "theme": "Advent: Waiting & Hope",
      "emoji": "🕯️",
      "verse": "Isaiah 9:6 — For to us a child is born.",
      "focus": [
        "Waiting",
        "Candles of hope",
        "Getting ready",
        "Light in the dark",
        "Joy is coming"
      ]
    },
    {
      "week": 41,
      "monday": "2027-12-06",
      "theme": "Evergreens & Pinecones",
      "emoji": "🌲",
      "verse": "Isaiah 40:8 — God's word lasts forever.",
      "focus": [
        "Evergreen trees",
        "Pinecones",
        "Needles",
        "Winter birds in trees",
        "Ever-lasting love"
      ]
    },
    {
      "week": 42,
      "monday": "2027-12-13",
      "theme": "Shepherds & Sheep",
      "emoji": "🐑",
      "verse": "Psalm 23:1 — The Lord is my shepherd.",
      "focus": [
        "Sheep",
        "Shepherds",
        "Wool",
        "Lost sheep",
        "Angels' news"
      ]
    },
    {
      "week": 43,
      "monday": "2027-12-20",
      "theme": "Jesus Is Born",
      "emoji": "⭐",
      "verse": "Luke 2:11 — A Savior is born to you.",
      "focus": [
        "Mary and Joseph",
        "The stable",
        "The star",
        "Shepherds visit",
        "Happy birthday, Jesus"
      ]
    },
    {
      "week": 44,
      "monday": "2027-12-27",
      "theme": "New Year, New Beginnings",
      "emoji": "🎉",
      "verse": "Lamentations 3:23 — His mercies are new every morning.",
      "focus": [
        "A new year",
        "Calendars",
        "Growing up",
        "Good habits",
        "God is with us"
      ]
    },
    {
      "week": 45,
      "monday": "2028-01-03",
      "theme": "Snow & Ice",
      "emoji": "❄️",
      "verse": "Isaiah 1:18 — White as snow.",
      "focus": [
        "Snowflakes",
        "Ice melts",
        "Cold and warm",
        "Snow tracks",
        "Winter clothes"
      ]
    },
    {
      "week": 46,
      "monday": "2028-01-10",
      "theme": "Winter Birds & Feeders",
      "emoji": "🐦",
      "verse": "Luke 12:24 — God feeds the ravens.",
      "focus": [
        "Cardinals",
        "Bird feeders",
        "Bird tracks",
        "Keeping warm",
        "Feeding birds"
      ]
    },
    {
      "week": 47,
      "monday": "2028-01-17",
      "theme": "Kindness & Helping",
      "emoji": "💛",
      "verse": "Ephesians 4:32 — Be kind to one another.",
      "focus": [
        "Kind hands",
        "Kind words",
        "Everyone is welcome",
        "Helping hands",
        "Peacemakers"
      ]
    },
    {
      "week": 48,
      "monday": "2028-01-24",
      "theme": "Mittens, Wool & Warmth",
      "emoji": "🧤",
      "verse": "Proverbs 31:21 — Her family is clothed warmly.",
      "focus": [
        "Mittens",
        "Wool",
        "Blankets",
        "Hot cocoa",
        "Warm hearts"
      ]
    },
    {
      "week": 49,
      "monday": "2028-01-31",
      "theme": "Shadows & Groundhogs",
      "emoji": "🦫",
      "verse": "Psalm 91:1 — Rest in the shadow of the Almighty.",
      "focus": [
        "Groundhogs",
        "Shadows",
        "Burrows",
        "Light sources",
        "Predicting spring"
      ]
    },
    {
      "week": 50,
      "monday": "2028-02-07",
      "theme": "Hearts & Love",
      "emoji": "❤️",
      "verse": "1 John 4:19 — We love because He first loved us.",
      "focus": [
        "God's love",
        "Loving family",
        "Loving friends",
        "Valentine cards",
        "Love is kind"
      ]
    },
    {
      "week": 51,
      "monday": "2028-02-14",
      "theme": "Bears & Hibernation",
      "emoji": "🐻",
      "verse": "Psalm 127:2 — God gives rest to those He loves.",
      "focus": [
        "Bears",
        "Caves and dens",
        "Sleeping all winter",
        "Bear tracks",
        "Rest is good"
      ]
    },
    {
      "week": 52,
      "monday": "2028-02-21",
      "theme": "Getting Ready for Spring",
      "emoji": "🌷",
      "verse": "Song of Songs 2:12 — Flowers appear on the earth.",
      "focus": [
        "First buds",
        "Bulbs",
        "Robins return",
        "Lent is coming: talking to God",
        "Spring is coming"
      ]
    }
  ]
};
