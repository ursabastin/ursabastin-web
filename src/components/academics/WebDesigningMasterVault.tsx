"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Copy,
  Check,
} from "lucide-react";
import MobileQrModal from "@/components/academics/MobileQrModal";

type WebTab = "unit-1" | "unit-2" | "unit-3" | "unit-4" | "viva-template";

const BOILERPLATE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>SEC-101 Web Designing Practical</title>
</head>
<body>

    <!-- Main Page Heading -->
    <h2>Practical Assignment</h2>
    <hr>

    <!-- Core Content / Table / Form Here -->

</body>
</html>`;

const ASSIGNMENT_4_SOLUTIONS = [
  {
    id: "a4-seta-q1",
    badge: "ASSIGNMENT 4 • SET A Q1 • NEXT MONDAY LAB TARGET",
    title: "User Personal Information — Create New Account (<fieldset> & <legend>)",
    vivaKey:
      "Ma'am, <fieldset> draws a visual grouping box around related form controls, and <legend> places a caption title right on the top border of that box.",
    code: `<!DOCTYPE html>
<html>
<head>
    <title>Create New Account</title>
</head>
<body>
    <form action="/signup" method="post">
        <fieldset>
            <legend><b>User Personal Information — Create New Account</b></legend>

            <label for="fname">First Name:</label>
            <input type="text" id="fname" name="firstname" placeholder="John" autofocus><br><br>

            <label for="lname">Last Name:</label>
            <input type="text" id="lname" name="lastname" placeholder="Smith"><br><br>

            <label>Gender:</label>
            <input type="radio" name="gender" value="male" checked> Male
            <input type="radio" name="gender" value="female"> Female<br><br>

            <label for="age">Age:</label>
            <input type="number" id="age" name="age" min="1" max="100" value="19"><br><br>

            <label for="bdate">Birthdate:</label>
            <input type="date" id="bdate" name="bdate"><br><br>

            <label for="btime">Preferred Time:</label>
            <input type="time" id="btime" name="btime"><br><br>

            <label for="country">Country:</label>
            <select id="country" name="country">
                <option value="India" selected>India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
            </select><br><br>

            <label>Favourite Games:</label>
            <input type="checkbox" name="game1" value="Chess" checked> Chess
            <input type="checkbox" name="game2" value="Checkers"> Checkers
            <input type="checkbox" name="game3" value="Poker"> Poker<br><br>

            <label for="favcolor">Favourite Color:</label>
            <input type="color" id="favcolor" name="favcolor" value="#1E5680"><br><br>

            <label for="comments">Comments:</label><br>
            <textarea id="comments" name="comments" rows="4" cols="40" placeholder="Enter your comments..."></textarea><br><br>

            <input type="submit" value="Sign Up">
            <input type="reset" value="Reset">
        </fieldset>
    </form>
</body>
</html>`,
  },
  {
    id: "a4-seta-q2",
    badge: "ASSIGNMENT 4 • SET A Q2 • INTERNAL CSS + FORM",
    title: "Operating System Survey Form (Yellow Background & Red Heading)",
    vivaKey:
      "Ma'am, we used an internal <style> block inside <head> to apply background-color: yellow to body and color: red; font-size: 6pt (or 16pt readable) to the heading.",
    code: `<!DOCTYPE html>
<html>
<head>
    <title>Operating System Survey Form</title>
    <style>
        body {
            background-color: yellow;
            font-family: Arial, sans-serif;
        }
        h3 {
            color: red;
            font-size: 16pt; /* Labbook says 6pt; write 6pt or 16pt as instructed */
        }
    </style>
</head>
<body>
    <h3>Operating System Survey Form</h3>
    <form action="#" method="post">
        Enter Your Name:
        <input type="text" name="username"><br><br>

        Enter Your Password:
        <input type="password" name="userpass" autocomplete="off"><br><br>

        Which of the following Operating Systems have you used?<br>
        <input type="checkbox" name="os1" value="LINUX" checked> LINUX
        <input type="checkbox" name="os2" value="Windows XP" checked> Windows XP
        <input type="checkbox" name="os3" value="Macintosh 8.0"> Macintosh 8.0<br><br>

        Which of the Operating System do you like the best?<br>
        <input type="radio" name="best_os" value="LINUX"> LINUX
        <input type="radio" name="best_os" value="Windows XP" checked> Windows XP
        <input type="radio" name="best_os" value="Macintosh 8.0"> Macintosh 8.0<br><br>

        You have Completed the Form.
        <input type="submit" value="Sign Up">
    </form>
