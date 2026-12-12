window.TOPIC = {
  "metadata": {
    "id": "math.linear.systems.cbse10.original",
    "edition": "2026-27",
    "version": "0.6.0",
    "status": "draft-unreviewed",
    "rights": "original-draft-provenance-and-educator-legal-review-pending",
    "locale": "en-IN",
    "schoolBoard": "CBSE",
    "grade": 10,
    "examTracks": [
      "Basic (241)",
      "Standard (041)"
    ],
    "claims": "Expanded original, unreviewed single-topic editorial candidate; incomplete CBSE Class 10 syllabus coverage; no independent syllabus or mathematical approval.",
    "noOfficialEndorsement": true
  },
  "chapter": {
    "id": "math.pair-linear-equations",
    "version": "0.6.0",
    "title": "Two linear equations, one shared solution",
    "topic": "Pair of Linear Equations in Two Variables",
    "subject": "Mathematics",
    "stage": "Class 10",
    "boardMapping": "CBSE 2026–27 | topic alignment only",
    "objectives": [
      "Interpret two simultaneous constraints using numbers, objects and graphs",
      "Find a common solution graphically and using substitution or elimination",
      "Explain how intersecting, parallel and coincident lines differ",
      "Solve original contextual problems and check both equations"
    ],
    "prerequisiteIds": [
      "math.variables",
      "math.one-variable-equations",
      "math.coordinates"
    ],
    "optionalModules": [
      "narration",
      "audio-revision",
      "ai-explanations",
      "learning-game"
    ],
    "depths": {
      "foundation": {
        "label": "Foundation",
        "descriptor": "Build intuition",
        "intro": "Start with quantities and simple rules. No complicated terminology is needed.",
        "steps": [
          {
            "id": "f1",
            "title": "What does an unknown mean?",
            "eyebrow": "FOUNDATION · 01",
            "kind": "counters",
            "lead": "Let x be one group and y be the other. Together, they make a total.",
            "explain": "A letter is a name for a quantity we do not yet know. Move the slider to see how two groups can add up to the same total.",
            "hint": "Keep the total fixed and change only how many belong to the first group.",
            "why": "When x increases by one, y decreases by one, so x + y stays the same.",
            "real": "Imagine two baskets holding eight fruits in total. You know their combined count, even before knowing each basket’s count."
          },
          {
            "id": "f2",
            "title": "Two clues make one answer",
            "eyebrow": "FOUNDATION · 02",
            "kind": "counters",
            "lead": "Now add a second clue: the first group has two more than the second.",
            "explain": "Many pairs can add to eight. The extra clue narrows them down to one pair: five and three.",
            "hint": "Look for two numbers that add to the total and differ by the stated amount.",
            "why": "A solution must satisfy both rules at once; meeting only one rule is not enough.",
            "real": "There are eight fruit pieces. There are two more apples than oranges. How many are in each group?"
          },
          {
            "id": "f3",
            "title": "Try the balance idea",
            "eyebrow": "FOUNDATION · 03",
            "kind": "balance",
            "lead": "An equation stays true when we do the same operation to both sides.",
            "explain": "For x + 3 = 7, subtract 3 from both sides to discover x = 4.",
            "hint": "Ask what you can undo on the left without upsetting the equality.",
            "why": "Subtracting the same amount from equal quantities keeps them equal.",
            "real": "Think of removing three identical weights from both balanced pans."
          }
        ]
      },
      "school": {
        "label": "School level",
        "descriptor": "CBSE Class 10 journey",
        "intro": "Connect a real situation to two lines and solve the system by graphing and algebra.",
        "steps": [
          {
            "id": "s1",
            "title": "Two rules become two lines",
            "eyebrow": "SCHOOL · 01",
            "kind": "graph",
            "lead": "Each equation has many possible (x, y) pairs. Its solutions form a straight line.",
            "explain": "For x + y = 8, every point on the first line has total 8. For x − y = 2, every point on the second line has difference 2.",
            "hint": "Pick a value of x and calculate y from each rule. Compare them.",
            "why": "A linear relationship between two variables forms a straight line in the coordinate plane.",
            "real": "Suppose you need to split eight items between two boxes, with two more items in the first box."
          },
          {
            "id": "s2",
            "title": "Find where both lines agree",
            "eyebrow": "SCHOOL · 02",
            "kind": "graph",
            "lead": "The intersection represents a pair that satisfies both equations simultaneously.",
            "explain": "Move the vertical probe. The two markers agree only when both equations predict the same y for the same x.",
            "hint": "Look for the x-position where the two marked points have the same height.",
            "why": "At the crossing, both equations have exactly the same x and y values.",
            "real": "The one allocation that meets both the total and difference rules."
          },
          {
            "id": "s3",
            "title": "Solve by elimination",
            "eyebrow": "SCHOOL · 03",
            "kind": "graph",
            "lead": "Add or subtract equations strategically to remove one unknown.",
            "explain": "Adding x + y = 8 and x − y = 2 eliminates y and leaves 2x = 10.",
            "hint": "When you add +y and −y, what happens to the y terms?",
            "why": "We combine two true equations. The equal y terms cancel because they have opposite signs.",
            "real": "You can work out the first quantity without guessing every possible arrangement."
          },
          {
            "id": "s4",
            "title": "Solve by substitution",
            "eyebrow": "SCHOOL · 04",
            "kind": "graph",
            "lead": "Express one unknown using the other, then substitute.",
            "explain": "From x + y = 8, write y = 8 − x. Put that expression into x − y = 2.",
            "hint": "Rearrange the first equation to make y the subject.",
            "why": "Replacing y by an equal expression does not change the solution.",
            "real": "If the second box contains what is left after filling the first, we can describe both using just x."
          },
          {
            "id": "s5",
            "title": "Check a real-life solution",
            "eyebrow": "SCHOOL · 05",
            "kind": "counters",
            "lead": "A correct answer needs to satisfy the total and the difference.",
            "explain": "With x = 5 and y = 3, the total is 8 and the difference is 2. Both rules are true.",
            "hint": "Substitute your proposed x and y into each original equation.",
            "why": "Checking both equations catches arithmetic mistakes and incorrect assumptions.",
            "real": "Two baskets have eight fruits altogether and the first has two more. Five and three works for both rules."
          }
        ]
      },
      "advanced": {
        "label": "Advanced",
        "descriptor": "Optional extension",
        "intro": "Explore how the coefficients tell you whether two lines meet, never meet, or lie on top of each other.",
        "steps": [
          {
            "id": "a1",
            "title": "One, none or infinitely many?",
            "eyebrow": "ADVANCED · 01",
            "kind": "relations",
            "lead": "A pair of lines may intersect, stay parallel, or coincide.",
            "explain": "Different line relationships lead to one solution, no solution or infinitely many solutions.",
            "hint": "Compare the directions of the lines and whether one lies exactly on the other.",
            "why": "Distinct non-parallel lines meet once; distinct parallel lines never meet; coincident lines share all points.",
            "real": "Two constraints might give one precise arrangement, contradict each other, or repeat the same condition."
          },
          {
            "id": "a2",
            "title": "Discover consistency conditions",
            "eyebrow": "ADVANCED · 02",
            "kind": "relations",
            "lead": "Use coefficient relationships to classify systems without plotting every point.",
            "explain": "For a₁x + b₁y = c₁ and a₂x + b₂y = c₂, compare determinants and proportional coefficients.",
            "hint": "If a₁b₂ − a₂b₁ is not zero, the system has one solution.",
            "why": "A nonzero coefficient determinant means the two line directions differ, so the intersection is unique.",
            "real": "When setting up models, consistency tells you whether the constraints are compatible."
          },
          {
            "id": "a3",
            "title": "Take the reasoning further",
            "eyebrow": "ADVANCED · 03",
            "kind": "relations",
            "lead": "Distinguish school-syllabus expectations from optional mathematical enrichment.",
            "explain": "The determinant criterion generalizes to many mathematical and scientific settings, but this extension is not an extra compulsory CBSE 2027 requirement.",
            "hint": "Classify the system before trying to solve it.",
            "why": "The classification depends on linear dependence of coefficients and whether constant terms preserve the same relationship.",
            "real": "Engineers and data scientists work with larger linear systems, often using matrix methods."
          }
        ]
      }
    }
  },
  "methods": [
    {
      "id": "graphical",
      "label": "Graphical",
      "subtitle": "Draw two lines and find the shared point",
      "isSyllabusMethod": true,
      "conceptId": "math.linear.systems",
      "example": {
        "equations": [
          "x + y = 8",
          "x - y = 2"
        ],
        "solution": {
          "x": 5,
          "y": 3
        },
        "steps": [
          {
            "heading": "Start with the same two equations",
            "equation": "(1) x + y = 8     (2) x − y = 2",
            "why": "Both statements must be true for the same pair of values.",
            "termId": "math.linear.systems",
            "visual": "text"
          },
          {
            "heading": "Express each equation as y",
            "equation": "(1) y = 8 − x     (2) y = x − 2",
            "why": "Making y the subject tells us what to plot for every x-value.",
            "termId": "math.transposition",
            "visual": "text"
          },
          {
            "heading": "Plot two points on line 1",
            "equation": "(0, 8) and (8, 0)",
            "why": "Two distinct points determine a straight line. Both chosen points satisfy x + y = 8.",
            "termId": "math.coordinates",
            "visual": "graph"
          },
          {
            "heading": "Plot two points on line 2",
            "equation": "(2, 0) and (4, 2)",
            "why": "These coordinates satisfy x − y = 2; join them with a straight line.",
            "termId": "math.coordinates",
            "visual": "graph"
          },
          {
            "heading": "Locate the intersection",
            "equation": "Shared point: (5, 3)",
            "why": "At the crossing the two lines have the same x and y values.",
            "termId": "math.intersection",
            "visual": "graph"
          },
          {
            "heading": "Read the ordered pair",
            "equation": "x = 5, y = 3",
            "why": "The first coordinate is x and the second coordinate is y.",
            "termId": "math.coordinates",
            "visual": "text"
          },
          {
            "heading": "Verify in both original equations",
            "equation": "5 + 3 = 8  ✓     5 − 3 = 2  ✓",
            "why": "A correct solution satisfies both equations, not only one.",
            "termId": "math.equality",
            "visual": "text"
          }
        ]
      }
    },
    {
      "id": "substitution",
      "label": "Substitution",
      "subtitle": "Replace an unknown with an equal expression",
      "isSyllabusMethod": true,
      "conceptId": "math.linear.systems",
      "example": {
        "equations": [
          "x + y = 8",
          "x - y = 2"
        ],
        "solution": {
          "x": 5,
          "y": 3
        },
        "steps": [
          {
            "heading": "Start with the same two equations",
            "equation": "(1) x + y = 8     (2) x − y = 2",
            "why": "Both statements must be true for the same pair of values.",
            "termId": "math.linear.systems",
            "visual": "text"
          },
          {
            "heading": "Make one unknown the subject",
            "equation": "From (1): y = 8 − x",
            "why": "Subtract x from each side. Equality is preserved.",
            "termId": "math.transposition",
            "visual": "text"
          },
          {
            "heading": "Substitute into the other equation",
            "equation": "x − (8 − x) = 2",
            "why": "Because y and 8 − x are equal, one can replace the other.",
            "termId": "math.substitution",
            "visual": "text"
          },
          {
            "heading": "Remove the brackets",
            "equation": "x − 8 + x = 2",
            "why": "The minus sign changes the signs inside the bracket.",
            "termId": "math.distributive",
            "visual": "text"
          },
          {
            "heading": "Collect the x terms",
            "equation": "2x − 8 = 2  ⇒  2x = 10",
            "why": "Add 8 to both sides, keeping the equation balanced.",
            "termId": "math.equality",
            "visual": "text"
          },
          {
            "heading": "Find x and then y",
            "equation": "x = 5 ;  y = 8 − 5 = 3",
            "why": "Divide by 2; substitute x into the expression for y.",
            "termId": "math.substitution",
            "visual": "text"
          },
          {
            "heading": "Verify in both original equations",
            "equation": "5 + 3 = 8  ✓     5 − 3 = 2  ✓",
            "why": "A correct solution satisfies both equations, not only one.",
            "termId": "math.equality",
            "visual": "text"
          }
        ]
      }
    },
    {
      "id": "elimination",
      "label": "Elimination",
      "subtitle": "Combine equations to remove an unknown",
      "isSyllabusMethod": true,
      "conceptId": "math.linear.systems",
      "example": {
        "equations": [
          "x + y = 8",
          "x - y = 2"
        ],
        "solution": {
          "x": 5,
          "y": 3
        },
        "steps": [
          {
            "heading": "Start with the same two equations",
            "equation": "(1) x + y = 8     (2) x − y = 2",
            "why": "Both statements must be true for the same pair of values.",
            "termId": "math.linear.systems",
            "visual": "text"
          },
          {
            "heading": "Look for opposite coefficients",
            "equation": "+y in (1), −y in (2)",
            "why": "These terms will cancel if the equations are added.",
            "termId": "math.coefficient",
            "visual": "text"
          },
          {
            "heading": "Add the left sides and right sides",
            "equation": "(x + y) + (x − y) = 8 + 2",
            "why": "Adding equal quantities to equal quantities gives a true equation.",
            "termId": "math.equality",
            "visual": "text"
          },
          {
            "heading": "Cancel the opposite terms",
            "equation": "2x = 10",
            "why": "The y terms add to zero, leaving one unknown.",
            "termId": "math.elimination",
            "visual": "text"
          },
          {
            "heading": "Solve for x",
            "equation": "x = (10) ÷ 2 = 5",
            "why": "Undo multiplication by 2 using division.",
            "termId": "math.inverse-operations",
            "visual": "text"
          },
          {
            "heading": "Find y from an original equation",
            "equation": "y = 8 − 5 = 3",
            "why": "Put the known x value back into x + y = 8.",
            "termId": "math.substitution",
            "visual": "text"
          },
          {
            "heading": "Verify in both original equations",
            "equation": "5 + 3 = 8  ✓     5 − 3 = 2  ✓",
            "why": "A correct solution satisfies both equations, not only one.",
            "termId": "math.equality",
            "visual": "text"
          }
        ]
      }
    }
  ],
  "questions": [
    {
      "id": "f-q1",
      "depth": "foundation",
      "track": "both",
      "kind": "number",
      "prompt": "Solve x + 3 = 7. What is x?",
      "answer": 4,
      "why": "Subtract 3 from both sides: x = 7 − 3 = 4.",
      "hint": "What operation undoes +3?",
      "options": null,
      "original": true
    },
    {
      "id": "f-q2",
      "depth": "foundation",
      "track": "both",
      "kind": "number",
      "prompt": "Two groups contain 8 items together. If the first contains 5, how many are in the second?",
      "answer": 3,
      "why": "8 − 5 = 3. The two groups sum to 8.",
      "hint": "Subtract the known group from the total.",
      "options": null,
      "original": true
    },
    {
      "id": "f-q3",
      "depth": "foundation",
      "track": "both",
      "kind": "pair",
      "prompt": "Two groups add to 8, and the first has 2 more. Enter x,y.",
      "answer": [
        5,
        3
      ],
      "why": "5 + 3 = 8, and 5 − 3 = 2.",
      "hint": "Find a pair whose sum is 8 and difference is 2.",
      "options": null,
      "original": true
    },
    {
      "id": "s-q1",
      "depth": "school",
      "track": "both",
      "kind": "pair",
      "prompt": "Solve x + y = 8 and x − y = 2. Enter x,y.",
      "answer": [
        5,
        3
      ],
      "why": "Add the equations: 2x = 10, so x = 5 and y = 3.",
      "hint": "Adding the two equations eliminates y.",
      "options": null,
      "original": true
    },
    {
      "id": "s-q2",
      "depth": "school",
      "track": "both",
      "kind": "pair",
      "prompt": "Solve 2x + y = 11 and x + y = 7. Enter x,y.",
      "answer": [
        4,
        3
      ],
      "why": "Subtract the second equation from the first: x = 4, then y = 3.",
      "hint": "Subtract equations to eliminate y.",
      "options": null,
      "original": true
    },
    {
      "id": "s-q3",
      "depth": "school",
      "track": "standard",
      "kind": "pair",
      "prompt": "Solve 3x + 2y = 16 and x + y = 6. Enter x,y.",
      "answer": [
        4,
        2
      ],
      "why": "From x + y = 6, y = 6 − x. Substitution gives 3x + 2(6 − x) = 16, so x = 4 and y = 2.",
      "hint": "Use y = 6 − x.",
      "options": null,
      "original": true
    },
    {
      "id": "s-q4",
      "depth": "school",
      "track": "basic",
      "kind": "choice",
      "prompt": "How many solutions do x + y = 8 and x + y = 5 have?",
      "answer": "none",
      "why": "These lines are parallel and distinct; the same sum cannot equal both 8 and 5.",
      "hint": "The left sides are identical but the totals are different.",
      "options": [
        {
          "id": "one",
          "label": "One"
        },
        {
          "id": "none",
          "label": "None"
        },
        {
          "id": "many",
          "label": "Infinitely many"
        }
      ],
      "original": true
    },
    {
      "id": "s-q5",
      "depth": "school",
      "track": "standard",
      "kind": "choice",
      "prompt": "The lines x + y = 8 and 2x + 2y = 16 have…",
      "answer": "many",
      "why": "The second equation is exactly twice the first, so both describe the same line.",
      "hint": "Divide the second equation by 2.",
      "options": [
        {
          "id": "one",
          "label": "One intersection"
        },
        {
          "id": "none",
          "label": "No shared point"
        },
        {
          "id": "many",
          "label": "Infinitely many shared points"
        }
      ],
      "original": true
    },
    {
      "id": "s-q6",
      "depth": "school",
      "track": "basic",
      "kind": "pair",
      "prompt": "Find two quantities with total 10 and difference 4. Enter x,y.",
      "answer": [
        7,
        3
      ],
      "why": "Adding x + y = 10 and x − y = 4 gives 2x = 14, so x = 7 and y = 3.",
      "hint": "Try adding the two statements.",
      "options": null,
      "original": true
    },
    {
      "id": "a-q1",
      "depth": "advanced",
      "track": "both",
      "kind": "choice",
      "prompt": "Classify x + y = 8 and x + y = 5.",
      "answer": "parallel",
      "why": "The coefficient pairs match, but the constants differ, so the lines are distinct and parallel.",
      "hint": "Same direction, different position.",
      "options": [
        {
          "id": "intersect",
          "label": "Intersecting"
        },
        {
          "id": "parallel",
          "label": "Parallel"
        },
        {
          "id": "coincident",
          "label": "Coincident"
        }
      ],
      "original": true
    },
    {
      "id": "a-q2",
      "depth": "advanced",
      "track": "both",
      "kind": "choice",
      "prompt": "Classify x + y = 8 and 2x + 2y = 16.",
      "answer": "coincident",
      "why": "Every coefficient and the constant are doubled; both equations describe the same line.",
      "hint": "Divide the second equation by 2.",
      "options": [
        {
          "id": "intersect",
          "label": "Intersecting"
        },
        {
          "id": "parallel",
          "label": "Parallel"
        },
        {
          "id": "coincident",
          "label": "Coincident"
        }
      ],
      "original": true
    },
    {
      "id": "a-q3",
      "depth": "advanced",
      "track": "standard",
      "kind": "number",
      "prompt": "For coefficient pairs (2,3) and (4,6), calculate a₁b₂ − a₂b₁.",
      "answer": 0,
      "why": "2×6 − 4×3 = 0, so the coefficient determinant is zero.",
      "hint": "Compute 12 − 12.",
      "options": null,
      "original": true
    },
    {
      "id": "b06-01",
      "depth": "foundation",
      "track": "both",
      "kind": "number",
      "prompt": "The two baskets contain 14 fruits in total. One basket has 6. How many are in the other?",
      "answer": 8,
      "why": "Subtract 6 from 14: 8 fruits.",
      "hint": "The total is the sum of both baskets.",
      "options": null,
      "original": true
    },
    {
      "id": "b06-02",
      "depth": "school",
      "track": "basic",
      "kind": "pair",
      "prompt": "Find (x, y) for x + y = 12 and x - y = 4.",
      "answer": [
        8,
        4
      ],
      "why": "Adding equations gives 2x = 16, so x = 8 and y = 4. Both original equations hold.",
      "hint": "Add the two equations so y cancels.",
      "options": null,
      "original": true
    },
    {
      "id": "b06-03",
      "depth": "school",
      "track": "basic",
      "kind": "pair",
      "prompt": "Solve by substitution: x + y = 11 and y = x - 3. Enter (x, y).",
      "answer": [
        7,
        4
      ],
      "why": "Substitute x - 3 for y: 2x - 3 = 11, x = 7 and y = 4.",
      "hint": "Replace y in the first equation using the second clue.",
      "options": null,
      "original": true
    },
    {
      "id": "s06-01",
      "depth": "school",
      "track": "standard",
      "kind": "pair",
      "prompt": "Solve 2x + 3y = 18 and x - y = 4. Enter (x, y).",
      "answer": [
        6,
        2
      ],
      "why": "From x = y + 4, substitute: 2(y + 4) + 3y = 18; 5y = 10, y = 2, x = 6.",
      "hint": "Use x = y + 4 in the first equation.",
      "options": null,
      "original": true
    },
    {
      "id": "s06-02",
      "depth": "advanced",
      "track": "standard",
      "kind": "choice",
      "prompt": "Which pair of lines has infinitely many common solutions?",
      "answer": "b",
      "why": "The second equation is exactly twice the first, so both describe the same straight line.",
      "hint": "Compare coefficients and constants in both equations.",
      "options": [
        {
          "id": "a",
          "text": "x + y = 5 and x + y = 6"
        },
        {
          "id": "b",
          "text": "x + y = 5 and 2x + 2y = 10"
        },
        {
          "id": "c",
          "text": "x + y = 5 and x - y = 5"
        }
      ],
      "original": true
    },
    {
      "id": "s06-03",
      "depth": "school",
      "track": "standard",
      "kind": "choice",
      "prompt": "What is the number of common solutions of x + y = 5 and 2x + 2y = 12?",
      "answer": "c",
      "why": "Dividing the second by 2 gives x + y = 6, contradicting x + y = 5. Parallel distinct lines have no common solution.",
      "hint": "Divide the second equation by 2 and compare.",
      "options": [
        {
          "id": "a",
          "text": "Exactly one"
        },
        {
          "id": "b",
          "text": "Infinitely many"
        },
        {
          "id": "c",
          "text": "None"
        }
      ],
      "original": true
    },
    {
      "id": "s06-04",
      "depth": "advanced",
      "track": "standard",
      "kind": "pair",
      "prompt": "Solve 3x + 2y = 16 and x + 2y = 8. Enter (x, y).",
      "answer": [
        4,
        2
      ],
      "why": "Subtract the second equation from the first: 2x = 8, x = 4; then 4 + 2y = 8, y = 2.",
      "hint": "Subtract equations to eliminate y.",
      "options": null,
      "original": true
    }
  ],
  "concepts": [
    {
      "id": "math.equality",
      "name": "Equality",
      "subject": "Mathematics",
      "depths": [
        "foundation",
        "school"
      ],
      "definition": "Two expressions are equal when they represent the same quantity.",
      "example": "7 = 4 + 3",
      "prerequisites": [],
      "related": [
        "math.inverse-operations",
        "math.linear.systems"
      ],
      "tags": [
        "equals",
        "balance",
        "equation"
      ],
      "review": "draft"
    },
    {
      "id": "math.variable",
      "name": "Variable",
      "subject": "Mathematics",
      "depths": [
        "foundation",
        "school"
      ],
      "definition": "A letter or symbol that stands for a quantity whose value may be unknown or may change.",
      "example": "In x + 3 = 7, x is a variable.",
      "prerequisites": [
        "math.equality"
      ],
      "related": [
        "math.linear.systems"
      ],
      "tags": [
        "x",
        "y",
        "unknown",
        "algebra"
      ],
      "review": "draft"
    },
    {
      "id": "math.coefficient",
      "name": "Coefficient",
      "subject": "Mathematics",
      "depths": [
        "school"
      ],
      "definition": "A number that multiplies a variable in a term.",
      "example": "In 3x, the coefficient of x is 3.",
      "prerequisites": [
        "math.variable"
      ],
      "related": [
        "math.elimination"
      ],
      "tags": [
        "multiply",
        "term",
        "3x"
      ],
      "review": "draft"
    },
    {
      "id": "math.coordinates",
      "name": "Coordinates and ordered pairs",
      "subject": "Mathematics",
      "depths": [
        "foundation",
        "school"
      ],
      "definition": "Two numbers (x, y) that tell us the horizontal and vertical position of a point on a coordinate plane.",
      "example": "(5, 3) means x = 5 and y = 3.",
      "prerequisites": [
        "math.variable"
      ],
      "related": [
        "math.intersection"
      ],
      "tags": [
        "graph",
        "axes",
        "points",
        "coordinate"
      ],
      "review": "draft"
    },
    {
      "id": "math.inverse-operations",
      "name": "Inverse operations",
      "subject": "Mathematics",
      "depths": [
        "foundation",
        "school"
      ],
      "definition": "Operations that undo one another, such as addition and subtraction.",
      "example": "If x + 3 = 7, subtract 3 to find x = 4.",
      "prerequisites": [
        "math.equality"
      ],
      "related": [
        "math.transposition"
      ],
      "tags": [
        "subtract",
        "divide",
        "undo"
      ],
      "review": "draft"
    },
    {
      "id": "math.transposition",
      "name": "Rearranging an equation",
      "subject": "Mathematics",
      "depths": [
        "school"
      ],
      "definition": "Using valid equality-preserving operations to isolate a chosen variable.",
      "example": "From x + y = 8, subtract x to obtain y = 8 − x.",
      "prerequisites": [
        "math.equality",
        "math.inverse-operations"
      ],
      "related": [
        "math.substitution"
      ],
      "tags": [
        "rearrange",
        "subject",
        "transposition"
      ],
      "review": "draft"
    },
    {
      "id": "math.distributive",
      "name": "Distributive property",
      "subject": "Mathematics",
      "depths": [
        "school"
      ],
      "definition": "Multiplying a sum or difference by a number applies to every term inside the brackets.",
      "example": "−(8 − x) = −8 + x.",
      "prerequisites": [
        "math.variable"
      ],
      "related": [
        "math.substitution"
      ],
      "tags": [
        "brackets",
        "sign",
        "minus"
      ],
      "review": "draft"
    },
    {
      "id": "math.substitution",
      "name": "Substitution",
      "subject": "Mathematics",
      "depths": [
        "school"
      ],
      "definition": "Replacing one expression with another expression known to have the same value.",
      "example": "If y = 8 − x, put 8 − x wherever y appears.",
      "prerequisites": [
        "math.transposition",
        "math.distributive"
      ],
      "related": [
        "math.linear.systems"
      ],
      "tags": [
        "method",
        "solving",
        "replacement"
      ],
      "review": "draft"
    },
    {
      "id": "math.elimination",
      "name": "Elimination",
      "subject": "Mathematics",
      "depths": [
        "school"
      ],
      "definition": "Combining equations to remove one variable and make the system easier to solve.",
      "example": "Adding x + y = 8 and x − y = 2 produces 2x = 10.",
      "prerequisites": [
        "math.coefficient",
        "math.equality"
      ],
      "related": [
        "math.linear.systems"
      ],
      "tags": [
        "method",
        "cancel",
        "addition"
      ],
      "review": "draft"
    },
    {
      "id": "math.intersection",
      "name": "Intersection of lines",
      "subject": "Mathematics",
      "depths": [
        "school"
      ],
      "definition": "A point shared by two lines; its coordinates satisfy both line equations.",
      "example": "The lines x + y = 8 and x − y = 2 meet at (5, 3).",
      "prerequisites": [
        "math.coordinates"
      ],
      "related": [
        "math.linear.systems"
      ],
      "tags": [
        "graphs",
        "crossing",
        "solutions"
      ],
      "review": "draft"
    },
    {
      "id": "math.linear.systems",
      "name": "Pair of linear equations in two variables",
      "subject": "Mathematics",
      "depths": [
        "foundation",
        "school",
        "advanced"
      ],
      "definition": "Two linear equations considered together, requiring values of both variables that satisfy both equations.",
      "example": "x + y = 8 and x − y = 2 have the shared solution (5, 3).",
      "prerequisites": [
        "math.variable",
        "math.equality",
        "math.coordinates"
      ],
      "related": [
        "math.substitution",
        "math.elimination",
        "physics.relative-position"
      ],
      "tags": [
        "simultaneous",
        "linear",
        "equations",
        "algebra",
        "systems"
      ],
      "review": "draft"
    },
    {
      "id": "physics.relative-position",
      "name": "Meeting position in simple motion",
      "subject": "Physics",
      "depths": [
        "school",
        "advanced"
      ],
      "definition": "Two objects meet when their positions are equal at the same time, under the model assumptions.",
      "example": "A: d = 2t + 2; B: d = t + 6. They meet at t = 4, d = 10 (consistent units).",
      "prerequisites": [
        "math.linear.systems"
      ],
      "related": [
        "math.intersection"
      ],
      "tags": [
        "physics",
        "motion",
        "meeting",
        "distance",
        "time"
      ],
      "review": "draft",
      "applicationOnly": true
    }
  ],
  "curriculumMappings": [
    {
      "id": "cbse-class10-2026-27-pair-linear",
      "conceptId": "math.linear.systems",
      "board": "CBSE",
      "academicYear": "2026-27",
      "grade": "10",
      "subject": "Mathematics",
      "topic": "Pair of Linear Equations in Two Variables",
      "learningPaths": [
        "graphical",
        "substitution",
        "elimination"
      ],
      "mappingStatus": "provisional-editorial-review",
      "referenceUrl": "https://cbseacademic.nic.in/curriculum_2027.html"
    },
    {
      "id": "physics-cross-subject-prototype",
      "conceptId": "physics.relative-position",
      "board": null,
      "academicYear": null,
      "grade": null,
      "subject": "Physics",
      "topic": "Uniform motion position models",
      "learningPaths": [],
      "mappingStatus": "unmapped-illustrative",
      "referenceUrl": null
    }
  ],
  "formulaRegistry": [
    {
      "id": "math.linear.systems.form",
      "subject": "Mathematics",
      "conceptId": "math.linear.systems",
      "display": "a₁x + b₁y = c₁; a₂x + b₂y = c₂",
      "variables": [
        {
          "symbol": "x",
          "meaning": "First unknown",
          "unit": "context-dependent"
        },
        {
          "symbol": "y",
          "meaning": "Second unknown",
          "unit": "context-dependent"
        }
      ],
      "assumptions": [
        "Coefficients and constants are real numbers",
        "Use a common unit for quantities compared"
      ],
      "review": "draft"
    },
    {
      "id": "physics.relative-position.form",
      "subject": "Physics",
      "conceptId": "physics.relative-position",
      "display": "d = vt + d₀",
      "variables": [
        {
          "symbol": "d",
          "meaning": "Position",
          "unit": "metres (example)"
        },
        {
          "symbol": "v",
          "meaning": "Constant velocity",
          "unit": "metres/second (example)"
        },
        {
          "symbol": "t",
          "meaning": "Time",
          "unit": "seconds (example)"
        },
        {
          "symbol": "d₀",
          "meaning": "Initial position",
          "unit": "metres (example)"
        }
      ],
      "assumptions": [
        "Uniform velocity and shared time origin",
        "Consistent signed position coordinates and units"
      ],
      "review": "draft"
    }
  ],
  "publicationReferences": []
}
;
