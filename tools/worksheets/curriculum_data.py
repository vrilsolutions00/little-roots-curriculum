"""Rich, developmentally differentiated curriculum metadata for Little Roots Weeks 1-7 (+ clean fallbacks for 8-52)."""

CLASSROOMS = {
    1: {
        "code": "C1",
        "label": "Classroom 1",
        "ages": "Age 2",
        "band": "toddler",
        "accent": "#C4704A",
        "tint": "#FDF3EE",
        "border": "#E8C6B5",
    },
    2: {
        "code": "C2",
        "label": "Classroom 2",
        "ages": "Ages 2–3",
        "band": "young",
        "accent": "#B9851E",
        "tint": "#FBF6E8",
        "border": "#E8D7AE",
    },
    3: {
        "code": "C3",
        "label": "Classroom 3",
        "ages": "Age 3",
        "band": "preschool",
        "accent": "#4F7D3E",
        "tint": "#F1F7EE",
        "border": "#C5DDBE",
    },
    4: {
        "code": "C4",
        "label": "Classroom 4",
        "ages": "Age 4 · Pre-K",
        "band": "prek",
        "accent": "#287260",
        "tint": "#EDF6F3",
        "border": "#B8DBD1",
    },
    5: {
        "code": "C5",
        "label": "Classroom 5",
        "ages": "Ages 5–6 · K-Ready",
        "band": "kready",
        "accent": "#44678C",
        "tint": "#EEF3F8",
        "border": "#C1D2E3",
    },
}

SUBJECTS = {
    "LITERACY": {"slug": "literacy", "title": "Literacy & Language"},
    "MATH": {"slug": "math", "title": "Math & Counting"},
    "DISCOVERY": {"slug": "discovery", "title": "Theme Discovery"},
}

DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

# Real Tennessee Early Learning Developmental Standards (TN-ELDS) by classroom & subject
TN_ELDS = {
    1: {
        "LITERACY": ("LE.13-24.1", "Respond to familiar words, pictures, and sounds"),
        "MATH": ("MA.13-24.1", "Explore basic shapes, sizes, and quantity with hands"),
        "DISCOVERY": ("S.13-24.1", "Explore the natural world through sensory play"),
    },
    2: {
        "LITERACY": ("LE.25-36.2", "Match spoken words to pictures and practice pre-writing strokes"),
        "MATH": ("MA.25-36.2", "Count small sets (1–3) and trace simple shapes"),
        "DISCOVERY": ("S.25-36.1", "Notice and compare living things in nature"),
    },
    3: {
        "LITERACY": ("LE.37-48.3", "Recognize letter shapes and hear beginning speech sounds"),
        "MATH": ("MA.37-48.2", "Count objects 1–5 with one-to-one matching and AB patterns"),
        "DISCOVERY": ("S.37-48.1", "Observe, sort, and describe plants and animals"),
    },
    4: {
        "LITERACY": ("PK.FL.PA.2", "Isolate beginning sounds and form upper/lowercase letters"),
        "MATH": ("PK.CC.B.4", "Represent quantities 1–10 on ten-frames and compare lengths"),
        "DISCOVERY": ("PK.RL.KID.2", "Retell a sequence of events using First, Next, and Then"),
    },
    5: {
        "LITERACY": ("K.FL.PWR.3", "Decode CVC words, read short passages, and write a sentence"),
        "MATH": ("K.OA.A.1", "Represent and solve addition and subtraction within 10"),
        "DISCOVERY": ("K.W.TTP.2", "Observe, label a diagram, and write an informative sentence"),
    },
}

