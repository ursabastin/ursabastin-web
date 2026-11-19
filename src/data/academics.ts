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
  tag: "ACADEMIC VAULT • NEP 2024",
  title: "MES Abasaheb Garware College • BCA (Science)",
  description:
    "Interactive lecture logs, discrete mathematical foundations, and digital electronics laboratory models.",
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
              "Physical switching limits, number systems, digital codes, binary arithmetic, Boolean gates, and combinational circuits.",
            units: [
              {
                id: "unit-1",
                code: "UNIT 01",
                title: "Unit 1.1: Number Systems & Inter-conversions",
                status: "active",
                href: "/academics/unit-1-electronics",
                description:
                  "Complete Unit 1.1 interactive vault: physical origin of digital hardware, 4 number systems odometer, positional weights (Rule 1A), successive division & fractional multiplication (Rule 1B), and the 12-variation conversion compass.",
                blocks: [
                  "1.1 Physical Origin of Digital Hardware",
                  "1.2 The 4 Number Systems & Odometer",
                  "1.3 Rule 1A: Positional Weights (Base r → Dec)",
                  "1.4 Rule 1B: Division & Multiplication (Dec → Any)",
                  "1.5 Universal 12-Variation Conversion Compass",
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
                title: "ELC-114-PR: Practical Lab Work",
                status: "locked",
                lockLabel: "Unlocks Next",
                description:
                  "Hardware breadboard verification, IC truth-table testing, and combinational circuit lab journals.",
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
              "Flowcharts, structured control flow, functions, arrays, pointers, and memory layout fundamentals.",
          },
          {
            id: "mtc-113-th",
            code: "MTC-113-TH",
            title: "Foundation Mathematics / Graph Theory",
            credits: 2,
            status: "preview",
            summary:
              "Sets, relations, propositional logic, combinatorics, and discrete graph representations.",
          },
          {
            id: "sec-101-ca",
            code: "SEC-101-CA",
            title: "Basics of Web Designing",
            credits: 2,
            status: "preview",
            summary:
              "Semantic HTML5 document architecture, responsive CSS layout systems, and client-side scripting.",
          },
          {
            id: "aec-101-eng",
            code: "AEC-101-ENG",
            title: "English Language & Literature",
            credits: 2,
            status: "preview",
            summary:
              "Technical communication clarity, comprehension analysis, and formal academic writing.",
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
