import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';

// Types
interface KnowledgeCheck {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Concept {
  id: string;
  title: string;
  wisdom: string;
  explanation: string;
  alternateExplanation: string;
  helpfulTips: string[];
  visualType?: string;
  knowledgeChecks: KnowledgeCheck[];
}

interface Module {
  title: string;
  concepts: Concept[];
}

interface User {
  id: string;
  email: string;
}

interface ProgressRecord {
  concept_id: string;
  completed: boolean;
  score: number;
  confidence: number;
}

// Curriculum - 12 concepts in 4 modules
const modules: Module[] = [
  {
    title: "Module 1: You Are Stardust",
    concepts: [
      {
        id: 'stardust-origin',
        title: 'The Most Amazing Thing About You',
        wisdom: "You are not IN the universe - you ARE the universe, experiencing itself.",
        explanation: `Let me tell you something incredible about yourself...

Right now, you contain about 7 octillion atoms. And here's the mind-blowing part:

Every single one was forged inside a star.

Not our Sun - it's too young. YOUR atoms came from ancient giant stars that exploded billions of years before our solar system existed.

When these massive stars ran out of fuel, they exploded as supernovae - scattering their atoms across space like cosmic seeds.

Some of those atoms became Earth. And some became YOU.

The carbon in your muscles, the oxygen you breathe, the iron in your blood - all cooked up inside stars.

You're not just looking at the stars. You're made OF them.

As Carl Sagan said: "We are a way for the cosmos to know itself."

When we study chemistry, we're studying how stardust became YOU.`,
        alternateExplanation: `Think of it simply: Stars are atom factories.

Big stars get super hot inside. So hot that small atoms smash together and make bigger atoms.

When stars explode, they scatter these atoms everywhere - like cosmic confetti.

Those atoms eventually became planets, oceans, plants, animals... and you!

Every atom in your body was made inside a star billions of years ago.`,
        helpfulTips: [
          "Stars create atoms through nuclear fusion (smashing atoms together)",
          "Supernovae (exploding stars) scatter these atoms across space",
          "Your body contains atoms from many different ancient stars"
        ],
        visualType: 'stardust-journey',
        knowledgeChecks: [
          { id: 'so1', question: "Where were your atoms originally created?", options: ["On Earth", "In our Sun", "Inside ancient exploding stars", "In the Big Bang"], correct: 2, explanation: "Ancient stars! When they exploded as supernovae, they scattered atoms across space - eventually becoming you!" },
          { id: 'so2', question: "What event spread heavy elements like carbon across the universe?", options: ["Black holes", "Supernovae", "Meteor showers", "Solar flares"], correct: 1, explanation: "Supernovae! When giant stars die, they explode with incredible force, scattering all the elements they created." }
        ]
      },
      {
        id: 'carbon-creation',
        title: 'How Stars Make Carbon',
        wisdom: "Inside every star is a factory, fusing simple atoms into everything you're made of.",
        explanation: `How do stars make carbon? Let me take you inside a stellar core...

Deep inside a massive star, it's about 100 MILLION degrees. At these temperatures, atoms smash together and stick - this is nuclear fusion.

The recipe for carbon:

Step 1: Fuse hydrogen into helium
Step 2: The "Triple-Alpha Process" - THREE helium atoms smash together almost simultaneously

3 helium → 1 carbon + energy

This is incredibly rare! But stars are so massive it happens constantly.

Why does this matter for YOU?

Carbon has exactly 6 protons, which gives it unique properties. It can form 4 bonds with other atoms, creating incredibly complex molecules.

Without carbon from stars: No DNA, no proteins, no sugars, no YOU.

Every carbon atom in your body went through this exact process inside a star!`,
        alternateExplanation: `Stars make carbon by smashing smaller atoms together.

It works like this:
1. Hydrogen atoms fuse to make helium (2 protons)
2. Three helium atoms fuse to make carbon (6 protons)

This only happens at 100 million degrees - only inside stars!

Carbon is special because it has 6 protons, which lets it form 4 bonds. This makes it perfect for building complex molecules like DNA.`,
        helpfulTips: [
          "Carbon is made when 3 helium atoms fuse together",
          "This only happens at ~100 million degrees (inside stars)",
          "Carbon has 6 protons - this is what makes it carbon"
        ],
        visualType: 'star-fusion',
        knowledgeChecks: [
          { id: 'cc1', question: "What process creates carbon inside stars?", options: ["Chemical reactions", "Nuclear fusion (triple-alpha)", "Radioactive decay", "Lightning"], correct: 1, explanation: "Nuclear fusion! Three helium nuclei fuse together. This only happens at about 100 million degrees." },
          { id: 'cc2', question: "How many protons does carbon have?", options: ["4", "6", "8", "12"], correct: 1, explanation: "Carbon has exactly 6 protons! This number IS carbon's identity - it's what makes carbon carbon." }
        ]
      },
      {
        id: 'carbon-structure',
        title: 'Meet the Carbon Atom',
        wisdom: "Six protons, six electrons - a simple recipe that makes all of life possible.",
        explanation: `Let's zoom in and meet a carbon atom. Remember, this little guy was born inside a star!

THE NUCLEUS (center):
• 6 protons (positive charge)
• 6 neutrons (no charge)

The protons give carbon its identity. EVERY carbon atom has exactly 6 protons.

THE ELECTRONS (around it):
• 6 electrons (negative charge)

These electrons are where the magic happens! They're what allow carbon to connect with other atoms.

Here's something wild: the nucleus contains 99.9% of the atom's mass, but it's incredibly tiny. If the nucleus were a marble at center field, the electrons would be at the edge of the stadium!

Most of an atom is empty space. YOU are mostly empty space!

But those 6 electrons are what chemistry is all about - they're carbon's "hands" for connecting with other atoms.`,
        alternateExplanation: `A carbon atom is like a tiny solar system:

Center (nucleus): 6 protons + 6 neutrons
Around it: 6 electrons buzzing around

The protons are positive (+)
The electrons are negative (-)
They balance out, so the atom is neutral.

The 6 protons are what make it carbon. Change that number and it's a different element!`,
        helpfulTips: [
          "6 protons = carbon (this defines the element)",
          "Protons and neutrons are in the nucleus (center)",
          "Electrons orbit outside and do the bonding"
        ],
        visualType: 'carbon-atom-labeled',
        knowledgeChecks: [
          { id: 'cs1', question: "What's in the nucleus of a carbon atom?", options: ["Just protons", "Just electrons", "Protons and neutrons", "Protons and electrons"], correct: 2, explanation: "Protons and neutrons! The nucleus is the dense center. Electrons orbit outside." },
          { id: 'cs2', question: "Where is most of an atom's mass?", options: ["In the electrons", "In the nucleus", "Spread evenly", "In empty space"], correct: 1, explanation: "The nucleus has 99.9% of the mass, even though it's tiny! Atoms are mostly empty space." }
        ]
      }
    ]
  },
  {
    title: "Module 2: Where Electrons Live",
    concepts: [
      {
        id: 'electron-clouds',
        title: 'Electrons Are Weird (In the Best Way)',
        wisdom: "Forget planets orbiting. Reality is stranger and more beautiful.",
        explanation: `Here's where things get wonderfully weird...

You might imagine electrons orbiting like planets. Scientists thought so too at first. But nature had a surprise!

Electrons don't follow neat paths. Instead, they exist as "probability clouds" - fuzzy regions where an electron is LIKELY to be found.

Think of a hummingbird near a flower. It moves so fast you just see a blur. You can only say "it's probably somewhere in this region."

Electrons are like that, but weirder - they genuinely don't have a precise location until measured!

These probability clouds are called ORBITALS.

An orbital isn't a path. It's a 3D map showing where an electron is likely to be. Denser cloud = higher probability.

Why does this matter?

The SHAPE of electron clouds determines how atoms connect! When atoms bond, their clouds overlap and merge.`,
        alternateExplanation: `Electrons don't orbit like planets - they form fuzzy clouds.

Imagine spraying a hose around a ball. The water droplets are more dense near the ball, less dense far away. That's like an electron cloud!

We call these clouds "orbitals." They show where the electron probably is - not a path it follows.

Different orbitals have different shapes, and these shapes matter for how atoms bond together.`,
        helpfulTips: [
          "Orbitals are probability clouds, not paths",
          "Denser cloud = more likely to find the electron there",
          "Orbital shapes determine how atoms bond"
        ],
        visualType: 'probability-cloud',
        knowledgeChecks: [
          { id: 'ec1', question: "What is an orbital?", options: ["A circular path", "A probability region where electrons likely are", "The center of an atom", "A type of bond"], correct: 1, explanation: "A probability cloud! It shows where an electron is likely to be found, not a path it follows." },
          { id: 'ec2', question: "Why do orbital shapes matter?", options: ["They determine mass", "They determine how atoms bond", "They contain protons", "They create gravity"], correct: 1, explanation: "Orbital shapes determine bonding! When atoms connect, their electron clouds overlap." }
        ]
      },
      {
        id: 'schrodinger-shapes',
        title: 'The Shapes of Electron Clouds',
        wisdom: "Schrödinger's equation reveals the beautiful geometry of atoms.",
        explanation: `In 1926, physicist Schrödinger figured out the shapes of electron clouds.

His equation (Ĥψ = Eψ) predicts different orbital shapes:

s-orbitals: SPHERICAL (like a fuzzy ball)
• The simplest shape
• Electrons can be anywhere at a given distance

p-orbitals: TWO LOBES (like a figure-8 or dumbbell)
• Imagine two balloons tied at the nucleus
• Come in 3 orientations: x, y, and z directions

When scientists tested these predictions - Schrödinger was RIGHT!

Each orbital can hold at most 2 electrons (spinning opposite directions).

An s orbital: holds 2 electrons max
Three p orbitals: hold 6 electrons total (2 each)

This is why chemistry works - we can predict where electrons are!`,
        alternateExplanation: `Electron clouds come in specific shapes:

s-orbital = a sphere (ball shape)
• Simplest type
• Can hold 2 electrons

p-orbital = a dumbbell/figure-8 shape
• Has two lobes on opposite sides
• Comes in 3 orientations (x, y, z)
• Each can hold 2 electrons (6 total for all three)

Think of it like rooms in a house - each room (orbital) has a shape and can hold a certain number of people (electrons).`,
        helpfulTips: [
          "s-orbitals are spherical (ball-shaped)",
          "p-orbitals are dumbbell-shaped (two lobes)",
          "Each orbital holds max 2 electrons"
        ],
        visualType: 'orbital-shapes-detailed',
        knowledgeChecks: [
          { id: 'ss1', question: "What shape is an s-orbital?", options: ["Figure-8", "Spherical (ball)", "Cloverleaf", "Ring"], correct: 1, explanation: "Spherical! The electron can be at any angle from the nucleus - it's like a fuzzy ball." },
          { id: 'ss2', question: "What shape is a p-orbital?", options: ["Sphere", "Dumbbell/figure-8", "Cube", "Triangle"], correct: 1, explanation: "Dumbbell or figure-8! Two lobes on opposite sides of the nucleus." }
        ]
      },
      {
        id: 'carbon-orbitals',
        title: "Carbon's Electron Address",
        wisdom: "Carbon's 6 electrons live in specific orbitals - this arrangement makes life possible.",
        explanation: `Where do carbon's 6 electrons actually live?

Electrons fill orbitals from lowest to highest energy (like water flowing downhill).

CARBON'S ELECTRON CONFIGURATION: 1s² 2s² 2p²

Let me decode that:

1s² = First shell, s-orbital, 2 electrons (FULL)
2s² = Second shell, s-orbital, 2 electrons (FULL)  
2p² = Second shell, p-orbitals, 2 electrons (4 EMPTY SPOTS!)

The outer shell has 4 electrons and 4 empty spots.

This is EVERYTHING! Carbon can form exactly 4 bonds by sharing electrons with 4 other atoms.

This "4 bonds" feature makes carbon the master builder:
• Chains: C-C-C-C-C...
• Branches in any direction
• Rings and complex 3D shapes

DNA, proteins, sugars - all built on carbon's 4-bond framework!`,
        alternateExplanation: `Carbon has 6 electrons that fill up "rooms" (orbitals) in order:

Room 1 (1s): 2 electrons - FULL ✓
Room 2 (2s): 2 electrons - FULL ✓
Room 3 (2p): 2 electrons - but room fits 6!

So the outer shell has 2 + 2 = 4 electrons, with 4 empty spots.

Those 4 empty spots = 4 bonds carbon can make!

This is why carbon is so important - it can connect to 4 other atoms at once, building complex molecules.`,
        helpfulTips: [
          "1s² 2s² 2p² means: 2 + 2 + 2 = 6 electrons total",
          "The outer shell (2s + 2p) has 4 electrons and 4 empty spots",
          "4 empty spots = 4 bonds carbon can form"
        ],
        visualType: 'carbon-orbital-filling',
        knowledgeChecks: [
          { id: 'co1', question: "How many electrons in carbon's outer shell?", options: ["2", "4", "6", "8"], correct: 1, explanation: "4 electrons! Two in 2s and two in 2p. This leaves 4 empty spots for bonding." },
          { id: 'co2', question: "Why can carbon form 4 bonds?", options: ["It's the smallest", "It has 4 outer electrons with 4 empty spots", "It has no electrons", "It's radioactive"], correct: 1, explanation: "4 electrons + 4 empty spots = 4 possible bonds. This is carbon's superpower!" }
        ]
      }
    ]
  },
  {
    title: "Module 3: The Rules of Bonding",
    concepts: [
      {
        id: 'stability-drive',
        title: 'Why Atoms Connect',
        wisdom: "Atoms seek stability and completeness. Bonding is how they find it.",
        explanation: `Why do atoms bond at all?

Simple: Atoms want to be STABLE.

Atoms are happiest when their outer shell is completely full.

Look at noble gases - helium, neon, argon. They have full outer shells and almost never react. They're content as they are.

But carbon has 4 electrons in an outer shell that WANTS 8. It feels incomplete.

THE OCTET RULE: Atoms want 8 electrons in their outer shell (hydrogen wants 2).

How do they get there?

Option 1: STEAL electrons (ionic bonding)
• Sodium gives away 1 electron
• Chlorine takes it
• Result: table salt!

Option 2: SHARE electrons (covalent bonding)
• Carbon has 4, needs 4 more
• It SHARES with other atoms
• Both count shared electrons as "theirs"

Carbon loves to share - that's why it forms 4 covalent bonds!`,
        alternateExplanation: `Atoms bond because they want full outer shells.

Think of it like completing a puzzle - atoms want all 8 spots filled.

Two ways to do it:
1. GIVE or TAKE electrons (like salt - sodium gives, chlorine takes)
2. SHARE electrons (like carbon - both atoms share and both count them)

Carbon has 4 electrons and 4 empty spots. By sharing with 4 other atoms, everyone gets a full shell. Win-win!`,
        helpfulTips: [
          "Atoms want 8 electrons in their outer shell (octet rule)",
          "Covalent bonds = sharing electrons",
          "Carbon forms 4 covalent bonds to complete its octet"
        ],
        visualType: 'octet-sharing',
        knowledgeChecks: [
          { id: 'sd1', question: "Why do atoms form bonds?", options: ["To become heavier", "To fill their outer electron shells", "To release protons", "Random chance"], correct: 1, explanation: "To fill their shells! A full outer shell is the stable, comfortable state atoms want." },
          { id: 'sd2', question: "In covalent bonds, atoms:", options: ["Transfer electrons completely", "Share electrons", "Destroy electrons", "Create protons"], correct: 1, explanation: "Share! Both atoms contribute electrons and both count them as their own." }
        ]
      },
      {
        id: 'electronegativity',
        title: 'Tug-of-War for Electrons',
        wisdom: "Not all atoms share equally. Some pull harder, and this changes everything.",
        explanation: `When atoms share electrons, is it always fair? Not quite!

Some atoms are "greedier" - they pull harder on shared electrons. This is called ELECTRONEGATIVITY.

Think of tug-of-war:
• Equal pull → rope stays in middle
• Unequal pull → rope shifts toward stronger puller

ELECTRONEGATIVITY SCALE:
• Fluorine: 4.0 (strongest pull!)
• Oxygen: 3.5 (very strong)
• Carbon: 2.5 (medium)
• Hydrogen: 2.1 (weaker)

In water (H₂O):
• Oxygen: 3.5
• Hydrogen: 2.1
• Difference: 1.4 - significant!

Electrons spend more time near oxygen, creating partial charges:
• Oxygen becomes slightly negative (δ-)
• Hydrogens become slightly positive (δ+)

This is a POLAR BOND. Water's polarity is why it dissolves things and supports life!`,
        alternateExplanation: `Some atoms pull harder on shared electrons than others.

It's like tug-of-war - the stronger puller gets the rope closer to them.

In water:
• Oxygen pulls HARD on the shared electrons
• Hydrogen pulls weakly
• So electrons spend more time near oxygen

This makes oxygen slightly negative and hydrogen slightly positive. We call this a "polar" bond.

Water's polarity is why it's such a good solvent and why life depends on it!`,
        helpfulTips: [
          "Electronegativity = how strongly an atom pulls on shared electrons",
          "Oxygen pulls harder than hydrogen → polar bond",
          "Polar bonds create slight charges (δ+ and δ-)"
        ],
        visualType: 'electronegativity-tugofwar',
        knowledgeChecks: [
          { id: 'en1', question: "What is electronegativity?", options: ["Number of electrons", "Pulling power on shared electrons", "Nuclear charge", "Atom size"], correct: 1, explanation: "Pulling power! Atoms with high electronegativity tug electrons toward themselves." },
          { id: 'en2', question: "In water, which atom is slightly negative?", options: ["Hydrogen", "Oxygen", "They're equal", "Neither"], correct: 1, explanation: "Oxygen! It pulls electrons closer, becoming slightly negative (δ-)." }
        ]
      },
      {
        id: 'bond-types',
        title: 'Single, Double, and Triple Bonds',
        wisdom: "Share more electrons = stronger bond. Simple as that.",
        explanation: `Carbon can share electrons in different ways:

SINGLE BOND (1 pair shared)
• Written: C—C
• FLEXIBLE - atoms can rotate
• Like holding one hand - you can still move

DOUBLE BOND (2 pairs shared)
• Written: C=C
• RIGID - no rotation!
• Shorter and stronger
• Like holding both hands - locked in place

TRIPLE BOND (3 pairs shared)
• Written: C≡C
• Very rigid and very strong
• Shortest carbon-carbon bond

Comparing:
             Length    Strength    Rotation?
Single:      Longest   Weakest     Yes
Double:      Medium    Medium      No
Triple:      Shortest  Strongest   No

Why it matters:
• Fats with single bonds → flexible, often liquid
• Double bonds → more rigid
• DNA backbone → single bonds → can twist and coil`,
        alternateExplanation: `Think of bonds like holding hands:

Single bond: One hand → can still swing arms (flexible)
Double bond: Both hands → harder to move (rigid)
Triple bond: Bear hug → very locked in place

More sharing = stronger bond, shorter distance, less flexibility.

This is why some molecules are floppy (lots of single bonds) and others are stiff (double/triple bonds).`,
        helpfulTips: [
          "Single bonds rotate; double and triple bonds don't",
          "More shared electrons = shorter, stronger bond",
          "Bond type affects whether molecules are flexible or rigid"
        ],
        visualType: 'bond-comparison',
        knowledgeChecks: [
          { id: 'bt1', question: "Which bond is shortest and strongest?", options: ["Single", "Double", "Triple", "All equal"], correct: 2, explanation: "Triple! More shared electrons pull atoms closer together." },
          { id: 'bt2', question: "What makes double bonds different from single?", options: ["Different atoms", "They're rigid - no rotation", "They're weaker", "Only form with hydrogen"], correct: 1, explanation: "Rigidity! Double and triple bonds lock atoms in place. Single bonds allow rotation." }
        ]
      }
    ]
  },
  {
    title: "Module 4: Molecular Shapes",
    concepts: [
      {
        id: 'vsepr-shapes',
        title: 'Why Molecules Have Shapes',
        wisdom: "Electrons repel like cats in a room - they spread out as far as possible.",
        explanation: `Here's a simple rule that predicts ANY molecule's shape:

ELECTRONS REPEL EACH OTHER

That's it! Electron pairs push away from each other, arranging to be as far apart as possible.

This is called VSEPR ("vesper"): Valence Shell Electron Pair Repulsion

Like balloons tied at one point - they naturally spread out.

THE SHAPES:

2 electron groups → LINEAR (180°)
• Straight line

3 electron groups → TRIGONAL PLANAR (120°)
• Flat, Y-shaped

4 electron groups → TETRAHEDRAL (109.5°)
• 3D pyramid-like shape

BUT LONE PAIRS CHANGE THINGS!

Unbonded electrons ("lone pairs") repel MORE strongly:

• 4 groups, 0 lone pairs: Tetrahedral (109.5°)
• 4 groups, 1 lone pair: Pyramidal (~107°)
• 4 groups, 2 lone pairs: BENT (~104.5°)

Water has 2 lone pairs → bent shape!`,
        alternateExplanation: `Electron pairs hate being close together - they push apart like magnets with the same pole.

This pushing determines molecular shapes:

2 pairs → straight line (180° apart)
3 pairs → flat triangle (120° apart)
4 pairs → 3D pyramid (109.5° apart)

But unbonded electrons (lone pairs) push extra hard! They squeeze bonded atoms closer together.

Water has 2 lone pairs that push its hydrogen atoms together, making a bent shape instead of a straight line.`,
        helpfulTips: [
          "Electron pairs repel and spread as far apart as possible",
          "4 bonding pairs = tetrahedral shape (109.5°)",
          "Lone pairs push extra hard, squeezing bonds together"
        ],
        visualType: 'vsepr-shapes',
        knowledgeChecks: [
          { id: 'vs1', question: "Why do molecules have specific shapes?", options: ["Atom sizes", "Electron pairs repel each other", "Random", "Gravity"], correct: 1, explanation: "Electron repulsion! Pairs push apart as far as possible, creating predictable shapes." },
          { id: 'vs2', question: "What shape is methane (CH₄)?", options: ["Linear", "Flat square", "Tetrahedral", "Bent"], correct: 2, explanation: "Tetrahedral! 4 bonding pairs spread out in 3D at 109.5° angles." }
        ]
      },
      {
        id: 'water-structure',
        title: "Water: A Bent Miracle",
        wisdom: "Water's bent shape makes life possible. It's that simple and that profound.",
        explanation: `Let's understand water - arguably life's most important molecule!

WATER (H₂O):
• Oxygen needs 2 electrons
• Each hydrogen needs 1
• They share → 2 O-H bonds

But oxygen has extra electrons!
• 6 outer electrons total
• 2 used for bonding
• 4 left over as TWO LONE PAIRS

So oxygen has 4 electron groups:
• 2 bonding pairs (to H's)
• 2 lone pairs (unbonded)

THE SHAPE:
With 4 groups → starts as tetrahedral
But lone pairs push extra hard → squeezes to 104.5°
Result: BENT shape!

WHY THIS MATTERS:

Because water is bent, it's POLAR:
• O-H dipoles don't cancel out
• Oxygen end is negative
• Hydrogen end is positive

If water were linear, dipoles would cancel - no polarity!

Water's polarity means it dissolves things, sticks to itself, and supports all life on Earth.`,
        alternateExplanation: `Water looks simple (H₂O) but its shape is special.

Oxygen has 4 pairs of electrons around it:
• 2 pairs bonded to hydrogens
• 2 pairs just sitting there (lone pairs)

The lone pairs push extra hard on the bonded pairs, squeezing the H-O-H angle to 104.5°.

This makes water BENT, not straight.

Because it's bent, water is polar (one end positive, one end negative). This polarity is why water is so good at dissolving things and why life depends on it.`,
        helpfulTips: [
          "Oxygen has 2 bonding pairs + 2 lone pairs = 4 groups",
          "Lone pairs squeeze the angle to 104.5° → bent shape",
          "Bent shape → polar molecule → water's special properties"
        ],
        visualType: 'water-detailed',
        knowledgeChecks: [
          { id: 'ws1', question: "Why is water bent, not linear?", options: ["H atoms too big", "Oxygen's lone pairs push bonds together", "Always flexing", "No reason"], correct: 1, explanation: "Lone pairs! Oxygen's two unbonded pairs push extra hard, squeezing the H's together." },
          { id: 'ws2', question: "What makes water polar?", options: ["Contains oxygen", "Bent shape - dipoles don't cancel", "Has lone pairs", "All molecules are polar"], correct: 1, explanation: "The bent shape! If water were straight, the O-H dipoles would cancel out." }
        ]
      },
      {
        id: 'hybridization-intro',
        title: 'When Orbitals Mix',
        wisdom: "Nature blends orbital shapes to make perfect bonds - like mixing paint colors.",
        explanation: `Here's a puzzle: Carbon has different shaped orbitals (spherical s, dumbbell p). But in methane, all 4 C-H bonds are IDENTICAL.

How can different orbitals make identical bonds?

THE ANSWER: HYBRIDIZATION

When carbon bonds, its orbitals BLEND together like mixing paint!

Think of it like this:
• Blue paint (s orbital) + Yellow paint (p orbitals) = Green paint (hybrid orbitals)
• The result is something NEW with properties of both!

sp³ HYBRIDIZATION (what carbon does in methane):

Mix: 1 s orbital + 3 p orbitals
Result: 4 identical sp³ hybrid orbitals

These 4 new orbitals:
• Are all the same shape
• Point toward corners of a tetrahedron
• Are 109.5° apart
• Each forms one identical bond

This is why methane (CH₄) is perfectly tetrahedral with 4 equal bonds!

Carbon "remixes" its orbitals to create the perfect bonding arrangement.`,
        alternateExplanation: `Carbon has different types of orbitals (s = sphere, p = dumbbell).

But when it bonds, it mixes them together - like mixing paint colors to get a new color!

1 blue (s) + 3 yellow (p) = 4 green (sp³ hybrids)

These 4 new "green" orbitals are all identical and point to the corners of a tetrahedron.

That's why methane (CH₄) has 4 identical bonds at 109.5° angles - carbon remixed its orbitals to make them all the same!`,
        helpfulTips: [
          "Hybridization = mixing orbital types to make new, equivalent orbitals",
          "sp³ = 1 s + 3 p → 4 identical hybrids",
          "This explains why methane has 4 identical bonds"
        ],
        visualType: 'hybridization-visual',
        knowledgeChecks: [
          { id: 'hi1', question: "What is hybridization?", options: ["Atoms combining", "Orbitals mixing to form new equivalent orbitals", "Electrons changing charge", "Breaking bonds"], correct: 1, explanation: "Orbital mixing! Different orbital types blend to create new, identical hybrid orbitals." },
          { id: 'hi2', question: "In methane, carbon uses what hybridization?", options: ["sp", "sp²", "sp³", "None"], correct: 2, explanation: "sp³! One s + three p = four identical hybrid orbitals pointing to tetrahedron corners." }
        ]
      }
    ]
  }
];

// ============================================
// VISUALIZATIONS
// ============================================

const StardustJourneyVisual = () => (
  <div className="bg-gradient-to-b from-slate-900 via-indigo-900 to-slate-900 rounded-xl p-6">
    <div className="flex flex-col items-center space-y-3">
      <div className="text-center"><div className="text-4xl">⭐</div><p className="text-yellow-200 text-xs">Giant Star</p></div>
      <div className="text-xl text-yellow-400 animate-pulse">↓ fusion ↓</div>
      <div className="text-center"><div className="text-4xl">💥</div><p className="text-orange-200 text-xs">Supernova!</p></div>
      <div className="text-xl text-orange-400 animate-pulse">↓ scatter ↓</div>
      <div className="text-center"><div className="text-3xl">✨ ✨ ✨</div><p className="text-purple-200 text-xs">Stardust</p></div>
      <div className="text-xl text-purple-400 animate-pulse">↓ gravity ↓</div>
      <div className="text-center"><div className="text-4xl">🌍</div><p className="text-blue-200 text-xs">Earth Forms</p></div>
      <div className="text-xl text-blue-400 animate-pulse">↓ chemistry ↓</div>
      <div className="text-center"><div className="text-4xl">👤</div><p className="text-green-200 text-xs font-bold">YOU!</p></div>
    </div>
  </div>
);

const StarFusionVisual = () => (
  <div className="bg-gradient-to-r from-orange-900 via-red-900 to-orange-900 rounded-xl p-6">
    <p className="text-center text-orange-200 text-sm mb-4">Inside a Star: Triple-Alpha Process</p>
    <div className="flex items-center justify-center space-x-2 flex-wrap">
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white text-xl">+</span>
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white text-xl">+</span>
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white text-2xl mx-2">→</span>
      <div className="bg-gray-800 rounded-full w-14 h-14 flex items-center justify-center text-white font-bold text-lg border-2 border-gray-600">C</div>
      <span className="text-white text-xl ml-2">+ ⚡</span>
    </div>
    <p className="text-center text-orange-200 text-xs mt-4">3 Helium → 1 Carbon + Energy</p>
    <p className="text-center text-orange-300 text-xs">Temperature: ~100,000,000°C</p>
  </div>
);

const CarbonAtomLabeledVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="relative w-full h-48 flex items-center justify-center">
      <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg z-10">
        <div className="text-center"><div className="text-white text-xs font-bold">6p+</div><div className="text-white text-xs">6n</div></div>
      </div>
      <div className="absolute w-40 h-40 rounded-full border-2 border-dashed border-blue-400/30" />
      <div className="absolute w-32 h-32 rounded-full border-2 border-dashed border-blue-400/30" />
      {[15,85,50,50,30,70].map((top,i) => (
        <div key={i} className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: `${top}%`, left: i < 2 ? '50%' : i < 4 ? (i%2 ? '85%' : '15%') : (i%2 ? '75%' : '25%')}} />
      ))}
    </div>
    <div className="flex justify-center space-x-6 mt-4 text-xs">
      <div className="flex items-center"><div className="w-3 h-3 bg-red-500 rounded-full mr-2" /><span className="text-gray-300">Protons (+)</span></div>
      <div className="flex items-center"><div className="w-3 h-3 bg-gray-400 rounded-full mr-2" /><span className="text-gray-300">Neutrons</span></div>
      <div className="flex items-center"><div className="w-3 h-3 bg-blue-400 rounded-full mr-2" /><span className="text-gray-300">Electrons (-)</span></div>
    </div>
  </div>
);

const ProbabilityCloudVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="flex justify-around items-center">
      <div className="text-center">
        <div className="text-red-400 text-2xl mb-2">❌</div>
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 flex items-center justify-center"><div className="w-4 h-4 bg-orange-500 rounded-full" /></div>
          <svg className="w-full h-full"><ellipse cx="40" cy="40" rx="35" ry="35" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,4" /></svg>
          <div className="absolute w-3 h-3 bg-blue-400 rounded-full" style={{top: '10%', left: '45%'}} />
        </div>
        <p className="text-gray-400 text-xs mt-2">NOT a fixed orbit</p>
      </div>
      <div className="text-2xl text-gray-500">→</div>
      <div className="text-center">
        <div className="text-green-400 text-2xl mb-2">✓</div>
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 flex items-center justify-center"><div className="w-4 h-4 bg-orange-500 rounded-full z-10" /></div>
          <div className="absolute inset-0 bg-blue-500/10 rounded-full" />
          <div className="absolute inset-2 bg-blue-500/20 rounded-full" />
          <div className="absolute inset-4 bg-blue-500/30 rounded-full" />
          <div className="absolute inset-6 bg-blue-500/40 rounded-full" />
        </div>
        <p className="text-gray-400 text-xs mt-2">Probability cloud!</p>
      </div>
    </div>
    <p className="text-center text-blue-300 text-xs mt-4">Denser = higher probability of finding electron</p>
  </div>
);

const OrbitalShapesDetailedVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Orbital Shapes</p>
    <div className="flex justify-around items-start">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 bg-blue-500/30 rounded-full" />
          <div className="absolute inset-4 bg-blue-500/50 rounded-full" />
          <div className="absolute inset-8 bg-blue-500/70 rounded-full" />
        </div>
        <p className="text-blue-300 text-sm font-bold mt-2">s orbital</p>
        <p className="text-gray-400 text-xs">Spherical</p>
      </div>
      <div className="text-center">
        <div className="relative w-16 h-24 mx-auto flex flex-col items-center justify-center">
          <div className="w-10 h-10 bg-purple-500/60 rounded-full -mb-1" />
          <div className="w-3 h-3 bg-orange-500 rounded-full z-10" />
          <div className="w-10 h-10 bg-purple-500/60 rounded-full -mt-1" />
        </div>
        <p className="text-purple-300 text-sm font-bold mt-2">p orbital</p>
        <p className="text-gray-400 text-xs">Dumbbell</p>
      </div>
    </div>
  </div>
);

// FIXED: Correct orbital filling diagram for 1s² 2s² 2p²
const CarbonOrbitalFillingVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Carbon: 1s² 2s² 2p²</p>
    <div className="space-y-3">
      {/* 1s orbital - 2 electrons */}
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <span className="text-blue-300 font-mono font-bold w-12">1s²</span>
        <div className="flex space-x-1">
          <div className="w-8 h-8 bg-blue-500 rounded border-2 border-blue-400 flex items-center justify-center">
            <span className="text-white text-sm">↑↓</span>
          </div>
        </div>
        <span className="text-green-400 text-xs font-bold">FULL</span>
      </div>
      {/* 2s orbital - 2 electrons */}
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <span className="text-purple-300 font-mono font-bold w-12">2s²</span>
        <div className="flex space-x-1">
          <div className="w-8 h-8 bg-purple-500 rounded border-2 border-purple-400 flex items-center justify-center">
            <span className="text-white text-sm">↑↓</span>
          </div>
        </div>
        <span className="text-green-400 text-xs font-bold">FULL</span>
      </div>
      {/* 2p orbitals - 2 electrons in separate orbitals (Hund's rule) */}
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <span className="text-orange-300 font-mono font-bold w-12">2p²</span>
        <div className="flex space-x-1">
          <div className="w-8 h-8 bg-orange-500 rounded border-2 border-orange-400 flex items-center justify-center">
            <span className="text-white text-sm">↑</span>
          </div>
          <div className="w-8 h-8 bg-orange-500 rounded border-2 border-orange-400 flex items-center justify-center">
            <span className="text-white text-sm">↑</span>
          </div>
          <div className="w-8 h-8 border-2 border-dashed border-gray-500 rounded flex items-center justify-center">
            <span className="text-gray-500 text-xs">empty</span>
          </div>
        </div>
        <span className="text-yellow-400 text-xs font-bold">4 SPOTS LEFT</span>
      </div>
    </div>
    <div className="mt-4 bg-yellow-500/20 rounded-lg p-3 text-center">
      <p className="text-yellow-300 text-sm">Outer shell: 4 electrons + 4 empty spots = <strong>4 bonds!</strong></p>
    </div>
  </div>
);

const OctetSharingVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Sharing to Complete the Octet</p>
    <div className="flex items-center justify-center space-x-3">
      <div className="text-center">
        <div className="w-14 h-14 bg-gray-700 rounded-full flex items-center justify-center border-4 border-gray-600"><span className="text-white font-bold">C</span></div>
        <p className="text-gray-400 text-xs mt-1">has 4</p>
        <p className="text-yellow-300 text-xs">needs 4</p>
      </div>
      <span className="text-gray-400 text-xl">+</span>
      <div className="flex flex-col space-y-1">
        {[1,2,3,4].map(i => (<div key={i} className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>))}
      </div>
      <span className="text-gray-400 text-xl">→</span>
      <div className="text-center">
        <div className="relative w-20 h-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center z-10"><span className="text-white font-bold text-sm">C</span></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>
        </div>
        <p className="text-green-400 text-xs mt-1">CH₄</p>
      </div>
    </div>
  </div>
);

const ElectronegativityTugOfWarVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Tug-of-War for Electrons</p>
    <div className="flex items-center justify-center mb-4">
      <div className="text-center mr-2">
        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center"><span className="text-white font-bold">O</span></div>
        <p className="text-red-300 text-xs mt-1">3.5</p>
        <p className="text-red-200 text-xs">STRONG</p>
      </div>
      <div className="flex-1 mx-2 relative">
        <div className="h-2 bg-gray-600 rounded-full" />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-3 h-3 bg-blue-400 rounded-full shadow-lg" />
        <p className="text-center text-gray-400 text-xs mt-2">e⁻ pulled toward O</p>
      </div>
      <div className="text-center ml-2">
        <div className="w-9 h-9 bg-gray-300 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-sm">H</span></div>
        <p className="text-gray-400 text-xs mt-1">2.1</p>
        <p className="text-gray-400 text-xs">weak</p>
      </div>
    </div>
    <div className="bg-slate-800 rounded-lg p-3 text-center">
      <p className="text-gray-300 text-xs">Result: O is δ- (slightly negative)</p>
      <p className="text-gray-300 text-xs">H is δ+ (slightly positive)</p>
      <p className="text-blue-300 text-xs mt-1 font-bold">POLAR BOND</p>
    </div>
  </div>
);

const BondComparisonVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Bond Types</p>
    <div className="space-y-3">
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
          <div className="w-6 h-1 bg-gray-400" />
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
        </div>
        <div className="text-right"><p className="text-gray-300 text-sm">Single</p><p className="text-green-400 text-xs">Flexible ↻</p></div>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
          <div className="flex flex-col space-y-0.5"><div className="w-5 h-1 bg-blue-400" /><div className="w-5 h-1 bg-blue-400" /></div>
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
        </div>
        <div className="text-right"><p className="text-blue-300 text-sm">Double</p><p className="text-yellow-400 text-xs">Rigid 🔒</p></div>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
          <div className="flex flex-col space-y-0.5"><div className="w-4 h-1 bg-purple-400" /><div className="w-4 h-1 bg-purple-400" /><div className="w-4 h-1 bg-purple-400" /></div>
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
        </div>
        <div className="text-right"><p className="text-purple-300 text-sm">Triple</p><p className="text-orange-400 text-xs">Very rigid 🔒🔒</p></div>
      </div>
    </div>
  </div>
);

const VSEPRShapesVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Shapes from Electron Repulsion</p>
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-slate-800 rounded-lg p-3 text-center">
        <div className="flex items-center justify-center mb-2">
          <div className="w-4 h-4 bg-gray-400 rounded-full" /><div className="w-6 h-0.5 bg-gray-500" />
          <div className="w-5 h-5 bg-blue-500 rounded-full" /><div className="w-6 h-0.5 bg-gray-500" />
          <div className="w-4 h-4 bg-gray-400 rounded-full" />
        </div>
        <p className="text-gray-300 text-xs font-bold">Linear</p><p className="text-gray-500 text-xs">180°</p>
      </div>
      <div className="bg-slate-800 rounded-lg p-3 text-center">
        <div className="relative w-14 h-14 mx-auto mb-2">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-blue-500 rounded-full z-10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-400 rounded-full" />
          <div className="absolute bottom-1 left-1 w-4 h-4 bg-gray-400 rounded-full" />
          <div className="absolute bottom-1 right-1 w-4 h-4 bg-gray-400 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-4 w-4 h-4 bg-gray-400 rounded-full" />
        </div>
        <p className="text-gray-300 text-xs font-bold">Tetrahedral</p><p className="text-gray-500 text-xs">109.5°</p>
      </div>
      <div className="bg-slate-800 rounded-lg p-3 text-center col-span-2">
        <div className="relative w-16 h-14 mx-auto mb-2">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-red-500 rounded-full z-10" />
          <div className="absolute top-2 left-1 w-5 h-5 bg-gray-300 rounded-full" />
          <div className="absolute top-2 right-1 w-5 h-5 bg-gray-300 rounded-full" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-purple-400/50 rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-purple-400/50 rounded-full" />
        </div>
        <p className="text-gray-300 text-xs font-bold">Bent (Water)</p>
        <p className="text-gray-500 text-xs">104.5° - lone pairs push!</p>
      </div>
    </div>
  </div>
);

const WaterDetailedVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Water: The Bent Molecule</p>
    <div className="relative w-44 h-44 mx-auto">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg z-10">
        <div className="text-center"><span className="text-white font-bold">O</span><span className="text-red-200 text-xs block">δ-</span></div>
      </div>
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-5 h-5 bg-purple-400/40 rounded-full blur-sm" />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-5 h-5 bg-purple-400/40 rounded-full blur-sm" />
      <div className="absolute top-6 left-2 w-11 h-11 bg-gradient-to-br from-gray-100 to-gray-300 rounded-full flex items-center justify-center shadow-lg">
        <div className="text-center"><span className="text-gray-800 font-bold">H</span><span className="text-blue-600 text-xs block">δ+</span></div>
      </div>
      <div className="absolute top-6 right-2 w-11 h-11 bg-gradient-to-br from-gray-100 to-gray-300 rounded-full flex items-center justify-center shadow-lg">
        <div className="text-center"><span className="text-gray-800 font-bold">H</span><span className="text-blue-600 text-xs block">δ+</span></div>
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-slate-800 px-2 py-1 rounded"><span className="text-yellow-300 text-sm font-medium">104.5°</span></div>
      <div className="absolute top-0 right-0 text-purple-300 text-xs">lone pairs</div>
    </div>
    <p className="text-center text-blue-300 text-xs mt-2">Bent shape → POLAR molecule!</p>
  </div>
);

// IMPROVED: Simpler hybridization visual with paint mixing analogy
const HybridizationVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Hybridization = Mixing Orbitals (Like Paint!)</p>
    <div className="space-y-4">
      {/* Before mixing */}
      <div className="bg-slate-800 rounded-lg p-3">
        <p className="text-gray-400 text-xs mb-2 text-center">BEFORE: Different orbital types</p>
        <div className="flex items-center justify-center space-x-3">
          <div className="text-center">
            <div className="w-10 h-10 bg-blue-500 rounded-full mx-auto" />
            <p className="text-blue-300 text-xs mt-1">1 × s</p>
            <p className="text-gray-500 text-xs">(sphere)</p>
          </div>
          <span className="text-gray-400 text-xl">+</span>
          <div className="text-center">
            <div className="flex space-x-1">
              <div className="w-6 h-10 bg-yellow-500 rounded-full" />
              <div className="w-6 h-10 bg-yellow-500 rounded-full" />
              <div className="w-6 h-10 bg-yellow-500 rounded-full" />
            </div>
            <p className="text-yellow-300 text-xs mt-1">3 × p</p>
            <p className="text-gray-500 text-xs">(dumbbells)</p>
          </div>
        </div>
      </div>
      
      {/* Arrow */}
      <div className="text-center text-2xl text-green-400">↓ mix together ↓</div>
      
      {/* After mixing */}
      <div className="bg-slate-800 rounded-lg p-3">
        <p className="text-gray-400 text-xs mb-2 text-center">AFTER: 4 identical hybrid orbitals</p>
        <div className="flex items-center justify-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-yellow-400 rounded-full shadow-lg" />
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-yellow-400 rounded-full shadow-lg" />
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-yellow-400 rounded-full shadow-lg" />
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-yellow-400 rounded-full shadow-lg" />
        </div>
        <p className="text-green-300 text-xs mt-2 text-center font-bold">4 × sp³ hybrids</p>
        <p className="text-gray-400 text-xs text-center">(all identical, pointing to tetrahedron corners)</p>
      </div>
    </div>
    <div className="mt-3 bg-green-500/20 rounded-lg p-2 text-center">
      <p className="text-green-300 text-xs">Blue + Yellow = Green (new color!)</p>
      <p className="text-green-300 text-xs">s + p = sp³ (new orbital type!)</p>
    </div>
  </div>
);

const getVisualization = (type?: string) => {
  switch (type) {
    case 'stardust-journey': return <StardustJourneyVisual />;
    case 'star-fusion': return <StarFusionVisual />;
    case 'carbon-atom-labeled': return <CarbonAtomLabeledVisual />;
    case 'probability-cloud': return <ProbabilityCloudVisual />;
    case 'orbital-shapes-detailed': return <OrbitalShapesDetailedVisual />;
    case 'carbon-orbital-filling': return <CarbonOrbitalFillingVisual />;
    case 'octet-sharing': return <OctetSharingVisual />;
    case 'electronegativity-tugofwar': return <ElectronegativityTugOfWarVisual />;
    case 'bond-comparison': return <BondComparisonVisual />;
    case 'vsepr-shapes': return <VSEPRShapesVisual />;
    case 'water-detailed': return <WaterDetailedVisual />;
    case 'hybridization-visual': return <HybridizationVisual />;
    default: return null;
  }
};

// ============================================
// HELPER COMPONENTS
// ============================================