# Detailed day-by-day content for Weeks 1–7
# Each week has 5 day dicts:
#   icon, icon2, icon3, letter, word, cvc (3 CVC words), shape,
#   sort_a, sort_b, retell (3 steps), labels (3 diagram labels),
#   passage (3 short sentences), q1, q2
WEEK_CONTENT = {
    1: [  # Seeds & Sprouts
        {
            "icon": "seed", "icon2": "pot", "icon3": "sun", "letter": "S", "word": "Seed",
            "cvc": ["sun", "pot", "bud"], "shape": "Circle",
            "sort_a": "Seeds", "sort_b": "Pots",
            "retell": ["Put soil in a pot", "Drop a tiny seed in", "Give it warm sun"],
            "labels": ["seed", "soil", "pot"],
            "passage": "Sam has a tiny seed. He puts it in a red pot. The warm sun helps it grow.",
            "q1": "What does Sam put in the pot?", "q2": "What helps the seed grow?",
        },
        {
            "icon": "root", "icon2": "seed", "icon3": "pot", "letter": "R", "word": "Root",
            "cvc": ["dig", "mud", "pod"], "shape": "Square",
            "sort_a": "Roots", "sort_b": "Seeds",
            "retell": ["The seed wakes up", "Little roots grow down", "Roots drink cool water"],
            "labels": ["leaf", "stem", "roots"],
            "passage": "A seed sits in the mud. Tiny roots dig down low. Roots sip water for the plant.",
            "q1": "Where do the roots grow?", "q2": "What do roots sip?",
        },
        {
            "icon": "sprout", "icon2": "leaf", "icon3": "sun", "letter": "L", "word": "Leaf",
            "cvc": ["bud", "sun", "top"], "shape": "Triangle",
            "sort_a": "Sprouts", "sort_b": "Leaves",
            "retell": ["A stem pokes up", "Two green leaves open", "The sprout reaches the sun"],
            "labels": ["leaf", "stem", "soil"],
            "passage": "Pop! A green bud is on top. It has two soft leaves. The sprout loves the sun.",
            "q1": "How many leaves does the sprout have?", "q2": "What does the sprout love?",
        },
        {
            "icon": "watering_can", "icon2": "drop", "icon3": "sprout", "letter": "W", "word": "Water",
            "cvc": ["wet", "cup", "sip"], "shape": "Star",
            "sort_a": "Water", "sort_b": "Plants",
            "retell": ["Fill the watering can", "Pour gentle drops", "The thirsty plant perks up"],
            "labels": ["spout", "handle", "drops"],
            "passage": "Meg fills her cup with water. She gets the dry soil wet. Now the plant can sip!",
            "q1": "What does Meg fill?", "q2": "How does the soil feel now?",
        },
        {
            "icon": "pot", "icon2": "sprout", "icon3": "watering_can", "letter": "P", "word": "Plant",
            "cvc": ["pot", "pat", "sun"], "shape": "Heart",
            "sort_a": "Garden Tools", "sort_b": "Growing Plants",
            "retell": ["Scoop dirt into a pot", "Pat the seed softly", "Watch our plant grow!"],
            "labels": ["sprout", "rim", "pot"],
            "passage": "We pat the soil in our pot. We set the pot in the sun. God makes our garden grow!",
            "q1": "Where do we set the pot?", "q2": "Who makes our garden grow?",
        },
    ],
    2: [  # Rain, Puddles & Mud
        {
            "icon": "cloud", "icon2": "sun", "icon3": "drop", "letter": "C", "word": "Cloud",
            "cvc": ["fog", "sky", "big"], "shape": "Circle",
            "sort_a": "Clouds", "sort_b": "Suns",
            "retell": ["White clouds float high", "Clouds turn gray and full", "Rain begins to fall"],
            "labels": ["cloud", "sky", "drop"],
            "passage": "A big cloud sits in the sky. It holds lots of drops. Soon it will rain on us.",
            "q1": "What sits in the sky?", "q2": "What does the cloud hold?",
        },
        {
            "icon": "drop", "icon2": "cloud", "icon3": "puddle", "letter": "D", "word": "Drop",
            "cvc": ["wet", "tap", "tip"], "shape": "Triangle",
            "sort_a": "Raindrops", "sort_b": "Clouds",
            "retell": ["Drip, drop from the sky", "Rain taps the window", "Flowers drink the rain"],
            "labels": ["cloud", "rain", "drop"],
            "passage": "Tap, tap! Wet drops hit the roof. They tip off the green leaf. Drip, drop, splash!",
            "q1": "What hits the roof?", "q2": "What sound do the drops make?",
        },
        {
            "icon": "puddle", "icon2": "boot", "icon3": "drop", "letter": "P", "word": "Puddle",
            "cvc": ["hop", "wet", "fun"], "shape": "Square",
            "sort_a": "Puddles", "sort_b": "Boots",
            "retell": ["Put on yellow boots", "Find a shiny puddle", "Hop in with a big splash!"],
            "labels": ["boot", "splash", "puddle"],
            "passage": "Ben has his boots on. He can hop in a wet puddle. Splash! Rainy play is fun.",
            "q1": "What does Ben wear?", "q2": "What does Ben do in the puddle?",
        },
        {
            "icon": "boot", "icon2": "puddle", "icon3": "worm", "letter": "M", "word": "Mud",
            "cvc": ["mud", "dig", "tub"], "shape": "Star",
            "sort_a": "Rain Gear", "sort_b": "Mud Play",
            "retell": ["Rain mixes with dirt", "Squishy mud pies form", "Wash hands clean inside"],
            "labels": ["top", "boot", "sole"],
            "passage": "Rain and dirt make soft mud. We dig and pat a mud pie. Then we wash in the tub.",
            "q1": "What makes soft mud?", "q2": "What do we make with mud?",
        },
        {
            "icon": "rainbow", "icon2": "sun", "icon3": "cloud", "letter": "R", "word": "Rainbow",
            "cvc": ["red", "sun", "arc"], "shape": "Heart",
            "sort_a": "Rainbows", "sort_b": "Clouds",
            "retell": ["The rain slows down", "Bright sun peeks out", "A rainbow shines in the sky"],
            "labels": ["red", "sun", "arch"],
            "passage": "The sun is out after the rain. Look up! A red, gold, and blue rainbow shines bright.",
            "q1": "When does the rainbow appear?", "q2": "Name one color in the rainbow.",
        },
    ],
    3: [  # Birds & Nests
        {
            "icon": "bird", "icon2": "leaf", "icon3": "sun", "letter": "B", "word": "Bird",
            "cvc": ["hop", "red", "sun"], "shape": "Circle",
            "sort_a": "Birds", "sort_b": "Leaves",
            "retell": ["A bird lands on a branch", "It hops on the grass", "It flaps up to the sky"],
            "labels": ["beak", "wing", "tail"],
            "passage": "A red bird sits in the sun. It can hop on the green grass. Flap, flap, up it goes!",
            "q1": "What color is the bird?", "q2": "Where does the bird hop?",
        },
        {
            "icon": "feather", "icon2": "bird", "icon3": "leaf", "letter": "F", "word": "Feather",
            "cvc": ["fan", "fin", "fit"], "shape": "Triangle",
            "sort_a": "Feathers", "sort_b": "Leaves",
            "retell": ["Find a soft feather", "Feel how light it is", "Blow it gently in the air"],
            "labels": ["tip", "quill", "plume"],
            "passage": "Feathers keep a bird warm and dry. They fan out wide to help it fly. So soft and light!",
            "q1": "How do feathers help a bird?", "q2": "How does a feather feel?",
        },
        {
            "icon": "nest", "icon2": "bird", "icon3": "feather", "letter": "N", "word": "Nest",
            "cvc": ["bed", "cup", "log"], "shape": "Square",
            "sort_a": "Nests", "sort_b": "Birds",
            "retell": ["Gather twigs and grass", "Weave a cozy round cup", "Tuck the nest in a tree"],
            "labels": ["twigs", "eggs", "cup"],
            "passage": "The mama bird builds a cozy nest. It is shaped like a warm cup. What a safe bed!",
            "q1": "Who builds the nest?", "q2": "What shape is the nest like?",
        },
        {
            "icon": "egg", "icon2": "nest", "icon3": "bird", "letter": "E", "word": "Egg",
            "cvc": ["hen", "egg", "nap"], "shape": "Star",
            "sort_a": "Eggs", "sort_b": "Nests",
            "retell": ["Three tiny eggs rest", "Mama bird keeps them warm", "Tap, tap—a chick hatches!"],
            "labels": ["shell", "spots", "egg"],
            "passage": "A hen sits on a speckled egg. The baby chick takes a nap inside. Soon it will tap out!",
            "q1": "Who sits on the egg?", "q2": "What is inside the egg?",
        },
        {
            "icon": "music_note", "icon2": "bird", "icon3": "sun", "letter": "S", "word": "Song",
            "cvc": ["hum", "fun", "sun"], "shape": "Heart",
            "sort_a": "Songs", "sort_b": "Birds",
            "retell": ["Morning sun rises", "Birds sing sweet notes", "We sing along happily"],
            "labels": ["stem", "beam", "note"],
            "passage": "Tweet, tweet! Birds sing in the morning sun. We can hum a happy song too. God hears us!",
            "q1": "When do the birds sing?", "q2": "What can we do with the birds?",
        },
    ],
    4: [  # He Is Risen: New Life
        {
            "icon": "palm", "icon2": "sun", "icon3": "heart", "letter": "P", "word": "Palm",
            "cvc": ["joy", "big", "hat"], "shape": "Circle",
            "sort_a": "Palm Leaves", "sort_b": "Hearts",
            "retell": ["Wave green palm branches", "Shout Hosanna with joy", "Welcome Jesus the King"],
            "labels": ["frond", "stem", "leaf"],
            "passage": "The crowd waves big green palms. Kids shout with joy for Jesus! Hosanna to the King!",
            "q1": "What does the crowd wave?", "q2": "How do the kids feel?",
        },
        {
            "icon": "heart", "icon2": "flower", "icon3": "sun", "letter": "J", "word": "Jesus",
            "cvc": ["hug", "kid", "pal"], "shape": "Heart",
            "sort_a": "Hearts", "sort_b": "Flowers",
            "retell": ["Jesus welcomes children", "He shares His big love", "We show love to friends"],
            "labels": ["love", "kind", "heart"],
            "passage": "Jesus loves every kid so much. He is our very best pal. We can share His love today!",
            "q1": "Who does Jesus love?", "q2": "What can we share today?",
        },
        {
            "icon": "cross", "icon2": "heart", "icon3": "flower", "letter": "C", "word": "Cross",
            "cvc": ["son", "god", "for"], "shape": "Square",
            "sort_a": "Crosses", "sort_b": "Hearts",
            "retell": ["Remember God's great love", "Jesus gave Himself for us", "Say thank You to Jesus"],
            "labels": ["beam", "post", "cross"],
            "passage": "God sent His Son, Jesus, out of love. The cross reminds us He cares for us always.",
            "q1": "Who did God send?", "q2": "What does the cross remind us?",
        },
        {
            "icon": "flower", "icon2": "sprout", "icon3": "butterfly", "letter": "F", "word": "Flower",
            "cvc": ["bud", "sun", "red"], "shape": "Triangle",
            "sort_a": "Flowers", "sort_b": "Sprouts",
            "retell": ["Winter sleeps quietly", "Spring buds open wide", "New life blooms everywhere"],
            "labels": ["petal", "center", "bloom"],
            "passage": "A red bud opens in the warm sun. Spring brings bright new life. Thank You, God!",
            "q1": "What opens in the warm sun?", "q2": "What season brings new life?",
        },
        {
            "icon": "sunrise", "icon2": "cross", "icon3": "flower", "letter": "R", "word": "Risen",
            "cvc": ["sun", "day", "joy"], "shape": "Star",
            "sort_a": "Sunrises", "sort_b": "Flowers",
            "retell": ["Bright Easter morning dawns", "The stone is rolled away", "He is risen! Celebrate!"],
            "labels": ["rays", "sun", "hill"],
            "passage": "The bright sun rises on Easter day. The tomb is empty! He is risen! What a day of joy!",
            "q1": "What happens on Easter day?", "q2": "Why are we full of joy?",
        },
    ],
    5: [  # Bugs & Crawlers
        {
            "icon": "ladybug", "icon2": "leaf", "icon3": "flower", "letter": "L", "word": "Ladybug",
            "cvc": ["bug", "red", "dot"], "shape": "Circle",
            "sort_a": "Ladybugs", "sort_b": "Leaves",
            "retell": ["Spot a red ladybug", "Count the black dots", "Watch it open its wings"],
            "labels": ["head", "shell", "dots"],
            "passage": "A red bug sits on a green leaf. It has four dark dots on its back. Fly, ladybug, fly!",
            "q1": "Where does the ladybug sit?", "q2": "What is on its back?",
        },
        {
            "icon": "ant", "icon2": "leaf", "icon3": "rock", "letter": "A", "word": "Ant",
            "cvc": ["ant", "run", "bit"], "shape": "Square",
            "sort_a": "Ants", "sort_b": "Rocks",
            "retell": ["One tiny ant finds food", "Friends march in a line", "Ants work together as a team"],
            "labels": ["head", "body", "legs"],
            "passage": "Ten ants run in a neat line. Each ant carries a tiny bit of food. Teamwork gets it done!",
            "q1": "How do the ants move?", "q2": "What do the ants carry?",
        },
        {
            "icon": "beetle", "icon2": "ladybug", "icon3": "ant", "letter": "B", "word": "Bug",
            "cvc": ["bug", "leg", "six"], "shape": "Triangle",
            "sort_a": "Beetles", "sort_b": "Ants",
            "retell": ["Look closely at an insect", "Count 1-2-3 on one side", "Count 4-5-6 legs in all!"],
            "labels": ["feeler", "shell", "legs"],
            "passage": "Look at that green bug! Count each tiny leg. One, two, three, four, five, six legs!",
            "q1": "What color is the bug?", "q2": "How many legs does an insect have?",
        },
        {
            "icon": "leaf", "icon2": "beetle", "icon3": "rock", "letter": "H", "word": "Home",
            "cvc": ["log", "web", "den"], "shape": "Star",
            "sort_a": "Bug Homes", "sort_b": "Bugs",
            "retell": ["Peek under a mossy log", "See tiny tunnels and leaves", "Put the log back gently"],
            "labels": ["vein", "stem", "leaf"],
            "passage": "Bugs live under a cool log or leaf. A spider spins a neat web. Every bug has a home.",
            "q1": "Where can bugs live?", "q2": "What does a spider spin?",
        },
        {
            "icon": "ladybug", "icon2": "ant", "icon3": "flower", "letter": "G", "word": "Gentle",
            "cvc": ["pat", "cup", "fun"], "shape": "Heart",
            "sort_a": "Garden Bugs", "sort_b": "Flowers",
            "retell": ["Walk softly in the grass", "Look with gentle eyes", "Say goodbye to our bug friends"],
            "labels": ["wing", "spot", "ant"],
            "passage": "We use gentle eyes on our bug hunt. We look, we smile, and we let bugs stay safe outside!",
            "q1": "How do we look at bugs?", "q2": "Where do we let bugs stay?",
        },
    ],
    6: [  # Rocks, Dirt & Worms
        {
            "icon": "rock", "icon2": "shovel", "icon3": "leaf", "letter": "R", "word": "Rock",
            "cvc": ["big", "top", "box"], "shape": "Circle",
            "sort_a": "Rocks", "sort_b": "Leaves",
            "retell": ["Find smooth and bumpy rocks", "Sort by big and small", "Stack three flat rocks"],
            "labels": ["edge", "smooth", "rock"],
            "passage": "Max has a big gray rock in his box. It feels smooth and cool. He puts a small rock on top.",
            "q1": "How does the rock feel?", "q2": "Where does Max put the small rock?",
        },
        {
            "icon": "shovel", "icon2": "pot", "icon3": "rock", "letter": "D", "word": "Dirt",
            "cvc": ["dig", "mud", "pit"], "shape": "Square",
            "sort_a": "Tools", "sort_b": "Rocks",
            "retell": ["Scoop rich brown soil", "Feel the cool crumbs", "Soil feeds every garden plant"],
            "labels": ["handle", "shaft", "blade"],
            "passage": "We dig a little pit in the brown soil. Rich dirt helps roots grow strong and deep!",
            "q1": "What do we dig in the soil?", "q2": "How does soil help roots?",
        },
        {
            "icon": "worm", "icon2": "rock", "icon3": "shovel", "letter": "W", "word": "Worm",
            "cvc": ["wig", "mud", "dig"], "shape": "Triangle",
            "sort_a": "Worms", "sort_b": "Rocks",
            "retell": ["A pink worm wiggles", "It tunnels through the soil", "Worms keep garden dirt healthy"],
            "labels": ["head", "rings", "tail"],
            "passage": "Wiggle, wiggle! A pink worm digs in the wet mud. Worms are super helpers in our garden!",
            "q1": "How does the worm move?", "q2": "Why are worms garden helpers?",
        },
        {
            "icon": "worm", "icon2": "root", "icon3": "ant", "letter": "U", "word": "Under",
            "cvc": ["den", "dig", "bug"], "shape": "Star",
            "sort_a": "Underground", "sort_b": "Above Ground",
            "retell": ["Look beneath the grass", "Roots and tunnels wind down", "Tiny creatures rest safely below"],
            "labels": ["grass", "tunnel", "roots"],
            "passage": "Under the grass is a busy world! Ants dig paths and worms make a cozy den in the soil.",
            "q1": "What is under the grass?", "q2": "Who makes paths in the soil?",
        },
        {
            "icon": "house", "icon2": "rock", "icon3": "sun", "letter": "H", "word": "House",
            "cvc": ["set", "big", "sun"], "shape": "Heart",
            "sort_a": "Houses", "sort_b": "Rocks",
            "retell": ["Choose a strong rock base", "Build walls steady and tall", "The house stands firm in rain!"],
            "labels": ["roof", "wall", "door"],
            "passage": "The wise builder set his house on a big rock. Wind blew and rain fell, but it stood firm!",
            "q1": "Where did the wise builder build?", "q2": "What happened when the rain fell?",
        },
    ],
    7: [  # Butterflies & Change
        {
            "icon": "caterpillar", "icon2": "leaf", "icon3": "sun", "letter": "C", "word": "Caterpillar",
            "cvc": ["bug", "bit", "fat"], "shape": "Circle",
            "sort_a": "Caterpillars", "sort_b": "Leaves",
            "retell": ["A tiny egg sits on a leaf", "A hungry caterpillar hatches", "Munch, munch—it grows big!"],
            "labels": ["head", "body", "feeler"],
            "passage": "A green caterpillar sits on a leaf. Munch, munch! It takes a big bit and grows so fast!",
            "q1": "Where does the caterpillar sit?", "q2": "What does the caterpillar do?",
        },
        {
            "icon": "cocoon", "icon2": "leaf", "icon3": "caterpillar", "letter": "N", "word": "Nap",
            "cvc": ["nap", "pod", "hid"], "shape": "Square",
            "sort_a": "Cocoons", "sort_b": "Caterpillars",
            "retell": ["The caterpillar hangs upside down", "It makes a cozy chrysalis", "Inside, it changes quietly"],
            "labels": ["twig", "silk", "pod"],
            "passage": "The caterpillar is ready for a long nap. It hides inside a safe green pod. Wait and see!",
            "q1": "What is the caterpillar ready for?", "q2": "Where does it hide?",
        },
        {
            "icon": "butterfly", "icon2": "flower", "icon3": "sun", "letter": "B", "word": "Butterfly",
            "cvc": ["fly", "sip", "sun"], "shape": "Triangle",
            "sort_a": "Butterflies", "sort_b": "Flowers",
            "retell": ["The chrysalis opens slowly", "Bright wings stretch and dry", "Flutter up to the flowers!"],
            "labels": ["wing", "body", "feeler"],
            "passage": "Pop! Out comes a bright butterfly. It warms its wings in the sun, then flies to sip sweet nectar!",
            "q1": "What comes out of the pod?", "q2": "Where does the butterfly warm its wings?",
        },
        {
            "icon": "butterfly", "icon2": "star", "icon3": "flower", "letter": "W", "word": "Wings",
            "cvc": ["dot", "red", "two"], "shape": "Star",
            "sort_a": "Butterflies", "sort_b": "Stars",
            "retell": ["Look at the left wing", "Look at the right wing", "Both sides match in symmetry!"],
            "labels": ["top wing", "body", "dot"],
            "passage": "Look at the butterfly wings. Both sides match with the same bright dots and shapes. What a pattern!",
            "q1": "What is special about both wings?", "q2": "What is on the wings?",
        },
        {
            "icon": "butterfly", "icon2": "caterpillar", "icon3": "cocoon", "letter": "G", "word": "Grow",
            "cvc": ["new", "big", "joy"], "shape": "Heart",
            "sort_a": "Butterflies", "sort_b": "Cocoons",
            "retell": ["First a tiny caterpillar", "Next a quiet chrysalis", "Then a brand-new butterfly!"],
            "labels": ["feeler", "wing", "body"],
            "passage": "First a bug, next a pod, then a brand-new butterfly! God helps us grow and change with joy!",
            "q1": "What is the last stage?", "q2": "Who helps us grow and change?",
        },
    ],
}


