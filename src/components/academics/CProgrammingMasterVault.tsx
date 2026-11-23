"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Copy,
  Check,
} from "lucide-react";
import MobileQrModal from "@/components/academics/MobileQrModal";

type CTab = "unit-1" | "unit-2" | "unit-3" | "unit-4" | "lab-vault";

const BOILERPLATE_C = `#include <stdio.h>

int main()
{
    /* 1. Variable Declarations */
    int n;

    /* 2. User Input (Never forget '&' address-of!) */
    printf("Enter a number: ");
    scanf("%d", &n);

    /* 3. Core Logic Here */
    printf("You entered: %d\\n", n);

    return 0;
}`;

const VERIFIED_LAB_PROGRAMS = [
  {
    id: "ex2-a1",
    badge: "EX 2 • SET A Q1 • VERIFIED",
    title: "Even or Odd Checker (Modulo % 2 Engine)",
    logic: "n % 2 == 0 checks if dividing by 2 leaves zero remainder.",
    code: `#include <stdio.h>

int main()
{
    int n;
    printf("Enter an integer: ");
    scanf("%d", &n);

    if (n % 2 == 0)
        printf("%d is Even.\\n", n);
    else
        printf("%d is Odd.\\n", n);

    return 0;
}`,
  },
  {
    id: "ex2-a2",
    badge: "EX 2 • SET A Q2 • VERIFIED",
    title: "Check if First Number is Between the Other Two",
    logic: "Covers both orders: (a > b && a < c) || (a > c && a < b).",
    code: `#include <stdio.h>

int main()
{
    int a, b, c;
    printf("Enter three numbers (a b c): ");
    scanf("%d %d %d", &a, &b, &c);

    if ((a > b && a < c) || (a > c && a < b))
        printf("%d lies strictly between %d and %d.\\n", a, b, c);
    else
        printf("%d is NOT between %d and %d.\\n", a, b, c);

    return 0;
}`,
  },
  {
    id: "ex2-a3",
    badge: "EX 2 • SET A Q3 • VERIFIED",
    title: "Character is a Digit ('0' to '9' ASCII 48–57)",
    logic: "In hardware, '0' is 48 and '9' is 57. Checks ch >= '0' && ch <= '9'.",
    code: `#include <stdio.h>

int main()
{
    char ch;
    printf("Enter any character: ");
    scanf(" %c", &ch);

    if (ch >= '0' && ch <= '9')
        printf("'%c' is a Digit (ASCII %d).\\n", ch, ch);
    else
        printf("'%c' is NOT a Digit (ASCII %d).\\n", ch, ch);

    return 0;
}`,
  },
  {
    id: "ex2-a4",
    badge: "EX 2 • SET A Q4 • VERIFIED",
    title: "Divisible by Both 5 and 7",
    logic: "Both remainders must be 0 simultaneously using logical AND (&&).",
    code: `#include <stdio.h>

int main()
{
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);

    if (n % 5 == 0 && n % 7 == 0)
        printf("%d is divisible by BOTH 5 and 7.\\n", n);
    else
        printf("%d is NOT divisible by both 5 and 7.\\n", n);

    return 0;
}`,
  },
  {
    id: "ex2-a5",
    badge: "EX 2 • SET A Q5 • VERIFIED",
    title: "Income Tax Slab Calculator (< 1.5L, 1.5L–3L, > 3L)",
    logic: "Multi-level else-if ladder evaluating top-down slabs.",
    code: `#include <stdio.h>

int main()
{
    float salary, tax = 0.0f;
    printf("Enter annual basic salary: ");
    scanf("%f", &salary);

    if (salary < 150000)
        tax = 0.0f;
    else if (salary <= 300000)
        tax = salary * 0.20f;
    else
        tax = salary * 0.30f;

    printf("Applicable Income Tax: Rs. %.2f\\n", tax);
    return 0;
}`,
  },
  {
    id: "ex2-a6",
    badge: "EX 2 • SET A Q6 • VERIFIED",
    title: "Vowel or Consonant Checker",
    logic: "Logical OR (||) chain checking a, e, i, o, u (lower & uppercase).",
    code: `#include <stdio.h>

int main()
{
    char ch;
    printf("Enter an alphabet: ");
    scanf(" %c", &ch);

    if (ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u'||
        ch=='A'||ch=='E'||ch=='I'||ch=='O'||ch=='U')
        printf("'%c' is a Vowel.\\n", ch);
    else
        printf("'%c' is a Consonant.\\n", ch);

    return 0;
}`,
  },
  {
    id: "ex2-b1",
    badge: "EX 2 • SET B Q1 • VERIFIED",
    title: "4-Way ASCII Character Classifier (Digit / Upper / Lower / Symbol)",
    logic: "Maps ASCII ranges: 48–57 (Digit), 65–90 (Upper), 97–122 (Lower).",
    code: `#include <stdio.h>

int main()
{
    char ch;
    printf("Enter a character: ");
    scanf(" %c", &ch);

    if (ch >= '0' && ch <= '9')
        printf("'%c' is a Digit (ASCII %d).\\n", ch, ch);
    else if (ch >= 'A' && ch <= 'Z')
        printf("'%c' is an Uppercase Alphabet (ASCII %d).\\n", ch, ch);
    else if (ch >= 'a' && ch <= 'z')
        printf("'%c' is a Lowercase Alphabet (ASCII %d).\\n", ch, ch);
    else
        printf("'%c' is a Special Symbol (ASCII %d).\\n", ch, ch);

    return 0;
}`,
  },
  {
    id: "ex2-b2",
    badge: "EX 2 • SET B Q2 • VERIFIED",
    title: "24-Hour Time Validator with %02d Zero-Padding",
    logic: "0 <= hr < 24, 0 <= min < 60, 0 <= sec < 60; %02d pads single digits with leading 0.",
    code: `#include <stdio.h>

int main()
{
    int hr, min, sec;
    printf("Enter time (HH MM SS): ");
    scanf("%d %d %d", &hr, &min, &sec);

    if ((hr >= 0 && hr < 24) && (min >= 0 && min < 60) && (sec >= 0 && sec < 60))
        printf("Valid Time: %02d:%02d:%02d\\n", hr, min, sec);
    else
        printf("Invalid Time!\\n");

    return 0;
}`,
  },
  {
    id: "ex2-b3",
    badge: "EX 2 • SET B Q3 • VERIFIED",
    title: "Astronomical Leap Year Checker (365.2422 Days Rule)",
    logic: "(year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)",
    code: `#include <stdio.h>

int main()
{
    int year;
    printf("Enter year: ");
    scanf("%d", &year);

    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
        printf("%d is a Leap Year.\\n", year);
    else
        printf("%d is NOT a Leap Year.\\n", year);

    return 0;
}`,
  },
  {
    id: "ex3-a1",
    badge: "EX 3 • SET A Q1 • SWITCH-CASE",
    title: "Single Digit (0–9) to Word Elevator Panel",
    logic: "switch(digit) jumps directly to matching case label; break stops fall-through.",
    code: `#include <stdio.h>

int main()
{
    int digit;
    printf("Enter a single digit (0-9): ");
    scanf("%d", &digit);

    switch(digit)
    {
        case 0: printf("Zero\\n");  break;
        case 1: printf("One\\n");   break;
        case 2: printf("Two\\n");   break;
        case 3: printf("Three\\n"); break;
        case 4: printf("Four\\n");  break;
        case 5: printf("Five\\n");  break;
        case 6: printf("Six\\n");   break;
        case 7: printf("Seven\\n"); break;
        case 8: printf("Eight\\n"); break;
        case 9: printf("Nine\\n");  break;
        default: printf("Error: Not a single digit!\\n");
    }
    return 0;
}`,
  },
  {
    id: "ex3-a2",
    badge: "EX 3 • SET A Q2 • SWITCH-CASE",
    title: "4-Function Pocket Calculator (+, -, *, /) with Zero-Guard",
    logic: "Notice the space in scanf(\" %c\", &op) to eat the Enter key, plus if(b == 0) guard!",
    code: `#include <stdio.h>

int main()
{
    int a, b;
    char op;

    printf("Enter first number: ");
    scanf("%d", &a);
    printf("Enter operator (+, -, *, /): ");
    scanf(" %c", &op); /* Space before %c ignores leftover Enter key! */
    printf("Enter second number: ");
    scanf("%d", &b);

    switch(op)
    {
        case '+': printf("Result: %d\\n", a + b); break;
        case '-': printf("Result: %d\\n", a - b); break;
        case '*': printf("Result: %d\\n", a * b); break;
        case '/':
            if (b == 0)
                printf("Error: Division by zero is undefined!\\n");
            else
                printf("Result: %d\\n", a / b);
            break;
        default:
            printf("Error: Invalid operator '%c'!\\n", op);
    }
    return 0;
}`,
  },
];

