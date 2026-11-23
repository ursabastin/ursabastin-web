export type AcademicStatus = "active" | "preview" | "locked";

export interface AcademicUnit {
  id: string;
  code: string;
  title: string;
  status: "active" | "locked";
  lockLabel?: string;
  href?: string;
  description: string;
  blocks?: string[];
}

export interface AcademicSubject {
  id: string;
  code: string;
  title: string;
  department?: string;
  credits: number;
  status: AcademicStatus;
  progressBadge?: string;
  summary: string;
  units?: AcademicUnit[];
}

export interface AcademicSemester {
  id: string;
  code: string;
  label: string;
  status: "active" | "locked";
  lockLabel?: string;
  subjects: AcademicSubject[];
}

export interface AcademicYear {
  id: string;
  code: string;
  label: string;
  status: "active" | "locked";
  lockLabel?: string;
  semesters: AcademicSemester[];
}

export const ACADEMIC_META = {
  institution: "MES Abasaheb Garware College (Autonomous), Pune",
  degree: "BCA (Science)",
  curriculum: "NEP 2024 • BATCH B2 • ROLL 14080",
  tag: "SYSTEMS LAB • NEP 2024",
  title: "MES Abasaheb Garware College • BCA (Science) Semester 1 Vault",
  description:
    "Visual-first interactive bench-mentor vault across all 5 Semester 1 subjects: transistor & gate hardware, C memory & dry-run tables, HTML5/CSS3/JS & spoken viva formulas, dual-lens Graph Theory proofs, and Literary Gleam syntax engines.",
} as const;