def tonight_at_home(week_theme: str, focus: str, word: str, classroom_id: int, subject: str) -> str:
    """Warm, concrete 2-minute parent prompt tied to the day's theme and classroom skill."""
    f_low = focus.lower().rstrip("?!.")
    if classroom_id == 1:
        if subject == "LITERACY":
            return f"Point to the picture together at dinner and say “{word}!” three happy times—clap once for each time your toddler echoes you."
        if subject == "MATH":
            return f"Go on a 2-minute shape hunt in your living room: touch two things that match today’s shape while talking about {f_low}."
        return f"Step outside for 2 minutes and let your child touch something connected to {f_low}; name its color and how it feels."
    if classroom_id == 2:
        if subject == "LITERACY":
            return f"Trace today’s path with a finger on the page, then say “{word}” together and spot one real-life clue about {f_low}."
        if subject == "MATH":
            return f"Count 1, 2, 3 snacks or toys at the table while chatting about today’s theme: {focus}."
        return f"Find one BIG item and one LITTLE item at home and ask your child to tell you what they learned about {f_low}."
    if classroom_id == 3:
        if subject == "LITERACY":
            return f"Ask your child to trace today’s letter in the air with their finger and name two things that start with the same sound as “{word}.”"
        if subject == "MATH":
            return f"Make an AB pattern on the kitchen counter with spoons and cups (or berries!), then count up to 5 together."
        return f"Take a 2-minute porch peek and ask your child to sort two nature finds while sharing one fact about {f_low}."
    if classroom_id == 4:
        if subject == "LITERACY":
            return f"Play “I Spy a Beginning Sound” on the drive home—find three things that begin with the same sound as “{word}.”"
        if subject == "MATH":
            return f"Use 10 pennies or dry pasta pieces to build today’s ten-frame number on the table, then measure a book with crayons!"
        return f"Ask your child to retell today’s “{focus}” story using First, Next, and Then while you listen at bedtime."
    # Classroom 5
    if subject == "LITERACY":
        return f"Have your child tap each sound dot and read tonight’s mini-passage aloud to you, then ask them their favorite detail about {f_low}."
    if subject == "MATH":
        return f"Make up one quick “{week_theme}” story problem at dinner (e.g., 4 + 3 or 8 − 2) and let your child solve it aloud."
    return f"Ask your child to share their Discovery Journal sentence and explain one label from today’s “{focus}” diagram."


ROOTED_MOMENTS = {
    1: "Take 3 slow 'grow tall like a sprout' breaths together—curl up like a seed, then stretch fingers up to the sun.",
    2: "Tap fingertips gently on knees like soft rain, then pause for one deep rainbow breath in and out.",
    3: "Spread arms wide like calm bird wings, inhale slowly, and float arms down on a gentle exhale.",
    4: "Place both hands over your heart, feel its steady beat, and name one thing you are thankful for today.",
    5: "Walk on tiptoes like gentle ants for 10 steps, then pause and notice two quiet sounds around you.",
    6: "Stand tall and steady like a strong rock—press both feet into the floor and take two deep belly breaths.",
    7: "Hug your knees like a cozy chrysalis, then open wide and flutter calm butterfly wings three times.",
}


def rooted_moment(week_num: int) -> str:
    return ROOTED_MOMENTS.get(week_num, "Take 3 slow, calm breaths together and notice one peaceful thing God made today.")
