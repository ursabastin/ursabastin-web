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
  institution: "MES Abasaheb Garware College",
  degree: "BCA (Science)",
  curriculum: "NEP 2024",
  tag: "SYSTEMS LAB • NEP 2024",
  title: "MES Abasaheb Garware College • BCA (Science)",
  description:
    "First-principles hardware simulations, transistor physics, discrete mathematical logic, and interactive exam-proof conversion engines.",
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
        label: "Semester 1",
        status: "active",
        subjects: [
          {
            id: "elc-113-th",
            code: "ELC-113-TH",
            title: "Principles of Digital Electronics",
            department: "Department of Electronic Science • MES Garware College",
            credits: 2,
            status: "active",
            summary:
              "Transistor switching physics, bit-compressed number systems, exam-proof base inter-conversions, Boolean gates, and combinational circuits.",
            units: [
              {
                id: "unit-1",
                code: "UNIT 01",
                title: "Unit 1.1 & 1.2: Number Systems & Digital Codes",
                status: "active",
                href: "/academics/unit-1-electronics",
                description:
                  "Complete Block 1.1 & 1.2 hardware vault: Block 1.1 (switches, 4 bases, 0-31 odometer, Rule 1A positional weights, Rule 1B successive division, 12-path compass) + Block 1.2 (8421 BCD +6 adder, Gray code XOR ladder, ASCII 7-bit Bit-5 switch, Even/Odd parity wire noise lab).",
                blocks: [
                  "1.1 // Number Systems, Odometer, Rule 1A & 1B (100%)",
                  "1.2 // 8421 BCD Adder & +6 Correction Lab",
                  "1.2 // Gray Code Unit-Distance & XOR Ladder (IC 7486)",
                  "1.2 // ASCII 7-Bit & Bit-5 Case Secret",
                  "1.2 // Even/Odd Parity & Wire Noise Simulator",
                ],
              },
              {
                id: "unit-2",
                code: "UNIT 02",
                title: "Unit 2: Boolean Algebra & Logic Gates",
                status: "locked",
                lockLabel: "Unlocks Next",
                description:
                  "Boolean postulates, De Morgan's theorems, canonical SOP/POS forms, and Karnaugh map minimization.",
              },
              {
                id: "unit-3",
                code: "UNIT 03",
                title: "Unit 3: Combinational Circuits",
                status: "locked",
                lockLabel: "Unlocks Next",
                description:
                  "Half/full adders, multiplexers, demultiplexers, encoders, decoders, and magnitude comparators.",
              },
              {
                id: "elc-114-pr",
                code: "ELC-114-PR",
                title: "ELC-114-PR: Physical Breadboard Practicals",
                status: "locked",
                lockLabel: "Unlocks Next",
                description:
                  "Physical breadboard hardware wiring, IC truth-table verification, and combinational circuit lab journals.",
              },
            ],
          },
          {
            id: "ca-111-th",
            code: "CA-111-TH",
            title: "Problem Solving & C Programming",
            credits: 2,
            status: "preview",
            summary:
              "Algorithmic flowcharts, structured control paths, pointers, and raw C memory layouts.",
          },
          {
            id: "mtc-113-th",
            code: "MTC-113-TH",
            title: "Foundation Mathematics / Graph Theory",
            credits: 2,
            status: "preview",
            summary:
              "Set mechanics, relational structures, propositional logic, and discrete graph topologies.",
          },
          {
            id: "sec-101-ca",
            code: "SEC-101-CA",
            title: "Basics of Web Designing",
            credits: 2,
            status: "preview",
            summary:
              "Semantic document trees, responsive layout engines, and interactive browser DOM scripting.",
          },
          {
            id: "aec-101-eng",
            code: "AEC-101-ENG",
            title: "English Language & Literature",
            credits: 2,
            status: "preview",
            summary:
              "Precision technical writing, analytical reading, and clear engineering exposition.",
          },
        ],
      },
      {
        id: "sem-2",
        code: "SEM 2",
        label: "Semester 2",
        status: "locked",
        lockLabel: "Unlocks in Semester 2 (Dec 2026 / Jan 2027)",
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