export default function CProgrammingMasterVault() {
  const [activeTab, setActiveTab] = useState<CTab>("unit-1");
  const [copiedBoilerplate, setCopiedBoilerplate] = useState(false);

  // Unit 1 Interactive Modulo & Format Specifier State
  const [modA, setModA] = useState<number>(25);
  const [modB, setModB] = useState<number>(4);
  const [padNum, setPadNum] = useState<number>(7);

  // Unit 2 Leap Year & Fibonacci Spiral State
  const [testYear, setTestYear] = useState<number>(1988);
  const [fibTerms, setFibTerms] = useState<number>(8);

  // Unit 3 Recursion Call Stack State
  const [factN, setFactN] = useState<number>(4);

  // Unit 4 Array Memory Address State
  const [arrIdx, setArrIdx] = useState<number>(3);

  const copyTemplate = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(BOILERPLATE_C);
      setCopiedBoilerplate(true);
      setTimeout(() => setCopiedBoilerplate(false), 2000);
    }
  };

  // Compute Fibonacci trace rows
  const fibRows: { i: number; s1: number; s2: number; s3: number }[] = [];
  let s1 = 0;
  let s2 = 1;
  for (let i = 1; i <= fibTerms; i++) {
    const s3 = s1 + s2;
    fibRows.push({ i, s1, s2, s3 });
    s1 = s2;
    s2 = s3;
  }

  // Leap year astronomical check
  const div4 = testYear % 4 === 0;
  const notCent = testYear % 100 !== 0;
  const div400 = testYear % 400 === 0;
  const isLeap = (div4 && notCent) || div400;

  return (
    <div className="space-y-8">
      {/* Top Subject Header */}
      <div className="border-2 border-noir-bone bg-noir-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/academics#ca-111-th"
            className="min-h-[44px] inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-bold text-noir-ash hover:text-noir-bone transition-colors"
          >
            <ArrowLeft size={12} />
            <span>BACK TO SEM 1 SUBJECT MATRIX</span>
          </Link>
          <MobileQrModal />
        </div>

        <div className="space-y-1">
          <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
            CA-111-TH &amp; CA-112-PR • MS. SUVARNA SHITOLE • 4 CREDITS TOTAL
          </div>
          <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone">
            Problem Solving &amp; C Programming — Complete 4-Unit &amp; Lab Vault
          </h1>
          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            First-principles C architecture: GCC 4-stage pipeline, ASCII bit reality, <code className="text-noir-bone">%02d</code> format decorators, the <code className="text-noir-bone">365.2422</code> Leap Year logic, the Fibonacci Golden Spiral (<code className="text-noir-bone">n = 5</code> vs <code className="text-noir-bone">n = 35</code> trace), Recursion call stacks, Row-Major RAM pointers, and your 11 GCC-verified Lab Programs.
          </p>
        </div>

        {/* 5-Tab Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 pt-1">
          {[
            {
              id: "unit-1" as const,
              code: "UNIT 01",
              title: "Algorithms, GCC, Types & %d/%02d",
              badge: "8 LECTURES",
            },
            {
              id: "unit-2" as const,
              code: "UNIT 02",
              title: "If-Else, Switch & Fibonacci Spiral",
              badge: "7 LECTURES",
            },
            {
              id: "unit-3" as const,
              code: "UNIT 03",
              title: "Functions, Recursion & Storage",
              badge: "7 LECTURES",
            },
            {
              id: "unit-4" as const,
              code: "UNIT 04",
              title: "1D/2D Arrays, RAM & Sorting",
              badge: "8 LECTURES",
            },
            {
              id: "lab-vault" as const,
              code: "CA-112-PR",
              title: "11 Verified Lab Programs & Template",
              badge: "100% READY",
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[56px] text-left p-2.5 border-2 transition-colors flex flex-col justify-between ${
                  active
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-bg text-noir-bone border-noir-border hover:border-noir-bone"
                }`}
              >
                <div className="flex items-center justify-between gap-1 w-full">
                  <span className="text-[10px] font-mono font-bold uppercase">
                    {tab.code}
                  </span>
                  <span
                    className={`text-[8px] font-mono px-1.5 py-0.5 uppercase font-bold ${
                      active
                        ? "bg-noir-bg text-noir-bone"
                        : "bg-noir-ochre-muted text-noir-ochre"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </div>
                <div className="text-[11px] font-bold leading-snug mt-1">
                  {tab.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* UNIT 1: ALGORITHMS, GCC PIPELINE, DATA TYPES, OPERATORS & %02d */}
      {activeTab === "unit-1" && (
        <div className="space-y-8">
          {/* 1.1 Algorithms & 4-Stage GCC Pipeline */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 1.1 – 1.4 // ALGORITHMS, FLOWCHARTS &amp; THE 4-STAGE GCC PIPELINE
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              How Your <code className="text-noir-ochre">main.c</code> Becomes a CPU Executable (<code className="text-noir-ochre">a.exe</code>)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
              {[
                {
                  step: "01 // PREPROCESSOR (cpp)",
                  file: "main.c → main.i",
                  desc: "Expands #include <stdio.h> and #define macros; strips all /* comments */.",
                },
                {
                  step: "02 // COMPILER (cc1)",
                  file: "main.i → main.s",
                  desc: "Checks C grammar & types; translates C code into CPU Assembly instructions.",
                },
                {
                  step: "03 // ASSEMBLER (as)",
                  file: "main.s → main.o",
                  desc: "Converts assembly mnemonics (MOV, ADD) into raw binary machine object code.",
                },
                {
                  step: "04 // LINKER (ld)",
                  file: "main.o → main.exe",
                  desc: "Wires your code to pre-compiled C library functions like printf() and scanf().",
                },
              ].map((st) => (
                <div key={st.step} className="p-3.5 bg-noir-bg border border-noir-border space-y-1.5">
                  <div className="text-[10px] font-bold text-noir-ochre">{st.step}</div>
                  <div className="font-bold text-[#1E5680]">{st.file}</div>
                  <p className="text-noir-ash font-sans text-xs leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 1.2 Interactive Division (/) vs Modulo (%) & Format Specifier (%d vs %02d) */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 1.7 &amp; 1.8 // INTERACTIVE OPERATOR &amp; FORMAT SPECIFIER LAB
            </div>
            <h3 className="font-display text-base sm:text-xl font-bold text-noir-bone">
              Integer Division (<code className="text-noir-ochre">/</code>) vs Modulo Remainder (<code className="text-noir-ochre">%</code>) &amp; <code className="text-noir-ochre">%02d</code> Padding
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Division vs Modulo */}
              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-3 font-mono text-xs">
                <div className="font-bold text-noir-ochre uppercase">
                  1. INTEGER DIVISION vs MODULO REMAINDER
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-noir-dim">Dividend (a): {modA}</label>
                    <input
                      type="range"
                      min={1}
                      max={100}
                      value={modA}
                      onChange={(e) => setModA(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-noir-dim">Divisor (b): {modB}</label>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={modB}
                      onChange={(e) => setModB(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div className="p-2 bg-noir-surface border border-noir-border">
                    <div className="text-[10px] text-noir-dim">{modA} / {modB} (int)</div>
                    <div className="text-base font-bold text-noir-bone">
                      {Math.floor(modA / modB)}
                    </div>
                  </div>
                  <div className="p-2 bg-noir-surface border border-noir-border">
                    <div className="text-[10px] text-noir-dim">{modA} % {modB} (rem)</div>
                    <div className="text-base font-bold text-[#1B6B46]">
                      {modA % modB}
                    </div>
                  </div>
                  <div className="p-2 bg-noir-surface border border-noir-border">
                    <div className="text-[10px] text-noir-dim">(float){modA}/{modB}</div>
                    <div className="text-base font-bold text-[#1E5680]">
                      {(modA / modB).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>

              {/* %d vs %02d Decorator */}
              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-3 font-mono text-xs">
                <div className="font-bold text-noir-ochre uppercase">
                  2. WHAT DOES %d AND %02d ACTUALLY DO?
                </div>
                <div>
                  <label className="block text-[10px] text-noir-dim">
                    Test Integer Value: {padNum}
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={125}
                    value={padNum}
                    onChange={(e) => setPadNum(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="p-2.5 bg-noir-surface border border-noir-border">
                    <div className="text-[10px] text-noir-dim">printf(&quot;%d&quot;, {padNum})</div>
                    <div className="text-base font-bold text-noir-bone">{padNum}</div>
                    <div className="text-[9px] text-noir-ash mt-0.5">Raw Decimal Integer</div>
                  </div>
                  <div className="p-2.5 bg-noir-surface border border-[#1B6B46]">
                    <div className="text-[10px] text-noir-dim">printf(&quot;%02d&quot;, {padNum})</div>
                    <div className="text-base font-bold text-[#1B6B46]">
                      {String(padNum).padStart(2, "0")}
                    </div>
                    <div className="text-[9px] text-noir-ash mt-0.5">
                      {padNum < 10
                        ? "1-digit → adds leading '0'!"
                        : "2+ digits → prints normally!"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 1.3 Data Types & Memory Table */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-3">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 1.5 &amp; 1.6 // C DATA TYPES, RAM SIZES &amp; WHY scanf NEEDS &apos;&amp;&apos;
            </div>
            <div className="p-3 bg-noir-bg border-l-4 border-l-[#A82835] text-xs text-noir-bone">
              <strong>The #1 Viva Question: Why do we write <code className="text-[#A82835]">scanf(&quot;%d&quot;, &amp;n)</code> with an ampersand <code className="text-[#A82835]">&amp;</code>?</strong>
              <br />
              Because C passes arguments by value! To store a number typed on the keyboard into variable <code className="font-mono">n</code>, <code className="font-mono">scanf</code> needs the physical <strong>RAM House Address</strong> of <code className="font-mono">n</code> (<code className="font-mono">&amp;n</code>). Without <code className="font-mono">&amp;</code>, <code className="font-mono">scanf</code> tries to write into a random garbage memory address and crashes (Segmentation Fault)!
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-noir-bg border-b border-noir-border text-left">
                    <th className="p-2 border border-noir-border">Data Type</th>
                    <th className="p-2 border border-noir-border">RAM Size (64-bit GCC)</th>
                    <th className="p-2 border border-noir-border">Format Specifier</th>
                    <th className="p-2 border border-noir-border">Value Range</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">char</td>
                    <td className="p-2 border border-noir-border">1 Byte (8 bits)</td>
                    <td className="p-2 border border-noir-border">%c (or %d for ASCII)</td>
                    <td className="p-2 border border-noir-border">-128 to +127 (ASCII 0..255)</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">int</td>
                    <td className="p-2 border border-noir-border">4 Bytes (32 bits)</td>
                    <td className="p-2 border border-noir-border">%d</td>
                    <td className="p-2 border border-noir-border">-2,147,483,648 to +2,147,483,647</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">float</td>
                    <td className="p-2 border border-noir-border">4 Bytes (32 bits)</td>
                    <td className="p-2 border border-noir-border">%f (%.2f for 2 decimals)</td>
                    <td className="p-2 border border-noir-border">~6 decimal digits precision</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">double</td>
                    <td className="p-2 border border-noir-border">8 Bytes (64 bits)</td>
                    <td className="p-2 border border-noir-border">%lf</td>
                    <td className="p-2 border border-noir-border">~15 decimal digits precision</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 2: IF-ELSE, LEAP YEAR .2422, SWITCH-CASE & FIBONACCI SPIRAL */}
      {activeTab === "unit-2" && (
        <div className="space-y-8">
          {/* 2.1 The 365.2422 Astronomical Leap Year Simulator */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 2.1 // WHY LEAP YEAR HAS % 100 != 0 || % 400 == 0
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              The <code className="text-noir-ochre">365.2422</code> Solar Orbit Simulator
            </h2>
            <p className="text-xs text-noir-ash leading-relaxed">
              Earth takes <strong>365.2422 days</strong> to orbit the Sun. Adding a leap day every 4 years (<code className="text-noir-bone">+0.25</code>) adds too much time (<code className="text-noir-bone">+0.0078 days/yr</code>). So we apply the <strong>Century Brake</strong> (<code className="text-noir-bone">year % 100 != 0</code>) every 100 years, and fine-tune it by restoring the leap day every <strong>400 years</strong> (<code className="text-noir-bone">|| year % 400 == 0</code>)!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {[1974, 1988, 1990, 1900, 2000, 2024, 2026, 2100].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setTestYear(yr)}
                      className={`px-2.5 py-1 border font-bold ${
                        testYear === yr
                          ? "bg-noir-bone text-noir-bg border-noir-bone"
                          : "bg-noir-surface text-noir-bone border-noir-border"
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-[10px] text-noir-dim mb-1">
                    Or type any year:
                  </label>
                  <input
                    type="number"
                    value={testYear}
                    onChange={(e) => setTestYear(Number(e.target.value) || 0)}
                    className="w-full p-2 bg-noir-surface border border-noir-border text-noir-bone font-bold"
                  />
                </div>
              </div>

              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div>
                  1. <code className="text-noir-bone">{testYear} % 4 == 0</code>:{" "}
                  <strong className={div4 ? "text-[#1B6B46]" : "text-[#A82835]"}>
                    {div4 ? "TRUE (Divisible by 4)" : `FALSE (Remainder ${testYear % 4})`}
                  </strong>
                </div>
                <div>
                  2. <code className="text-noir-bone">{testYear} % 100 != 0</code> (Century Brake):{" "}
                  <strong className={notCent ? "text-[#1B6B46]" : "text-[#9A6B10]"}>
                    {notCent ? "TRUE (Not a century year)" : "FALSE (Century brake applied!)"}
                  </strong>
                </div>
                <div>
                  3. <code className="text-noir-bone">{testYear} % 400 == 0</code> (400-Yr Override):{" "}
                  <strong className={div400 ? "text-[#1B6B46]" : "text-noir-dim"}>
                    {div400 ? "TRUE (400-year leap century!)" : "FALSE"}
                  </strong>
                </div>
                <div className="pt-2 border-t border-noir-border text-sm font-bold">
                  Verdict:{" "}
                  <span className={isLeap ? "text-[#1B6B46]" : "text-[#A82835]"}>
                    {testYear} is {isLeap ? "A LEAP YEAR ✅" : "NOT A LEAP YEAR ❌"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 2.2 The Fibonacci Golden Spiral Trace Lab (n=5 vs n=35) */}
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
                UNIT 2.2 // THE FIBONACCI GOLDEN SPIRAL TRACE TABLE (s3 = s1 + s2)
              </span>
              <span className="px-2 py-0.5 bg-[#1B6B46]/15 text-[#1B6B46] text-[10px] font-mono font-bold">
                CLASSROOM n=5 vs STRESS-TEST n=21..35
              </span>
            </div>

            <h3 className="font-display text-base sm:text-xl font-bold text-noir-bone">
              Interactive Dry-Run Table: Watch How <code className="text-noir-ochre">s1, s2, s3</code> Scale Exponentially
            </h3>
            <p className="text-xs text-noir-ash leading-relaxed">
              In each round of <code className="text-noir-bone">for (i = 1; i &lt;= option; i++)</code>, the sequence multiplies by the Golden Ratio (<code className="text-noir-bone">φ ≈ 1.618</code>). Slide between <strong>5 terms</strong> (classroom blackboard view: <code className="text-noir-bone">0, 1, 1, 2, 3</code>) and <strong>21+ terms</strong> (where <code className="text-noir-bone">s1 = 4181</code> and <code className="text-noir-bone">s2 = 6765</code> at step 20!):
            </p>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <button
                type="button"
                onClick={() => setFibTerms(5)}
                className={`px-3 py-1.5 border font-bold ${
                  fibTerms === 5
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-bg text-noir-bone border-noir-border"
                }`}
              >
                Classroom Input (option = 5)
              </button>
              <button
                type="button"
                onClick={() => setFibTerms(10)}
                className={`px-3 py-1.5 border font-bold ${
                  fibTerms === 10
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-bg text-noir-bone border-noir-border"
                }`}
              >
                Up to 35 Ceiling (10 Terms → 34)
              </button>
              <button
                type="button"
                onClick={() => setFibTerms(21)}
                className={`px-3 py-1.5 border font-bold ${
                  fibTerms === 21
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-bg text-noir-bone border-noir-border"
                }`}
              >
                Your 21-Row Notebook Trace (s1=4181, s2=6765)
              </button>
            </div>

            <div className="overflow-x-auto max-h-72 border border-noir-border">
              <table className="w-full text-xs font-mono text-center border-collapse">
                <thead className="sticky top-0 bg-noir-surface border-b border-noir-border">
                  <tr>
                    <th className="p-2 border border-noir-border">Round (i)</th>
                    <th className="p-2 border border-noir-border">Printed s1</th>
                    <th className="p-2 border border-noir-border">Current s2</th>
                    <th className="p-2 border border-noir-border">Next s3 = s1 + s2</th>
                    <th className="p-2 border border-noir-border">Condition (i &lt;= {fibTerms})</th>
                  </tr>
                </thead>
                <tbody>
                  {fibRows.map((r) => (
                    <tr
                      key={r.i}
                      className={
                        r.i === 20 || r.i === 5
                          ? "bg-noir-ochre-muted font-bold"
                          : "border-b border-noir-border bg-noir-bg"
                      }
                    >
                      <td className="p-1.5 border border-noir-border">i = {r.i}</td>
                      <td className="p-1.5 border border-noir-border text-[#1B6B46] font-bold">
                        {r.s1.toLocaleString()}
                      </td>
                      <td className="p-1.5 border border-noir-border text-[#1E5680]">
                        {r.s2.toLocaleString()}
                      </td>
                      <td className="p-1.5 border border-noir-border text-[#9A6B10]">
                        {r.s3.toLocaleString()}
                      </td>
                      <td className="p-1.5 border border-noir-border">
                        {r.i} &lt;= {fibTerms} (TRUE)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 3: FUNCTIONS, RECURSION STACK & 4 STORAGE CLASSES */}
      {activeTab === "unit-3" && (
        <div className="space-y-8">
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 3.1 – 3.4 // PASS-BY-VALUE &amp; RECURSION CALL-STACK ENGINE
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              How Recursive <code className="text-noir-ochre">fact(n)</code> Pushes &amp; Pops Stack Frames in RAM
            </h2>
            <p className="text-xs text-noir-ash leading-relaxed">
              Every time a function calls itself, C allocates a brand-new <strong>Stack Frame</strong> in RAM. It pauses and waits until it hits the <strong>Base Condition</strong> (<code className="text-noir-bone">n == 0 || n == 1</code>), then unwinds backwards!
            </p>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span>Select n for fact(n):</span>
              {[3, 4, 5, 6].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setFactN(val)}
                  className={`px-3 py-1 border font-bold ${
                    factN === val
                      ? "bg-noir-bone text-noir-bg border-noir-bone"
                      : "bg-noir-bg text-noir-bone border-noir-border"
                  }`}
                >
                  n = {val}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 font-mono text-xs">
              {Array.from({ length: factN }, (_, idx) => {
                const cur = factN - idx;
                return (
                  <div
                    key={cur}
                    className="p-3 bg-noir-bg border-2 border-noir-bone space-y-1"
                  >
                    <div className="text-[10px] text-noir-ochre font-bold">
                      STACK FRAME #{idx + 1}
                    </div>
                    <div className="font-bold text-noir-bone">fact({cur})</div>
                    <div className="text-noir-ash">
                      {cur === 1
                        ? "Base Case! Returns 1"
                        : `Returns ${cur} * fact(${cur - 1})`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3.5 The 4 Storage Classes Master Table */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-3">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 3.5 // THE 4 C STORAGE CLASSES (100% EXAM TABLE)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-noir-bg border-b border-noir-border text-left">
                    <th className="p-2 border border-noir-border">Keyword</th>
                    <th className="p-2 border border-noir-border">Storage Location</th>
                    <th className="p-2 border border-noir-border">Default Initial Value</th>
                    <th className="p-2 border border-noir-border">Scope &amp; Lifetime</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold text-[#1E5680]">auto</td>
                    <td className="p-2 border border-noir-border">RAM Stack</td>
                    <td className="p-2 border border-noir-border">Garbage Value</td>
                    <td className="p-2 border border-noir-border">Local to block; dies when block ends</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold text-[#9A6B10]">register</td>
                    <td className="p-2 border border-noir-border">CPU Register</td>
                    <td className="p-2 border border-noir-border">Garbage Value</td>
                    <td className="p-2 border border-noir-border">Fast loop counters; cannot take &amp;address!</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold text-[#1B6B46]">static</td>
                    <td className="p-2 border border-noir-border">Data Segment</td>
                    <td className="p-2 border border-noir-border">Zero (0)</td>
                    <td className="p-2 border border-noir-border">Remembers value across function calls!</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold text-[#A82835]">extern</td>
                    <td className="p-2 border border-noir-border">Data Segment</td>
                    <td className="p-2 border border-noir-border">Zero (0)</td>
                    <td className="p-2 border border-noir-border">Global across multiple .c files</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 4: 1D/2D ARRAYS, CONTIGUOUS RAM, LINEAR SEARCH & BUBBLE SORT */}
      {activeTab === "unit-4" && (
        <div className="space-y-8">
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 4.1 – 4.4 // CONTIGUOUS RAM LAYOUT &amp; ADDRESS FORMULA
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Interactive Array RAM Calculator: <code className="text-noir-ochre">Address(arr[i]) = Base + i × sizeof(int)</code>
            </h2>
            <p className="text-xs text-noir-ash leading-relaxed">
              In C, an array is a <strong>contiguous row of lockers in RAM</strong>. Because each <code className="text-noir-bone">int</code> occupies <strong>4 bytes</strong>, the CPU jumps instantly to any element <code className="text-noir-bone">arr[i]</code> in 1 step! Tap any index below:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
              {[10, 25, 40, 55, 70].map((val, idx) => {
                const addr = 2000 + idx * 4;
                const active = arrIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setArrIdx(idx)}
                    className={`p-3 border-2 text-center transition-colors ${
                      active
                        ? "bg-noir-bone text-noir-bg border-noir-bone font-bold"
                        : "bg-noir-bg text-noir-bone border-noir-border"
                    }`}
                  >
                    <div className="text-[10px] opacity-80">arr[{idx}]</div>
                    <div className="text-base font-bold">{val}</div>
                    <div className="text-[10px] text-noir-ochre mt-1">
                      Addr: {addr}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-3 bg-noir-bg border border-noir-border font-mono text-xs">
              Formula Trace for <code className="font-bold">arr[{arrIdx}]</code>: Base (2000) + {arrIdx} × 4 bytes ={" "}
              <strong className="text-[#1B6B46]">RAM Address {2000 + arrIdx * 4}</strong>
            </div>
          </div>

          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-3">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 4.6 // LINEAR SEARCH vs BUBBLE SORT (EXAM COMPARISON)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#1E5680]">
                  1. LINEAR SEARCH — O(N)
                </div>
                <p className="text-noir-ash leading-relaxed">
                  Scans elements one by one from <code className="text-noir-bone">i = 0</code> to <code className="text-noir-bone">n - 1</code>. Works on both unsorted and sorted arrays. Stops as soon as <code className="text-noir-bone">arr[i] == key</code>.
                </p>
              </div>
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#1B6B46]">
                  2. BUBBLE SORT — O(N²)
                </div>
                <p className="text-noir-ash leading-relaxed">
                  Runs <code className="text-noir-bone">n - 1</code> outer passes. In each pass, compares adjacent neighbours <code className="text-noir-bone">arr[j] &gt; arr[j+1]</code> and swaps them so the largest element &ldquo;bubbles&rdquo; to the right end.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: CA-112-PR VERIFIED LAB PROGRAMS & BOILERPLATE TEMPLATE */}
      {activeTab === "lab-vault" && (
        <div className="space-y-6">
          {/* Master Boilerplate Template */}
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase">
                  FAST START // C MASTER BOILERPLATE TEMPLATE (template.c)
                </div>
                <h2 className="font-display text-base sm:text-xl font-bold text-noir-bone">
                  Copy-Paste Starter Skeleton (Zero Repetitive Typing)
                </h2>
              </div>
              <button
                type="button"
                onClick={copyTemplate}
                className="min-h-[40px] inline-flex items-center space-x-1.5 px-3 py-1.5 bg-noir-bone text-noir-bg font-mono text-xs font-bold hover:bg-noir-ochre transition-colors"
              >
                {copiedBoilerplate ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedBoilerplate ? "COPIED TO CLIPBOARD" : "COPY TEMPLATE.C"}</span>
              </button>
            </div>
            <pre className="p-3 bg-noir-bg border border-noir-border text-xs font-mono text-noir-bone overflow-x-auto">
              {BOILERPLATE_C}
            </pre>
          </div>

          {/* All 11 Verified Practical Programs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {VERIFIED_LAB_PROGRAMS.map((prog) => (
              <div
                key={prog.id}
                className="p-4 bg-noir-surface border border-noir-border space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <div className="text-[10px] font-mono font-bold text-[#1B6B46] uppercase">
                    {prog.badge}
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-noir-bone">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-noir-ash leading-relaxed">
                    <strong>First-Principles Logic:</strong> {prog.logic}
                  </p>
                </div>
                <pre className="p-3 bg-noir-bg border border-noir-border text-[11px] font-mono text-noir-bone overflow-x-auto">
                  {prog.code}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