</body>
</html>`,
  },
  {
    id: "a4-setb-q1",
    badge: "ASSIGNMENT 4 • SET B Q1 • FEEDBACK FORM",
    title: "Student Feedback Form (Pre-filled Values, Ratings & Send/Clear)",
    vivaKey:
      "Ma'am, type='submit' packages and sends form data to the action URL, whereas type='reset' restores all fields back to their initial default value attribute.",
    code: `<!DOCTYPE html>
<html>
<head>
    <title>Student Feedback Form</title>
</head>
<body>
    <h2>Feedback Form</h2>
    <form action="#" method="post">
        Student Name:
        <input type="text" name="stname" value="S. Nageswara Rao"><br><br>

        Student E-Mail:
        <input type="email" name="stemail" value="sure@yahoo.com"><br><br>

        How do you know this Institute?
        <select name="source">
            <option selected>Through College Management</option>
            <option>Friends / Seniors</option>
            <option>Website / Newspaper</option>
        </select><br><br>

        How do you rate the Faculty?<br>
        <input type="radio" name="rating" value="Poor"> Poor
        <input type="radio" name="rating" value="Good"> Good
        <input type="radio" name="rating" value="Very Good"> Very Good
        <input type="radio" name="rating" value="Excellent" checked> Excellent<br><br>

        Suggestions for the betterment of Faculty and Institute:<br>
        <textarea name="suggestions" rows="4" cols="45">Great lab sessions and practical guidance.</textarea><br><br>

        <input type="submit" value="Send">
        <input type="reset" value="Clear">
    </form>