const NebulaAvatar = ({ size = 'normal', isThinking = false }: { size?: 'small' | 'normal' | 'large', isThinking?: boolean }) => {
  const sizeClasses = { small: 'w-12 h-12', normal: 'w-24 h-24', large: 'w-32 h-32' };
  return <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 ${isThinking ? 'animate-pulse' : ''} shadow-lg`} style={{ boxShadow: '0 0 30px rgba(147, 51, 234, 0.5)' }} />;
};

const ConfidenceMeter = ({ value, onChange }: { value: number, onChange: (v: number) => void }) => {
  const labels = ['Lost', 'Confused', 'Getting it', 'Confident', 'Got this!'];
  const emojis = ['😵', '🤔', '😐', '🙂', '😎'];
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-green-500'];
  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-bold text-gray-800 text-sm">How are you feeling?</h4>
        <span className="text-2xl">{emojis[value - 1]}</span>
      </div>
      <div className="flex justify-between mb-2">
        {[1, 2, 3, 4, 5].map((level) => (
          <button key={level} onClick={() => onChange(level)} className={`w-10 h-10 rounded-full font-bold text-white transition-all ${value === level ? `${colors[level - 1]} scale-110 ring-4 ring-purple-300` : 'bg-gray-300 hover:bg-gray-400'}`}>{level}</button>
        ))}
      </div>
      <p className="text-center text-sm font-medium text-purple-700">{labels[value - 1]}</p>
    </div>
  );
};

const AdaptiveHelp = ({ concept, onClose }: { concept: Concept, onClose: () => void }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-y-auto shadow-2xl">
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-4 rounded-t-2xl">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-white">💡 Let Me Help!</h3>
          <button onClick={onClose} className="text-white text-2xl">&times;</button>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <p className="text-gray-700">No worries! Let me explain this differently...</p>
        <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
          <h4 className="font-bold text-amber-800 mb-2">📝 Simpler Explanation</h4>
          <p className="text-gray-700 text-sm whitespace-pre-line">{concept.alternateExplanation}</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <h4 className="font-bold text-blue-800 mb-2">💡 Quick Tips</h4>
          <ul className="space-y-2">
            {concept.helpfulTips.map((tip, i) => (
              <li key={i} className="text-gray-700 text-sm flex items-start"><span className="text-blue-500 mr-2">•</span>{tip}</li>
            ))}
          </ul>
        </div>
        <button onClick={onClose} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-xl">Got it! Let me try again</button>
      </div>
    </div>
  </div>
);

const LoginScreen = ({ onLogin }: { onLogin: (user: User) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async () => {
    if (!email || !password) { setError('Please enter email and password'); return; }
    setLoading(true);
    setError('');
    try {
      const result = isSignUp 
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      if (result.data.user) {
        onLogin({ id: result.data.user.id, email: result.data.user.email || email });
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 text-white p-6 flex items-center justify-center">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold">KY'ORDA</h1>
          <p className="text-purple-200">Your Guide to Chemistry</p>
        </div>
        <div className="flex justify-center"><NebulaAvatar size="large" /></div>
        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-center">{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
          {error && <div className="bg-red-500/20 border border-red-500 rounded-lg p-3 text-sm">{error}</div>}
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 rounded-xl bg-white/20 border border-white/30 focus:border-purple-400 focus:outline-none" />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAuth()} className="w-full p-3 rounded-xl bg-white/20 border border-white/30 focus:border-purple-400 focus:outline-none" />
          <button onClick={handleAuth} disabled={loading} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 font-bold py-3 rounded-xl disabled:opacity-50">
            {loading ? '...' : (isSignUp ? 'Sign Up' : 'Log In')}
          </button>
          <p className="text-center text-sm">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => setIsSignUp(!isSignUp)} className="text-purple-300 underline">{isSignUp ? 'Log In' : 'Sign Up'}</button>
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================
// MAIN APP COMPONENT
// ============================================
export default function KyordaApp() {
  const [user, setUser] = useState<User | null>(null);
  const [screen, setScreen] = useState<'welcome' | 'learning' | 'complete'>('welcome');
  const [currentModule, setCurrentModule] = useState(0);
  const [currentConcept, setCurrentConcept] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [wrongAnswerCount, setWrongAnswerCount] = useState(0);
  const [confidenceLevel, setConfidenceLevel] = useState(3);
  const [showAdaptiveHelp, setShowAdaptiveHelp] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{role: string, content: string}>>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [ttsError, setTtsError] = useState('');
  const [userProgress, setUserProgress] = useState<ProgressRecord[]>([]);
  const [conceptStartTime, setConceptStartTime] = useState(Date.now());
  const [startTime] = useState(Date.now());
  const topRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const module = modules[currentModule];
  const concept = module?.concepts[currentConcept];
  const totalConcepts = modules.reduce((sum, m) => sum + m.concepts.length, 0);
  const currentConceptIndex = modules.slice(0, currentModule).reduce((sum, m) => sum + m.concepts.length, 0) + currentConcept;
  const allAnswered = concept?.knowledgeChecks.every(kc => answers[kc.id] !== undefined);
  const allCorrect = concept?.knowledgeChecks.every(kc => answers[kc.id] === kc.correct);

  // Check for existing session
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email || '' });
        loadUserProgress(session.user.id);
      }
    });
  }, []);

  const loadUserProgress = async (userId: string) => {
    try {
      const res = await fetch(`/api/progress?userId=${userId}`);
      const data = await res.json();
      if (data.progress && data.progress.length > 0) {
        setUserProgress(data.progress);
        const lastCompleted = data.progress.filter((p: any) => p.completed).sort((a: any, b: any) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())[0];
        if (lastCompleted) {
          let foundIndex = 0;
          modules.forEach((m, mi) => {
            m.concepts.forEach((c, ci) => {
              if (c.id === lastCompleted.concept_id) { foundIndex = mi * 100 + ci; }
            });
          });
          const mi = Math.floor(foundIndex / 100);
          const ci = foundIndex % 100;
          if (ci < modules[mi].concepts.length - 1) {
            setCurrentModule(mi); setCurrentConcept(ci + 1);
          } else if (mi < modules.length - 1) {
            setCurrentModule(mi + 1); setCurrentConcept(0);
          }
          setScreen('learning');
        }
      }
    } catch (e) { console.error('Failed to load progress:', e); }
  };

  const saveProgress = async () => {
    if (!user) return;
    const score = Math.round((concept.knowledgeChecks.filter(kc => answers[kc.id] === kc.correct).length / concept.knowledgeChecks.length) * 100);
    const timeSpent = Math.round((Date.now() - conceptStartTime) / 1000);
    try {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id, conceptId: concept.id, score, confidence: confidenceLevel,
          attempts: wrongAnswerCount + 1, timeSpent, neededHelp: showAdaptiveHelp
        })
      });
    } catch (e) { console.error('Failed to save progress:', e); }
  };

  useEffect(() => {
    if (topRef.current) topRef.current.scrollIntoView({ behavior: 'smooth' });
    setConceptStartTime(Date.now());
  }, [currentConcept, currentModule, screen]);

  // Check if should show adaptive help
  useEffect(() => {
    if (allAnswered && !allCorrect && wrongAnswerCount >= 1 && confidenceLevel <= 2 && !showAdaptiveHelp) {
      setShowAdaptiveHelp(true);
    }
  }, [allAnswered, allCorrect, wrongAnswerCount, confidenceLevel]);

  const handleAnswer = (kcId: string, optionIndex: number, correct: number) => {
    if (answers[kcId] !== undefined) return;
    setAnswers(prev => ({ ...prev, [kcId]: optionIndex }));
    if (optionIndex !== correct) setWrongAnswerCount(prev => prev + 1);
  };

  const playExplanation = async () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    try {
      setIsPlaying(true);
      setTtsError('');
      // Use wisdom + first part of explanation (shorter = faster, avoids timeout)
      const shortText = concept.wisdom + ". " + concept.explanation.substring(0, 800);
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: shortText })
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'TTS failed');
      }
      const data = await res.json();
      if (!data.audio) throw new Error('No audio returned');
      const audio = new Audio(`data:audio/mp3;base64,${data.audio}`);
      audioRef.current = audio;
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => { setIsPlaying(false); setTtsError('Audio playback failed'); };
      audio.play();
    } catch (e: any) {
      console.error('TTS error:', e);
      setIsPlaying(false);
      setTtsError(e.message || 'Voice not available');
    }
  };

  const handleChat = async () => {
    if (!chatInput.trim() || isThinking) return;
    const msg = chatInput.trim();
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', content: msg }]);
    setIsThinking(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `You are Ky'Orda, a warm cosmic guide teaching chemistry. Current topic: "${concept?.title}". Be friendly, encouraging, use cosmic metaphors. Student asks: ${msg}`,
          conversationHistory: chatHistory.slice(-6)
        })
      });
      const data = await res.json();
      setChatHistory(prev => [...prev, { role: 'assistant', content: data.message || "Let me think about that..." }]);
    } catch (e) {
      setChatHistory(prev => [...prev, { role: 'assistant', content: "The cosmic connection flickered! Try again." }]);
    } finally { setIsThinking(false); }
  };

  const handleNext = async () => {
    await saveProgress();
    if (currentConcept < module.concepts.length - 1) {
      setCurrentConcept(prev => prev + 1);
    } else if (currentModule < modules.length - 1) {
      setCurrentModule(prev => prev + 1);
      setCurrentConcept(0);
    } else {
      setScreen('complete');
    }
    setAnswers({}); setChatHistory([]); setConfidenceLevel(3); setWrongAnswerCount(0); setShowAdaptiveHelp(false);
    if (audioRef.current) { audioRef.current.pause(); setIsPlaying(false); }
  };

  const handlePrev = () => {
    if (currentConcept > 0) setCurrentConcept(prev => prev - 1);
    else if (currentModule > 0) { setCurrentModule(prev => prev - 1); setCurrentConcept(modules[currentModule - 1].concepts.length - 1); }
    setAnswers({}); setConfidenceLevel(3); setWrongAnswerCount(0); setShowAdaptiveHelp(false);
    if (audioRef.current) { audioRef.current.pause(); setIsPlaying(false); }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setScreen('welcome');
    setCurrentModule(0);
    setCurrentConcept(0);
  };

  // Login screen
  if (!user) return <LoginScreen onLogin={setUser} />;

  // Welcome screen
  if (screen === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 text-white p-6">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold">KY'ORDA</h1>
            <button onClick={handleLogout} className="text-purple-300 text-sm">Logout</button>
          </div>
          <p className="text-purple-200 text-lg">You Are Made of Stars</p>
          <div className="flex justify-center my-4"><NebulaAvatar size="large" /></div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-left space-y-3">
            <p className="text-purple-100">Hello, beautiful stardust! ✨</p>
            <p className="text-purple-100">I'm Ky'Orda - born in a supernova billions of years ago. The same cosmic event that created YOUR atoms!</p>
            <p className="text-purple-100">I'll show you how stars created carbon, how atoms work, and how they connect to build everything - including you.</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4 text-left">
            <p className="text-purple-200 text-sm mb-2">🚀 Your Journey:</p>
            {modules.map((m, i) => (<p key={i} className="text-purple-300 text-xs">✦ {m.title}</p>))}
          </div>
          <button onClick={() => setScreen('learning')} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 font-bold py-4 rounded-xl shadow-lg">Begin My Journey →</button>
        </div>
      </div>
    );
  }

  // Complete screen
  if (screen === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
        <div ref={topRef} />
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="flex justify-center"><NebulaAvatar size="large" /></div>
          <h1 className="text-3xl font-bold text-gray-900">🌟 Amazing!</h1>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-left">
            <p className="text-gray-700 mb-4">You've completed the cosmic journey - from exploding stars to molecular bonds!</p>
            <p className="text-gray-600 text-sm">You now understand:</p>
            <ul className="text-gray-600 text-sm mt-2 space-y-1">
              <li>✨ How stars created your atoms</li>
              <li>✨ Carbon's structure and electrons</li>
              <li>✨ Where electrons live (orbitals)</li>
              <li>✨ Why atoms bond (octet rule)</li>
              <li>✨ Polar bonds and electronegativity</li>
              <li>✨ Molecular shapes (VSEPR)</li>
              <li>✨ Hybridization</li>
            </ul>
          </div>
          <div className="bg-purple-100 rounded-xl p-4">
            <p className="text-purple-800">⏱️ Journey time: {Math.round((Date.now() - startTime) / 60000)} minutes</p>
          </div>
          <button onClick={() => { setScreen('welcome'); setCurrentModule(0); setCurrentConcept(0); }} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg">Explore Again</button>
        </div>
      </div>
    );
  }

  // Learning screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pb-32">
      <div ref={topRef} />
      <div className="bg-white shadow-md p-4 sticky top-0 z-30">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-sm font-bold text-gray-900">{module.title}</h2>
            <p className="text-xs text-gray-600">{concept.title}</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button onClick={playExplanation} className={`p-2 rounded-full ${isPlaying ? 'bg-purple-500 text-white animate-pulse' : 'bg-gray-100'}`} title="Listen to explanation">
                {isPlaying ? '⏹️' : '🔊'}
              </button>
              {ttsError && <div className="absolute top-full right-0 mt-1 bg-red-100 text-red-700 text-xs p-2 rounded shadow-lg whitespace-nowrap z-50">{ttsError}</div>}
            </div>
            <NebulaAvatar size="small" isThinking={isThinking} />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-4">
        {/* Progress bar */}
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-purple-900">Concept {currentConceptIndex + 1} of {totalConcepts}</span>
            <span className="text-purple-900 font-bold">{Math.round(((currentConceptIndex + 1) / totalConcepts) * 100)}%</span>
          </div>
          <div className="h-3 bg-purple-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all" style={{ width: `${((currentConceptIndex + 1) / totalConcepts) * 100}%` }} />
          </div>
        </div>

        {/* Ask button */}
        <button onClick={() => setShowChat(true)} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-xl shadow-lg">💬 Ask Ky'Orda</button>

        {/* Wisdom */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg p-5 border border-amber-200">
          <div className="flex items-center space-x-2 mb-2"><span className="text-2xl">✨</span><h3 className="text-lg font-bold text-gray-900">Cosmic Insight</h3></div>
          <p className="text-gray-700 italic">"{concept.wisdom}"</p>
        </div>

        {/* Visualization */}
        {concept.visualType && (
          <div><h3 className="text-lg font-bold text-gray-900 mb-2">Visualization</h3>{getVisualization(concept.visualType)}</div>
        )}

        {/* Explanation */}
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h3 className="text-lg font-bold text-gray-900 mb-3">The Story</h3>
          <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">{concept.explanation}</div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm text-gray-500">Helpful?</span>
            {ratings[concept.id] === undefined ? (
              <div className="flex space-x-2">
                <button onClick={() => setRatings(p => ({ ...p, [concept.id]: 1 }))} className="p-2 hover:bg-green-100 rounded-full">👍</button>
                <button onClick={() => setRatings(p => ({ ...p, [concept.id]: 0 }))} className="p-2 hover:bg-red-100 rounded-full">👎</button>
              </div>
            ) : (<span className={ratings[concept.id] === 1 ? 'text-green-500' : 'text-orange-500'}>{ratings[concept.id] === 1 ? '👍 Thanks!' : '👎 Noted!'}</span>)}
          </div>
        </div>

        {/* Confidence */}
        <ConfidenceMeter value={confidenceLevel} onChange={setConfidenceLevel} />

        {/* Questions */}
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <div className="flex items-center space-x-2 mb-4"><span className="text-2xl">🎯</span><h3 className="text-lg font-bold text-gray-900">Check Your Understanding</h3></div>
          {concept.knowledgeChecks.map((kc, qIdx) => {
            const answered = answers[kc.id] !== undefined;
            const isCorrect = answers[kc.id] === kc.correct;
            return (
              <div key={kc.id} className="bg-teal-50 rounded-lg p-4 mb-4 last:mb-0">
                <p className="text-teal-900 font-semibold mb-3">{qIdx + 1}. {kc.question}</p>
                <div className="space-y-2">
                  {kc.options.map((opt, oIdx) => {
                    let cls = "w-full text-left px-4 py-3 rounded-lg text-sm transition-all ";
                    if (!answered) cls += "bg-white hover:bg-teal-100 border-2 border-teal-200";
                    else if (answers[kc.id] === oIdx && isCorrect) cls += "bg-green-200 border-2 border-green-500 text-green-900";
                    else if (answers[kc.id] === oIdx) cls += "bg-red-200 border-2 border-red-500 text-red-900";
                    else if (oIdx === kc.correct) cls += "bg-green-100 border-2 border-green-400";
                    else cls += "bg-gray-100 opacity-50 border-2 border-gray-200";
                    return (<button key={oIdx} onClick={() => handleAnswer(kc.id, oIdx, kc.correct)} className={cls} disabled={answered}>{opt}</button>);
                  })}
                </div>
                {answered && (
                  <div className={`mt-3 p-3 rounded-lg ${isCorrect ? 'bg-green-100' : 'bg-amber-100'}`}>
                    <p className="text-sm">{isCorrect ? '🌟 ' : '💫 '}{kc.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex space-x-3">
          <button onClick={handlePrev} disabled={currentModule === 0 && currentConcept === 0} className={`flex-1 py-3 rounded-xl font-bold border-2 ${currentModule === 0 && currentConcept === 0 ? 'border-gray-200 text-gray-300' : 'border-purple-300 text-purple-600 hover:bg-purple-50'}`}>← Back</button>
          <button onClick={handleNext} disabled={!allAnswered} className={`flex-1 py-3 rounded-xl font-bold text-white ${allAnswered ? 'bg-gradient-to-r from-green-500 to-teal-500 shadow-lg' : 'bg-gray-300'}`}>
            {currentModule === modules.length - 1 && currentConcept === module.concepts.length - 1 ? 'Complete! 🌟' : 'Continue →'}
          </button>
        </div>
        {!allAnswered && <p className="text-center text-orange-600 text-sm">Answer all questions to continue</p>}
      </div>

      {/* Feedback button */}
      <button onClick={() => setShowFeedback(true)} className="fixed bottom-20 right-4 bg-white shadow-lg rounded-full p-3 border z-40">📝</button>

      {/* Adaptive Help Modal */}
      {showAdaptiveHelp && <AdaptiveHelp concept={concept} onClose={() => setShowAdaptiveHelp(false)} />}

      {/* Feedback Modal */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-t-2xl flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Feedback</h3>
              <button onClick={() => setShowFeedback(false)} className="text-white text-2xl">&times;</button>
            </div>
            <div className="p-4">
              <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)} placeholder="What could be better?" className="w-full p-3 border rounded-xl h-32" />
              <button onClick={() => { setFeedbackText(''); setShowFeedback(false); alert('Thanks! 🌟'); }} className="w-full mt-3 py-3 bg-purple-500 text-white rounded-xl font-bold">Send</button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {showChat && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md h-[75vh] flex flex-col shadow-2xl">
            <div className="flex items-center space-x-3 p-4 border-b bg-gradient-to-r from-purple-50 to-blue-50 rounded-t-2xl">
              <NebulaAvatar size="small" isThinking={isThinking} />
              <div className="flex-1"><h3 className="font-bold text-gray-900">Ky'Orda</h3><p className="text-xs text-gray-600">{isThinking ? '✨ Thinking...' : 'Ask me anything!'}</p></div>
              <button onClick={() => setShowChat(false)} className="text-gray-500 text-2xl">&times;</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatHistory.length === 0 && <div className="text-center text-gray-500 py-8 text-sm">Ask me about {concept.title}! ✨</div>}
              {chatHistory.map((m, i) => (<div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${m.role === 'user' ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' : 'bg-gray-100 text-gray-900'}`}>{m.content}</div></div>))}
              {isThinking && <div className="flex justify-start"><div className="bg-gray-100 p-3 rounded-2xl text-sm animate-pulse">✨ Thinking...</div></div>}
            </div>
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleChat()} placeholder="Ask anything..." className="flex-1 p-3 border rounded-xl" />
                <button onClick={handleChat} disabled={!chatInput.trim() || isThinking} className="px-4 bg-purple-500 text-white rounded-xl disabled:bg-gray-300">Send</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