export const ACADEMIC_YEARS: AcademicYear[] = [
  {
    id: "fy",
    code: "FY",
    label: "First Year",
    status: "active",
    semesters: [
      {
        id: "sem-1",
        code: "SEM 1",
        label: "Semester 1 (All 5 Subjects Active)",
        status: "active",
        subjects: [
          {
            id: "elc-113-th",
            code: "ELC-113-TH & 114-PR",
            title: "Principles of Digital Electronics & Breadboard Lab",
            department: "Prof. Vikram Gavhane • Dept. of Electronic Science",
            credits: 4,
            status: "active",
            progressBadge: "ALL 3 THEORY UNITS + 8 LABS ACTIVE (100%)",
            summary:
              "Transistor switching physics, 4 number systems, 12-path conversion compass, BCD/Gray/ASCII/Parity codes, 2's complement subtraction, 7 logic gates (IC 7400–7486), K-Maps, Adders, MUX/DEMUX, and 14-pin DIP breadboard lab.",
            units: [
              {
                id: "elc-u1",
                code: "UNIT 01 (10H)",
                title: "Unit 1.1, 1.2 & 1.3: Number Systems, Digital Codes & 2's Complement",
                status: "active",
                href: "/academics/unit-1-electronics",
                description:
                  "Complete hardware vault: Block 1.1 (NMOS switches, 4 bases, 0-31 odometer, Rule 1A/1B, 12-path compass), Block 1.2 (8421 BCD +6 adder, Gray code IC 7486, ASCII Bit-5 switch, Even/Odd parity noise lab), and Block 1.3 (Signed numbers, 1's & 2's complement subtractor).",
                blocks: [
                  "1.1 // Number Systems, Odometer, Rule 1A & 1B (100%)",
                  "1.2 // 8421 BCD +6 Adder & Gray Code IC 7486",
                  "1.2 // ASCII 7-Bit Bit-5 Switch & Parity Noise Lab",
                  "1.3 // Signed Binary, 1's & 2's Complement Subtractor",
                ],
              },
              {
                id: "elc-u2",
                code: "UNIT 02 (10H)",
                title: "Unit 2: Logic Gates (IC 7400 Series), Boolean Algebra & K-Maps",
                status: "active",
                href: "/academics/unit-1-electronics",
                description:
                  "Interactive 7-gate hardware bench (AND 7408, OR 7432, NOT 7404, NAND 7400, NOR 7402, XOR 7486, XNOR 74266), De Morgan's dual theorems, Boolean absorption laws, and 3-variable Gray-code Karnaugh Map (K-Map) grouping.",
                blocks: [
                  "2.1 // Basic Gates (AND 7408, OR 7432, NOT 7404)",
                  "2.2 // Boolean Laws & De Morgan's Dual Theorems",
                  "2.3 // Universal (NAND/NOR) & Special (XOR/XNOR) Gates",
                  "2.4 // Interactive Gray-Code Karnaugh Map (K-Map) Solver",
                ],
              },
              {
                id: "elc-u3",
                code: "UNIT 03 (10H)",
                title: "Unit 3: Combinational Circuits (Adders, MUX, DEMUX & Decoders)",
                status: "active",
                href: "/academics/unit-1-electronics",
                description:
                  "Interactive Half/Full Adder, IC 7483 4-bit Parallel Adder/Subtractor with Mode pin M, 4:1 Multiplexer railway track switch, 1:4 Demultiplexer, IC 7447 BCD-to-7-Segment decoder, and magnitude comparator.",
                blocks: [
                  "3.1 // Half Adder, Full Adder & IC 7483 Mode M Pin",
                  "3.2 // Interactive 4:1 Multiplexer & 1:4 Demultiplexer",
                  "3.3 // Encoders (74147) & 7-Segment Decoder (IC 7447)",
                  "3.4 // Digital Magnitude Comparator (IC 7485)",
                ],
              },
              {
                id: "elc-pr",
                code: "ELC-114-PR",
                title: "ELC-114-PR: Physical Breadboard Wiring & 14-Pin IC Lab",
                status: "active",
                href: "/academics/unit-1-electronics",
                description:
                  "Pin 7 GND & Pin 14 +5V VCC survival rules, the IC 7402 NOR reversed pinout trap, floating TTL inputs, and all 8 official Garware practical experiments with viva defense answers.",
                blocks: [
                  "LAB 1-2 // Logic Gates & Binary-to-Gray Code Converter",
                  "LAB 3-4 // Half/Full Adder & IC 7483 4-Bit Subtractor",
                  "LAB 5-6 // Parity Checker & 4:1 MUX / 1:4 DEMUX",
                  "LAB 7-8 // IC 7447 7-Segment Display & Priority Encoder",
                ],
              },
            ],
          },
          {
            id: "ca-111-th",
            code: "CA-111-TH & 112-PR",
            title: "Problem Solving using Computer & C Programming",
            department: "Ms. Suvarna Shitole • Dept. of Computer Science",
            credits: 4,
            status: "active",
            progressBadge: "ALL 4 UNITS + 11 VERIFIED GCC LAB PROGRAMS ACTIVE",
            summary:
              "Algorithms, ANSI flowcharts, 4-stage GCC pipeline, %d vs %02d zero-padding, 365.2422 Leap Year solar logic, switch-case elevator panel, Fibonacci Golden Spiral (n=5 vs n=35 trace), recursion stack frames, contiguous array RAM addresses, and template.c.",
            units: [
              {
                id: "c-u1",
                code: "UNIT 01 (8H)",
                title: "Unit 1: Algorithms, 4-Stage GCC Pipeline, Data Types & %02d",
                status: "active",
                href: "/academics/c-programming",
                description:
                  "5 mandatory algorithm properties, Preprocessor→Compiler→Assembler→Linker pipeline, int/int truncation vs % modulo remainder, format specifiers (%d, %02d, %.2f), and why scanf requires the & RAM address operator.",
                blocks: [
                  "1.1 // Algorithms, Flowcharts & 4-Stage GCC Pipeline",
                  "1.2 // C Tokens, Data Types (1B char, 4B int) & ASCII",
                  "1.3 // Interactive Division (/) vs Modulo (%) Simulator",
                  "1.4 // %d vs %02d Zero-Padding & scanf '&' Address Rule",
                ],
              },
              {
                id: "c-u2",
                code: "UNIT 02 (7H)",
                title: "Unit 2: If-Else, 365.2422 Leap Year, Switch & Fibonacci Spiral",
                status: "active",
                href: "/academics/c-programming",
                description:
                  "Decision ladders, dangling else, the 365.2422 days solar orbit Leap Year simulator (% 4, % 100 != 0, % 400 == 0), switch-case fall-through handbrake, and your interactive Fibonacci Golden Spiral trace table (n=5 vs n=21+).",
                blocks: [
                  "2.1 // If-Else Ladders & 365.2422 Leap Year Simulator",
                  "2.2 // Switch-Case Elevator Panel & Fall-Through Trap",
                  "2.3 // Entry vs Exit Loops (while, do-while, for ;;)",
                  "2.4 // Fibonacci Golden Spiral Dry-Run Table (n=5 vs n=35)",
                ],
              },
              {
                id: "c-u3",
                code: "UNIT 03 (7H)",
                title: "Unit 3: Functions, Pass-by-Value, Recursion Stack & Storage Classes",
                status: "active",
                href: "/academics/c-programming",
                description:
                  "Actual vs formal arguments, interactive fact(n) recursion call-stack frame visualizer, base condition vs stack overflow, and the 4 C storage classes (auto, register, static, extern).",
                blocks: [
                  "3.1 // User-Defined Functions & Pass-by-Value Isolation",
                  "3.2 // Interactive Recursion Call-Stack Frame Visualizer",
                  "3.3 // Auto, Register, Static & Extern Master Comparison",
                  "3.4 // Scope & Lifetime of Local vs Global Variables",
                ],
              },
              {
                id: "c-u4",
                code: "UNIT 04 (8H) + LAB",
                title: "Unit 4 & CA-112-PR: 1D/2D Arrays, RAM Calculator & 11 Lab Programs",
                status: "active",
                href: "/academics/c-programming",
                description:
                  "Interactive contiguous array RAM calculator (Base + i * 4), 2D matrix Row-Major layout, Linear Search O(N) vs Bubble Sort O(N²), copyable template.c boilerplate, and all 11 GCC-verified practical solutions.",
                blocks: [
                  "4.1 // Interactive Array RAM Address Calculator",
                  "4.2 // Linear Search O(N) vs Bubble Sort O(N²)",
                  "LAB // Copyable C Starter Boilerplate (template.c)",
                  "LAB // All 11 Verified Exercise 2 & 3 Practical Programs",
                ],
              },
            ],
          },
          {
            id: "sec-101-ca",
            code: "SEC-101-CA",
            title: "Basics of Web Designing (HTML5, CSS3, Bootstrap, JS & jQuery)",
            department: "Ms. Rutuja Wable • Dept. of Computer Science",
            credits: 2,
            status: "active",
            progressBadge: "LABS 1–3 SIGNED ✅ • LAB 4 FORMS & VIVA FORMULA READY",
            summary:
              "DOM render pipeline, Tables (colspan/rowspan), Frameset vs Iframe, Assignment 4 HTML5 Forms & GET vs POST packet inspector, CSS3 Box Model, Bootstrap 12-Col Grid, JS/jQuery, template.html, and the 3-Sentence Spoken Viva Formula.",
            units: [
              {
                id: "web-u1",
                code: "UNIT 01 (LAB 1–3)",
                title: "Unit 1: HTML5 Structure, Lists, Tables (colspan/rowspan) & Frames",
                status: "active",
                href: "/academics/web-designing",
                description:
                  "Checked and signed in lab! Covers <!DOCTYPE html> Standards Mode, paired vs void tags, <ol>/<ul>/<dl> lists, horizontal colspan vs vertical rowspan table merging, and <frameset> vs <iframe> spoken viva defense.",
                blocks: [
                  "1.1 // HTML5 Boilerplate & Browser DOM Render Pipeline",
                  "1.2 // Ordered, Unordered & Definition Lists (<dl>)",
                  "1.3 // Table Merging: Horizontal colspan vs Vertical rowspan",
                  "1.4 // <frameset> Grid Split vs <iframe> Embedded Window",
                ],
              },
              {
                id: "web-u2",
                code: "UNIT 02 (LAB 4)",
                title: "Unit 2: HTML5 Forms, GET vs POST & All 3 Assignment 4 Programs",
                status: "active",
                href: "/academics/web-designing",
                description:
                  "Next Monday's practical target! Interactive GET vs POST HTTP packet inspector, radio button shared name attribute rule, 15 HTML5 inputs, and full code for Assignment 4 Set A Q1 (Account), Set A Q2 (OS Survey), and Set B (Feedback).",
                blocks: [
                  "2.1 // Interactive GET vs POST HTTP Packet Inspector",
                  "2.2 // Radio 'name' Grouping, Checkboxes, Select & Textarea",
                  "2.3 // Assignment 4 Set A Q1 (Account) & Q2 (OS Survey)",
                  "2.4 // Assignment 4 Set B Q1 (Student Feedback Form)",
                ],
              },
              {
                id: "web-u3",
                code: "UNIT 03 (LAB 5–6)",
                title: "Unit 3: CSS3 Box Model, Specificity & Bootstrap 12-Column Grid",
                status: "active",
                href: "/academics/web-designing",
                description:
                  "Interactive CSS Box Model calculator (content-box vs border-box), Cascade specificity scoreboard (1000 > 100 > 10 > 1), float layouts, and Bootstrap 12-column responsive grid, 7 button classes, and 3 image shapes.",
                blocks: [
                  "3.1 // Interactive CSS Box Model (content-box vs border-box)",
                  "3.2 // CSS Specificity Scoreboard (1000 > 100 > 10 > 1)",
                  "3.3 // Bootstrap 12-Col Grid, Tables & 7 Button Classes",
                  "3.4 // Bootstrap Progress Bar (70%) & 3 Image Shapes",
                ],
              },
              {
                id: "web-u4",
                code: "UNIT 04 + VIVA",
                title: "Unit 4 & Viva Deck: JavaScript, DOM, jQuery & 3-Sentence Viva Formula",
                status: "active",
                href: "/academics/web-designing",
                description:
                  "Loose (==) vs Strict (===) equality, DOM getElementById validation, jQuery scroll-top / disable-button / character-counter snippets, copyable template.html, and the 3-Sentence Anti-Freeze Viva Formula.",
                blocks: [
                  "4.1 // JavaScript == vs === & DOM Form Validation",
                  "4.2 // jQuery Selectors, .prop('disabled') & Animations",
                  "VIVA // The 3-Sentence Brain-to-Mouth Anti-Freeze Formula",
                  "FAST // One-Click Copyable HTML5 Boilerplate (template.html)",
                ],
              },
            ],
          },
          {
            id: "mtc-111-th",
            code: "MTC-111-TH & 112-PR",
            title: "Graph Theory & Neo4j Graph Databases",
            department: "Prof. Akshay Shelke (FY Class Teacher) • Dept. of Mathematics",
            credits: 4,
            status: "active",
            progressBadge: "DUAL-LENS VISUAL-TO-EXAM-THEORY TRANSLATOR ACTIVE",
            summary:
              "Pairs how your visual mind sees graphs right next to exact 2-line formal exam definitions & theorem proofs: Handshaking Lemma, Special Graphs, Cut-Vertices & Bridges, Tree n−1 proof, BFS/DFS/Kruskal/Prim/Dijkstra, and Neo4j Cypher.",
            units: [
              {
                id: "math-u1",
                code: "UNIT 01 (8H)",
                title: "Unit 1: Graphs, Handshaking Lemma, Special Graphs & Matrices",
                status: "active",
                href: "/academics/graph-theory",
                description:
                  "Dual-lens visual-to-formal definitions, interactive Handshaking Theorem tester (Σ deg(v) = 2|E|), Complete/Cycle/Wheel/Bipartite/Hypercube calculators, Adjacency vs Incidence matrices, and 4 Isomorphism invariants.",
                blocks: [
                  "1.1 // Interactive Handshaking Theorem & Formal 3-Line Proof",
                  "1.2 // Special Graphs Calculator (Kₙ, Cₙ, Wₙ, Kₘ,ₙ, Qₙ)",
                  "1.3 // Adjacency Matrix (n×n) vs Incidence Matrix (n×m)",
                  "1.4 // The 4 Graph Isomorphism Invariant Checklists",
                ],
              },
              {
                id: "math-u2",
                code: "UNIT 02 (6H)",
                title: "Unit 2: Walks, Paths, Cut-Vertices, Bridges & Tree Proofs",
                status: "active",
                href: "/academics/graph-theory",
                description:
                  "Walk vs Trail vs Path vs Cycle comparison, Cut-Vertex (Articulation Point) and Bridge (Cut-Edge) formal definitions, interactive Tree |E| = n − 1 calculator, and formal induction proof for exams.",
                blocks: [
                  "2.1 // Walk vs Trail vs Path vs Closed Cycle Classifier",
                  "2.2 // Cut-Vertex & Bridge (Cut-Edge) Exam Definitions",
                  "2.3 // Interactive Tree Edge Calculator (|E| = n − 1)",
                  "2.4 // Formal Induction Proof that a Tree has n − 1 Edges",
                ],
              },
              {
                id: "math-u3",
                code: "UNIT 03 (12H)",
                title: "Unit 3: Graph Algorithms (BFS, DFS, Kruskal, Prim & Dijkstra)",
                status: "active",
                href: "/academics/graph-theory",
                description:
                  "Highest exam weight (12 lectures)! Visual queue/stack rules for BFS and DFS, interactive step-by-step Kruskal MST cycle-check walkthrough, Prim's MST tree growth, and Dijkstra's shortest-path relaxation recipe.",
                blocks: [
                  "3.1 // BFS (FIFO Level Queue) vs DFS (LIFO Backtrack Stack)",
                  "3.2 // Interactive Kruskal's MST Step-by-Step Trace",
                  "3.3 // Prim's Connected Minimum Spanning Tree Recipe",
                  "3.4 // Dijkstra's Shortest Path Relaxation Formula",
                ],
              },
              {
                id: "math-u4",
                code: "UNIT 04 (4H)",
                title: "Unit 4: Graph Databases & Neo4j Cypher Query Language",
                status: "active",
                href: "/academics/graph-theory",
                description:
                  "Why Graph DBs beat SQL JOINs (Index-Free Adjacency), the 4 components of a Property Graph (Nodes, Labels, Directed Relationships, JSON Properties), and ready-to-write Neo4j Cypher CREATE and MATCH queries.",
                blocks: [
                  "4.1 // Why Graph Databases Beat Relational SQL JOINs",
                  "4.2 // Property Graph: Nodes, Labels, Edges & Properties",
                  "4.3 // Neo4j Cypher ASCII-Art CREATE Pattern Syntax",
                  "4.4 // Neo4j Cypher MATCH, WHERE & RETURN Exam Queries",
                ],
              },
            ],
          },
          {
            id: "aec-101-eng",
            code: "AEC-101-ENG",
            title: "Introduction to Language & Literature I (Literary Gleam)",
            department: "Prof. Sudhakar Ahire • Dept. of English",
            credits: 2,
            status: "active",
            progressBadge: "ALL 4 TEXTS + 8 GRAMMAR ENGINES + VIVA PITCH ACTIVE",
            summary:
              "Complete Literary Gleam prose & poetry annotations (Engine Trouble, The Gift of the Magi, A Red Red Rose, The Felling of the Banyan Tree), interactive Active↔Passive Voice & Concord grammar engine, and your 60-Second Oral Viva Elevator Pitch.",
            units: [
              {
                id: "eng-u1",
                code: "UNIT 01 (PROSE)",
                title: "Unit 1: Engine Trouble (Narayan) & The Gift of the Magi (O. Henry)",
                status: "active",
                href: "/academics/english-communication",
                description:
                  "Gaiety Land ticket #1005 road-engine irony, temple elephant & compound wall crash, Swamiji & earthquake well-cork resolution; Della's $1.87 savings, $20 hair sacrifice, Jim's gold watch, and cosmic situational irony.",
                blocks: [
                  "1.1 // Engine Trouble: Gaiety Land Ticket #1005 & Rent Irony",
                  "1.2 // Engine Trouble: Temple Elephant Crash & Well Cork Climax",
                  "1.3 // Gift of the Magi: Della's $1.87 & Madame Sofronie ($20)",
                  "1.4 // Gift of the Magi: Fob Chain vs Combs Situational Irony",
                ],
              },
              {
                id: "eng-u2",
                code: "UNIT 02 (POETRY)",
                title: "Unit 2: A Red, Red Rose (Burns) & Felling of the Banyan Tree (Chitre)",
                status: "active",
                href: "/academics/english-communication",
                description:
                  "Robert Burns's June rose & melody similes plus dry seas & melting rocks hyperboles; Dilip Chitre's 200-year-old Baroda banyan giant (50-ft circumference, 50 men × 7 days) and cultural uprooting to Bombay.",
                blocks: [
                  "2.1 // A Red, Red Rose: Similes (June Rose & Sweet Melody)",
                  "2.2 // A Red, Red Rose: Hyperboles (Dry Seas & Melting Rocks)",
                  "2.3 // Banyan Tree: 50-Ft Circumference & 50 Men × 7 Days",
                  "2.4 // Banyan Tree: Grandmother's Plea & Baroda→Bombay Exile",
                ],
              },
              {
                id: "eng-u3",
                code: "UNIT 03 (GRAMMAR)",
                title: "Unit 3: Interactive Active↔Passive Voice, Concord, Tenses & Modals",
                status: "active",
                href: "/academics/english-communication",
                description:
                  "Interactive Active-to-Passive Voice transformer across tenses, high-frequency Subject-Verb Concord laws (Either/Or, As well as, Each/Everyone), Conditionals, and Literary Gleam Ch. 3 & 4 exercises.",
                blocks: [
                  "3.1 // Interactive Active ↔ Passive Voice Tense Transformer",
                  "3.2 // High-Frequency Subject-Verb Concord Exam Laws",
                  "3.3 // Primary vs Modal Auxiliaries & 4 Conditional Types",
                  "3.4 // Punctuation Rules (Commas, Semicolons & Apostrophes)",
                ],
              },
              {
                id: "eng-u4",
                code: "UNIT 04 (SPOKEN)",
                title: "Unit 4: 60-Second BCA Elevator Pitch & Spoken Viva Defense",
                status: "active",
                href: "/academics/english-communication",
                description:
                  "Word-for-word 60-second self-introduction tailored for Richard Sabastin (Roll 14080, Batch B2) to deliver confidently during practical and internal oral viva examinations.",
                blocks: [
                  "4.1 // Word-for-Word 60-Second BCA Oral Viva Elevator Pitch",
                  "4.2 // Formal Academic Register vs Casual Register Rules",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "sem-2",
        code: "SEM 2",
        label: "Semester 2",
        status: "locked",
        lockLabel: "Unlocks in Semester 2 (Jan 2027)",
        subjects: [],
      },
    ],
  },
  {
    id: "sy",
    code: "SY",
    label: "Second Year",
    status: "locked",
    lockLabel: "Unlocks Next",
    semesters: [
      {
        id: "sem-3",
        code: "SEM 3",
        label: "Semester 3",
        status: "locked",
        lockLabel: "Unlocks Next",
        subjects: [],
      },
      {
        id: "sem-4",
        code: "SEM 4",
        label: "Semester 4",
        status: "locked",
        lockLabel: "Unlocks Next",
        subjects: [],
      },
    ],
  },
  {
    id: "ty",
    code: "TY",
    label: "Third Year",
    status: "locked",
    lockLabel: "Unlocks Next",
    semesters: [
      {
        id: "sem-5",
        code: "SEM 5",
        label: "Semester 5",
        status: "locked",
        lockLabel: "Unlocks Next",
        subjects: [],
      },
      {
        id: "sem-6",
        code: "SEM 6",
        label: "Semester 6",
        status: "locked",
        lockLabel: "Unlocks Next",
        subjects: [],
      },
    ],
  },
];