</body>
</html>`,
  },
];

export default function WebDesigningMasterVault() {
  const [activeTab, setActiveTab] = useState<WebTab>("unit-2");
  const [copiedHtml, setCopiedHtml] = useState(false);

  // Unit 2 Interactive GET vs POST Inspector
  const [httpMethod, setHttpMethod] = useState<"GET" | "POST">("POST");
  const [demoUser, setDemoUser] = useState("Richard");
  const [demoGender, setDemoGender] = useState("Male");

  // Unit 3 Interactive CSS Box Model
  const [boxSizing, setBoxSizing] = useState<"content-box" | "border-box">(
    "content-box"
  );
  const [padVal, setPadVal] = useState<number>(20);
  const [borderVal, setBorderVal] = useState<number>(4);

  const copyHtmlTemplate = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(BOILERPLATE_HTML);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2000);
    }
  };

  const renderedWidth =
    boxSizing === "content-box" ? 200 + padVal * 2 + borderVal * 2 : 200;

  return (
    <div className="space-y-8">
      {/* Top Subject Header */}
      <div className="border-2 border-noir-bone bg-noir-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/academics#sec-101-ca"
            className="min-h-[44px] inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-bold text-noir-ash hover:text-noir-bone transition-colors"
          >
            <ArrowLeft size={12} />
            <span>BACK TO SEM 1 SUBJECT MATRIX</span>
          </Link>
          <MobileQrModal />
        </div>

        <div className="space-y-1">
          <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
            SEC-101-CA • MS. RUTUJA WABLE • ASSIGNMENTS 1–3 SIGNED ✅ • NEXT: ASSIGNMENT 4
          </div>
          <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone">
            Basics of Web Designing — Complete 4-Unit &amp; Viva Anti-Freeze Vault
          </h1>
          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            Built so you never freeze when asked &ldquo;Why did you use this tag?&rdquo; Covers Unit 1 (HTML5, Tables &amp; Frames), Unit 2 (Assignment 4 HTML5 Forms &amp; <code className="text-noir-bone">GET</code> vs <code className="text-noir-bone">POST</code>), Unit 3 (CSS Box Model &amp; Bootstrap 12-Col Grid), Unit 4 (JavaScript DOM &amp; jQuery), and the <strong>3-Sentence Spoken Viva Formula</strong>.
          </p>
        </div>

        {/* 5-Tab Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 pt-1">
          {[
            {
              id: "unit-1" as const,
              code: "UNIT 01 (LAB 1–3)",
              title: "HTML5, Lists, Tables & Frames",
              badge: "SIGNED ✅",
            },
            {
              id: "unit-2" as const,
              code: "UNIT 02 (LAB 4)",
              title: "HTML5 Forms & Assignment 4 Code",
              badge: "NEXT MONDAY",
            },
            {
              id: "unit-3" as const,
              code: "UNIT 03 (LAB 5–6)",
              title: "CSS3 Box Model & Bootstrap Grid",
              badge: "8 LECTURES",
            },
            {
              id: "unit-4" as const,
              code: "UNIT 04 (LAB 7–8)",
              title: "JavaScript, DOM & jQuery",
              badge: "8 LECTURES",
            },
            {
              id: "viva-template" as const,
              code: "VIVA & TEMPLATE",
              title: "3-Sentence Viva Formula & HTML5",
              badge: "ANTI-FREEZE",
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

      {/* TAB 1: UNIT 1 (HTML5 Structure, Lists, Tables colspan/rowspan, Frameset vs Iframe) */}
      {activeTab === "unit-1" && (
        <div className="space-y-8">
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-[#1B6B46] uppercase tracking-widest">
              ASSIGNMENTS 1, 2 &amp; 3 // CHECKED &amp; SIGNED BY MS. RUTUJA WABLE ✅
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Unit 1 Visual Architecture: Tables (<code className="text-noir-ochre">colspan</code> vs <code className="text-noir-ochre">rowspan</code>) &amp; <code className="text-noir-ochre">&lt;frameset&gt;</code>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-2">
                <div className="font-mono font-bold text-[#1E5680] uppercase">
                  1. TABLE MERGING: COLSPAN vs ROWSPAN
                </div>
                <p className="text-noir-ash leading-relaxed">
                  <strong><code className="text-noir-bone">colspan=&quot;2&quot;</code> (Horizontal Merge):</strong> Stretches one cell sideways across 2 columns (like a top banner header).
                </p>
                <p className="text-noir-ash leading-relaxed">
                  <strong><code className="text-noir-bone">rowspan=&quot;2&quot;</code> (Vertical Merge):</strong> Stretches one cell downward across 2 rows.
                </p>
                <div className="p-2 bg-noir-surface border border-noir-border font-mono text-[11px]">
                  Spoken Viva Answer: &ldquo;Ma&apos;am, colspan merges cells horizontally across columns, while rowspan merges cells vertically down rows.&rdquo;
                </div>
              </div>

              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-2">
                <div className="font-mono font-bold text-[#1B6B46] uppercase">
                  2. YOUR WHATSAPP EXAMPLE: &lt;frameset&gt; vs &lt;iframe&gt;
                </div>
                <p className="text-noir-ash leading-relaxed">
                  <strong><code className="text-noir-bone">&lt;frameset cols=&quot;30%,70%&quot;&gt;</code>:</strong> Replaces <code className="text-noir-bone">&lt;body&gt;</code> and splits the whole browser window into grid panes, where each <code className="text-noir-bone">&lt;frame src=&quot;...&quot;&gt;</code> loads a file.
                </p>
                <p className="text-noir-ash leading-relaxed">
                  <strong><code className="text-noir-bone">&lt;iframe src=&quot;...&quot;&gt;</code>:</strong> Embeds a floating mini-window <em>inside</em> a normal <code className="text-noir-bone">&lt;body&gt;</code> page!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: UNIT 2 (HTML5 Forms & Complete Assignment 4 Lab Solutions!) */}
      {activeTab === "unit-2" && (
        <div className="space-y-8">
          {/* The 30-Second Digital Envelope Mental Model & GET vs POST Inspector */}
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 2 // NEXT MONDAY&apos;S PRACTICAL: HTML5 FORMS &amp; HTTP METHODS
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              The &ldquo;Digital Envelope&rdquo; Model &amp; Interactive <code className="text-noir-ochre">GET</code> vs <code className="text-noir-ochre">POST</code> Packet Inspector
            </h2>
            <p className="text-xs text-noir-ash leading-relaxed">
              Think of <code className="text-noir-bone">&lt;form action=&quot;server.php&quot; method=&quot;POST&quot;&gt;</code> as a courier envelope. Every input inside needs a <code className="text-noir-bone">name</code> attribute (the variable label) and a <code className="text-noir-bone">value</code> (what the user typed or picked). Toggle between <strong>GET</strong> and <strong>POST</strong> below to see the #1 Viva question in action:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-3">
                <div className="flex gap-2">
                  {(["GET", "POST"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setHttpMethod(m)}
                      className={`min-h-[40px] px-3 py-1.5 border font-bold ${
                        httpMethod === m
                          ? "bg-noir-bone text-noir-bg border-noir-bone"
                          : "bg-noir-surface text-noir-bone border-noir-border"
                      }`}
                    >
                      method=&quot;{m}&quot;
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <div>
                    <label className="block text-[10px] text-noir-dim">
                      &lt;input type=&quot;text&quot; name=&quot;student&quot;&gt;
                    </label>
                    <input
                      type="text"
                      value={demoUser}
                      onChange={(e) => setDemoUser(e.target.value)}
                      className="w-full p-2 bg-noir-surface border border-noir-border text-noir-bone font-bold"
                    />
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <span className="text-[10px] text-noir-dim">
                      name=&quot;gender&quot;:
                    </span>
                    {["Male", "Female"].map((g) => (
                      <label key={g} className="inline-flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name="demo_gender"
                          checked={demoGender === g}
                          onChange={() => setDemoGender(g)}
                        />
                        <span>{g}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-2">
                <div className="text-[10px] font-bold text-noir-ochre uppercase">
                  HOW THE BROWSER SENDS THIS DATA ({httpMethod}):
                </div>
                {httpMethod === "GET" ? (
                  <div className="space-y-2">
                    <div className="p-2 bg-noir-surface border border-[#A82835] text-[#A82835] font-bold break-all">
                      http://garware.edu/submit?student={encodeURIComponent(demoUser)}&amp;gender={demoGender}
                    </div>
                    <p className="text-noir-ash font-sans">
                      <strong>GET:</strong> Appends data visibly inside the browser URL bar after <code className="text-noir-bone">?</code>. Limited to ~2048 characters. <strong>Never use GET for passwords!</strong>
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="p-2 bg-noir-surface border border-[#1B6B46] text-[#1B6B46] font-bold">
                      URL: http://garware.edu/submit (Clean!)
                      <br />
                      Hidden HTTP Body: student={demoUser}&amp;gender={demoGender}
                    </div>
                    <p className="text-noir-ash font-sans">
                      <strong>POST:</strong> Packs data securely inside the hidden HTTP Request Body. No size limit; mandatory for passwords, file uploads, and database changes!
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* The 5 Form Building Blocks Cheat-Sheet */}
            <div className="overflow-x-auto pt-2">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-noir-bg border-b border-noir-border text-left">
                    <th className="p-2 border border-noir-border">Form Tag / Input</th>
                    <th className="p-2 border border-noir-border">What It Renders</th>
                    <th className="p-2 border border-noir-border">Crucial Rule for Lab &amp; Viva</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold text-[#1E5680]">
                      &lt;input type=&quot;radio&quot; name=&quot;g&quot;&gt;
                    </td>
                    <td className="p-2 border border-noir-border">Round single-choice button</td>
                    <td className="p-2 border border-noir-border font-sans">
                      All options in a group MUST share the <strong>exact same <code className="font-mono">name</code></strong> attribute so clicking one unchecks the others!
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold text-[#1B6B46]">
                      &lt;input type=&quot;checkbox&quot;&gt;
                    </td>
                    <td className="p-2 border border-noir-border">Square multi-choice tick box</td>
                    <td className="p-2 border border-noir-border font-sans">
                      Allows selecting multiple items independently; use <code className="font-mono">checked</code> for default tick.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold text-[#9A6B10]">
                      &lt;select&gt; + &lt;option&gt;
                    </td>
                    <td className="p-2 border border-noir-border">Dropdown menu list</td>
                    <td className="p-2 border border-noir-border font-sans">
                      Put <code className="font-mono">selected</code> on the default <code className="font-mono">&lt;option&gt;</code>; add <code className="font-mono">multiple</code> on <code className="font-mono">&lt;select&gt;</code> for multi-pick.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold text-noir-bone">
                      &lt;textarea rows=&quot;4&quot; cols=&quot;40&quot;&gt;
                    </td>
                    <td className="p-2 border border-noir-border">Multi-line comment box</td>
                    <td className="p-2 border border-noir-border font-sans">
                      Paired tag (<code className="font-mono">&lt;textarea&gt;...&lt;/textarea&gt;</code>)—default text goes between opening and closing tags!
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold text-[#A82835]">
                      HTML5 Input Types
                    </td>
                    <td className="p-2 border border-noir-border">
                      date, time, color, number, range, email, url
                    </td>
                    <td className="p-2 border border-noir-border font-sans">
                      Built-in browser pickers and automatic validation without needing JavaScript!
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Complete Assignment 4 Ready-to-Run Solutions */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-bold text-noir-ochre uppercase">
              ALL 3 OFFICIAL GARWARE LABBOOK ASSIGNMENT 4 SOLUTIONS (SET A Q1, SET A Q2 &amp; SET B)
            </div>
            {ASSIGNMENT_4_SOLUTIONS.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 bg-noir-surface border border-noir-border space-y-3"
              >
                <div className="space-y-1">
                  <div className="text-[10px] font-mono font-bold text-[#1B6B46] uppercase">
                    {item.badge}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
                    {item.title}
                  </h3>
                  <div className="p-2.5 bg-noir-bg border-l-4 border-l-noir-ochre text-xs text-noir-bone">
                    <strong>Spoken Viva Defense:</strong> &ldquo;{item.vivaKey}&rdquo;
                  </div>
                </div>
                <pre className="p-3 bg-noir-bg border border-noir-border text-[11px] font-mono text-noir-bone overflow-x-auto">
                  {item.code}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: UNIT 3 (CSS3 Box Model, Specificity & Bootstrap 12-Col Grid) */}
      {activeTab === "unit-3" && (
        <div className="space-y-8">
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 3.1 &amp; 3.2 // INTERACTIVE CSS BOX MODEL &amp; SPECIFICITY ENGINE
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Interactive CSS Box Geometry (<code className="text-noir-ochre">content-box</code> vs <code className="text-noir-ochre">border-box</code>)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-3">
                <div className="flex gap-2">
                  {(["content-box", "border-box"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setBoxSizing(mode)}
                      className={`px-3 py-1.5 border font-bold ${
                        boxSizing === mode
                          ? "bg-noir-bone text-noir-bg border-noir-bone"
                          : "bg-noir-surface text-noir-bone border-noir-border"
                      }`}
                    >
                      box-sizing: {mode}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-[10px] text-noir-dim">
                    Padding (each side): {padVal}px
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={padVal}
                    onChange={(e) => setPadVal(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-noir-dim">
                    Border (each side): {borderVal}px
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={16}
                    value={borderVal}
                    onChange={(e) => setBorderVal(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="p-4 bg-noir-bg border border-noir-border space-y-2 flex flex-col justify-center">
                <div className="text-xs text-noir-dim">
                  CSS Rule: <code className="text-noir-bone">width: 200px; padding: {padVal}px; border: {borderVal}px solid;</code>
                </div>
                <div className="text-base font-bold text-[#1B6B46]">
                  Actual Rendered Outer Width = {renderedWidth}px
                </div>
                <p className="text-xs text-noir-ash font-sans leading-relaxed">
                  {boxSizing === "content-box"
                    ? `In default content-box, padding (${padVal * 2}px) and border (${borderVal * 2}px) are ADDED outside the 200px content!`
                    : "In border-box, padding and border are absorbed INSIDE the 200px width so your layout never breaks!"}
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-noir-bg border border-noir-border text-xs font-mono">
              <strong>CSS Specificity Hierarchy (Highest to Lowest):</strong>{" "}
              <span className="text-[#A82835]">Inline style=&quot;...&quot; (1000)</span> &gt;{" "}
              <span className="text-[#1E5680]">#id selector (100)</span> &gt;{" "}
              <span className="text-[#1B6B46]">.class / :hover (10)</span> &gt;{" "}
              <span className="text-noir-bone">element tag p/div (1)</span>
            </div>
          </div>

          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-3">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 3.4 // BOOTSTRAP 12-COLUMN GRID &amp; COMPONENT CLASSES (ASSIGNMENT 6)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
                <div className="font-bold text-[#1E5680]">12-Column Responsive Row</div>
                <p className="font-sans text-noir-ash">
                  Every <code className="font-mono text-noir-bone">.row</code> holds 12 virtual columns. Three equal cards use <code className="font-mono text-noir-bone">.col-md-4</code> (4+4+4=12).
                </p>
              </div>
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
                <div className="font-bold text-[#1B6B46]">7 Button Classes (Lab 6 Set A)</div>
                <p className="font-sans text-noir-ash">
                  <code className="font-mono text-noir-bone">btn-default, btn-primary, btn-success, btn-info, btn-warning, btn-danger, btn-link</code>
                </p>
              </div>
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
                <div className="font-bold text-[#9A6B10]">3 Image Shapes (Lab 6 Set B)</div>
                <p className="font-sans text-noir-ash">
                  <code className="font-mono text-noir-bone">.img-rounded</code>, <code className="font-mono text-noir-bone">.img-circle</code>, and <code className="font-mono text-noir-bone">.img-thumbnail</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: UNIT 4 (JavaScript, DOM Manipulation & jQuery) */}
      {activeTab === "unit-4" && (
        <div className="space-y-8">
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 4 // JAVASCRIPT, DOM TREE &amp; JQUERY (ASSIGNMENTS 7 &amp; 8)
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              JavaScript Validation &amp; jQuery <code className="text-noir-ochre">$(selector).action()</code> Essentials
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#1E5680]">
                  1. LOOSE (==) vs STRICT (===) EQUALITY
                </div>
                <p className="text-noir-ash leading-relaxed">
                  <code className="text-noir-bone">5 == &quot;5&quot;</code> is <strong>true</strong> (converts string to number).{" "}
                  <code className="text-noir-bone">5 === &quot;5&quot;</code> is <strong>false</strong> because it checks BOTH value and data type!
                </p>
              </div>

              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#1B6B46]">
                  2. JQUERY CHEAT-SHEET (ASSIGNMENT 8)
                </div>
                <ul className="font-mono text-[11px] text-noir-bone space-y-1">
                  <li>• Scroll Top: <code>$(&quot;html, body&quot;).animate(&#123;scrollTop: 0&#125;, &quot;slow&quot;);</code></li>
                  <li>• Disable Button: <code>$(&quot;#btn&quot;).prop(&quot;disabled&quot;, true);</code></li>
                  <li>• Add Blue Class: <code>$(&quot;.blueText&quot;).css(&quot;color&quot;, &quot;blue&quot;);</code></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: 3-SENTENCE VIVA FORMULA & HTML5 MASTER TEMPLATE */}
      {activeTab === "viva-template" && (
        <div className="space-y-6">
          {/* The 3-Sentence Brain-to-Mouth Anti-Freeze Viva Protocol */}
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              ANTI-FREEZE PROTOCOL // FOR MS. RUTUJA WABLE&apos;S LAB VIVA
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              The 3-Sentence Spoken Viva Formula (Never Freeze Again)
            </h2>
            <p className="text-xs text-noir-ash leading-relaxed">
              When Ma&apos;am points at your screen and asks <em>&ldquo;Why did you use this tag?&rdquo;</em>, your visual brain sees the whole picture at once and jams. Unjam it instantly by speaking in these 3 short steps:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-noir-bg border-2 border-[#1E5680] space-y-1">
                <div className="font-mono font-bold text-[#1E5680]">
                  SENTENCE 1: WHAT IS IT?
                </div>
                <p className="text-noir-bone">
                  &ldquo;Ma&apos;am, this tag is a [container / input / layout] element used to...&rdquo;
                </p>
              </div>
              <div className="p-3.5 bg-noir-bg border-2 border-[#1B6B46] space-y-1">
                <div className="font-mono font-bold text-[#1B6B46]">
                  SENTENCE 2: WHAT DOES IT DO VISUALLY?
                </div>
                <p className="text-noir-bone">
                  &ldquo;On the browser screen, it divides / groups / validates...&rdquo;
                </p>
              </div>
              <div className="p-3.5 bg-noir-bg border-2 border-[#9A6B10] space-y-1">
                <div className="font-mono font-bold text-[#9A6B10]">
                  SENTENCE 3: NAME 1 ATTRIBUTE
                </div>
                <p className="text-noir-bone">
                  &ldquo;Its main attribute here is [src / method / colspan / name], which controls...&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* HTML5 Boilerplate Starter Template */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase">
                  FAST START // HTML5 MASTER BOILERPLATE (template.html)
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
                  One-Click Starter Template (Or Type <code className="text-noir-ochre">! + Tab</code> in VS Code)
                </h3>
              </div>
              <button
                type="button"
                onClick={copyHtmlTemplate}
                className="min-h-[40px] inline-flex items-center space-x-1.5 px-3 py-1.5 bg-noir-bone text-noir-bg font-mono text-xs font-bold hover:bg-noir-ochre transition-colors"
              >
                {copiedHtml ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedHtml ? "COPIED TEMPLATE.HTML" : "COPY TEMPLATE.HTML"}</span>
              </button>
            </div>
            <pre className="p-3 bg-noir-bg border border-noir-border text-xs font-mono text-noir-bone overflow-x-auto">
              {BOILERPLATE_HTML}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
