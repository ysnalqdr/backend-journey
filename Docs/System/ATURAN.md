# Mulai dari sini

Berkas ini **dulu bernama README.md**. Sejak 2026-12-07 aturan pindah ke sini,
dan README.md di akar jadi halaman depan untuk manusia.

## Empat langkah membuka sesi baru

- Baca `PROGRESS.md` — posisi sekarang, batas waktu, ukuran kemajuan.
- Baca `PLAN.md` bagian 1 — keputusan yang sudah dikunci.
- Jalankan `node working_skills.js` (aturan #35).
- Jalankan `node check_system.js` di awal minggu (aturan #37).

## Batas yang berlaku sejak 2026-12-07

| # | Batas                                     | Alasan                                  |
|---|-------------------------------------------|-----------------------------------------|
| 1 | Maksimal 1 commit per sesi                | 16 commit dalam satu malam untuk 1 topik |
| 2 | Nol file `.md` baru                       | 143 file dokumen, 350 KB                |
| 3 | Nol pemeriksaan baru di `check_system.js` | 1.912 baris pengawas, 798 baris kode    |
| 4 | 6 hari per topik, lalu parkir (#17b)      | Phase 1 harus selesai 31 Jan 2027       |
| 5 | Karya portofolio = API, bukan CLI         | Syarat backend: HTTP, SQL, deploy       |
| 6 | Jangan push                               | Learner push sendiri                    |

Kalau salah satu batas ini dilanggar, catat di `KESALAHAN_ASSISTANT.md`.
Batas yang tidak ditegakkan sama saja dengan tulisan.

---

# Aturan lengkap

**Started:** 9 November 2026 (prep mulai 1 November 2026)
**Target:** Backend internship, semester 7 (October 2027)
**Focus:** Java + Spring Boot + PostgreSQL (primary), Node.js (secondary)

---

## Rules

1. No week without a commit.
2. 20% reading, 80% typing. Never copy-paste.
3. Every folder has a `Catatan.md` — what I learned and what confused me.
4. Catatan belajar ditulis Bahasa Indonesia. Commit message tetap Bahasa Inggris
   (conventional commits: feat, fix, docs, chore). Nama variabel dan komentar kode
   juga Bahasa Indonesia, kecuali istilah teknis yang memang tidak punya padanan.
5. Keyword **"keeping"** = ask for a recall session on material already studied. When I say it, review by questioning me on key concepts, correct what is wrong, and do not restart from zero.
6. Every day ends with the gate: explain back (5 lines, no notes), predict 3 outputs, write 1 exercise from zero. Pass 2 of 3, or repeat the same day tomorrow. Do not advance on a failed gate.
7. Every week needs 1 trace, 1 bug log entry, and 1 commit. Missing any of them means the week is not finished.
8. Reading-code track: 1 file per week at the current level. Levels 1-5 are defined in PLAN.md.
9. PLAN.md holds the phases, gates, and schedule. If it conflicts with this README, PLAN.md wins.
10. Never delete wrong code. Comment it out and add one line saying why it was wrong:
    `// WRONG - why: "90" is a string, so "90" < "100" is false`. Deleted code is lost evidence.
11. End every session mid-problem, not at a clean stopping point. Stop while the next
    step is written down and unfinished, so tomorrow starts with a task instead of a decision.
12. Two tracking files live at the repo root. `Docs/Learner/KESALAHAN.md` = thinking mistakes, filled
    immediately and reviewed monthly (anything appearing 3 times needs a different approach).
    `SKILLS.md` = concept status 0-4, updated every week. No core concept below 3 before applying.
13. `Docs/Reference/SYMBOLS.md` at the repo root = how to read every JS symbol out loud, in English and
    Indonesian. Open it whenever a symbol is unfamiliar. Do not guess.
14. Every session declares a mode. `Normal` = full material. `Recovery` = minimum 15 minutes,
    one small exercise, still commit. Maximum 2 consecutive Recovery days; the third must be
    Normal or it is logged in `Docs/Learner/KESALAHAN.md` as avoidance.
15. `SKILLS.md` status 3+ requires evidence in the Evidence column. No evidence means the
    status stays at 2.

---

## Mastery Gate — no advancing without mastery

16. **Two consecutive correct answers, unaided, on DIFFERENT questions.** That is the only
    condition for moving to the next concept. Repeating the same question proves recall,
    not understanding.
17. When an answer is wrong, run the full remediation loop. No skipping steps:
    a. **STOP.** Do not advance, do not say "we will come back to it later".
    b. **DIAGNOSE.** Name the exact misconception, not just "wrong".
    c. **RE-TEACH with a DIFFERENT explanation.** Never repeat the same words or analogy.
       If explanation 1 failed, use analogy 2, then analogy 3.
    d. **MICRO-CHECK.** One tiny question to confirm the new explanation landed.
    e. **NEW QUESTION.** Same concept, different form. Never the same question.
    f. **REPEAT** until 2 consecutive correct on different questions.
17b. **Failure ladder.** Track attempts per concept within a session.
    - Attempt 1-2 fail → continue remediation, new analogy each time.
    - Attempt 3 fail → STOP the concept. Write it in `Catatan.md` under `## Deferred`,
      with the exact question that broke it. Move to another concept or end the session.
    - Never attempt the same concept more than 3 times in one day. A fourth attempt
      today trains frustration, not understanding.
17c. **"Different question" means a different SURFACE FORM, not different numbers.**
    Acceptable variation: same concept inside `console.log` vs inside a variable
    assignment; an invalid-code variant where the learner must find the bug; the same
    concept rewritten from if/else. Not acceptable: changing 85 to 95 in an otherwise
    identical question.
17d. **Difficulty ladder.** Each concept needs at least one MEDIUM question passed.
    - EASY: direct output prediction.
    - MEDIUM: find the bug, or rewrite from another form.
    - HARD: combine with a previously learned concept.
    Two EASY passes alone do not clear a concept.
17e. **Write-from-memory test.** Each concept needs one question where the learner writes
    the syntax from scratch with no example visible. Reading code is not the same as
    producing it. This is the only test that catches typing-level gaps such as `>+`
    instead of `>=`.
17f. **Cross-concept HARD.** Every third HARD question must combine the current concept with
    one from a previous day. Concepts decay; testing only today's topic hides the decay.
17g. **Time targets.** EASY 30 seconds, MEDIUM 2 minutes, HARD 5 minutes. Exceeding the
    target is not a FAIL, but it is recorded in the Gate Log. Two overruns on the same
    concept means it needs another pass — slow recall is not mastery.
18. **Correct answer with wrong reasoning = FAIL.** Always ask "why?" after a correct answer.
    A lucky guess is not mastery.
18b. **Reasoning rubric.** A "why" answer passes only if it names the MECHANISM.
    - PASS: "because 0 > 0 is false, so it takes the part after the colon"
    - PASS: "because ?? only replaces null and undefined, and 0 is neither"
    - FAIL: "because it is the newer operator"
    - FAIL: "because that is how it works"
    Rule of thumb: if the answer would still be true for a different input, it is not
    an explanation.
19. **Error taxonomy.** Classify every mistake before fixing it:

    | Type    | Symptom                      | Treatment                        |
    |---------|------------------------------|----------------------------------|
    | CONCEPT | Does not understand the idea | Re-teach with a new analogy      |
    | READING | Misread the instruction      | Read to the end before answering |
    | SYNTAX  | Typo, wrong symbol           | Drill that symbol 5 times        |
    | LOGIC   | Right idea, wrong order      | Trace it step by step            |

    Different errors need different fixes. Do not treat a reading error as a concept error.
20. **Spaced re-check.** Every concept at status 3 is re-tested 2 days later. If it fails,
    the status drops to 2 and the remediation loop applies again. The schedule lives in
    `REVIEW_QUEUE.md` — a concept with no due date will never be re-checked.
21. **AI never fixes the learner's code.** The learner fixes it. AI may point at the line and
    ask a question, never edit the file on the learner's behalf.
22. **Gate log is mandatory.** Every question asked, every answer given, and every verdict is
    written into `Catatan.md` under `## Gate Log`. A gate that exists only in conversation
    leaves no evidence and cannot be reviewed.

    **Spaced re-checks are logged the same way**, in `Recheck/YYYY-MM-DD.md` plus
    `Recheck/YYYY-MM-DD_recheck.js`. A re-check that lives only in chat did not happen.
22b. **Gate log economy.** Log every FAIL. Log a PASS only if it is MEDIUM or HARD — an EASY
    pass carries no information. More than 20 questions in one day means the session is too
    broad: cut scope, do not cut logging.
23. **System budget.** Maintaining the system — editing README, PLAN, SKILLS, KESALAHAN,
    templates — is capped at 20 minutes per day. It may not replace a learning block: the
    day's material comes first, the system edit comes after. A system that grows faster than
    the skill it tracks has become the work.
23b. **Improvement triage.** Every item in `Docs/System/IMPROVEMENTS.md` gets one of three verdicts at the
    weekly review: ADOPT (real failure observed), DEFER (plausible, no evidence yet),
    REJECT (solves a problem that does not exist). No item may stay undecided for more than
    two weeks — undecided items become permanent clutter.
23c. **One change at a time.** Only one rule may be added per day. If two changes are
    proposed, pick the one with observed evidence. Multiple simultaneous rule changes make
    it impossible to tell which one helped.
24. **Question quality standard.** Every gate question must satisfy all five. A question that
    fails any of these is rewritten before it is asked, not after.
    a. **ONE concept** — no mixing three things at once.
    b. **STATED intent** — the learner knows what is being tested.
    c. **NO trick** — it tests understanding, not reading sharpness.
    d. **REAL context** — an application situation, not abstract code.
    e. **EXPLAINABLE** — the answer has a reason, not a guess.
24b. **No zero-output trick questions.** Never ask "how many lines are printed" when the
     answer is zero. That tests attention, not understanding. If output is zero, ask why
     there is no output and what would need to change to produce one.
24c. **State what is already known.** If the code prints exactly one line, say so in the
     question. Then ask what that line contains and why. Removing the trivial part frees
     the learner to think about the mechanism.
25. **One concept in flight.** Do not open a new concept while any concept sits in
    `## Deferred`. If the session ends, the next session starts with the Deferred concept,
    not with new material. A half-finished topic is a debt that compounds.
25b. **Full completion per concept.** A concept is complete only after all four levels pass:
    EASY (predict), MEDIUM (find the bug), HARD (combine with an earlier concept), and
    WRITE (produce from memory). Two of four is not completion. There is no attempt limit
    while a concept is the active one — if it takes twenty questions, it takes twenty.
26. **File format standard — locked.** Do not change this again. Every exercise file follows it.

    `NN_Topic.js` (material practice):
    - topic label as a plain one-line comment: `// if / else`, `// ternary`, `// switch`
    - variation label: `// variasi <what is being tested>`
    - no long explanations, no separate notes block
    - 4-space indent
    - unfinished topics marked at the bottom with `//operator ...`

    `NN_Challenge.js` (questions and answers):
    - `// Soal N. <question>` then `// Jawab: <answer> karena <reason>`
    - code follows the question and answer
    - alternative version labelled `// versi yang sudah diperbaiki`
    - 2-space indent

    Forbidden in both: `====` separators or any divider lines, a notes block separated from
    its question, and notes outnumbering the questions. Also forbidden: uppercase shouting
    for emphasis and decorative symbols. Write like a person taking notes, short sentences,
    natural punctuation. `check_system.js` enforces this on every `.js` file.
27. **Question presentation format — locked.** Every question asked in chat uses these four
    sections, in this order, with nothing added or removed:

    ```
    ## Konteks      - the real situation, one or two sentences
    ## Kode         - the code, complete, no elision
    ## Yang sudah diketahui  - facts the learner already has (values, types, rules)
    ## Yang ditanyakan       - the numbered questions
    ```

    Why: `Konteks` gives the learner a reason to care, `Yang sudah diketahui` removes
    arithmetic distractions so the answer tests the concept, `Yang ditanyakan` keeps the
    question countable. Without the third section the learner spends attention on what
    the code contains instead of how it behaves.

27b. **A question never contains its answer.** Three leaks are forbidden, all of them:
     (a) naming a wrong value, "why not 100"; (b) saying two things differ, "why is it
     different from `a`"; (c) yes/no on the point being tested, "is there an error".
     All three remove the retrieval the question exists to measure. Input values may be
     stated, the result may not. A question sent in a leaking state is withdrawn and
     marked VOID in the Gate Log.

     Full standard, the five-rung ladder, and the research behind it:
     `Docs/System/QUESTION_STANDARD.md`. Applies to chat questions and to `Working Skills/`.
28. **Never use a symbol without naming it first.** When introducing or using any operator or
    punctuation the learner has not been taught, write its full name in the same message:
    `?? (nullish coalescing operator)`, `&& (logical AND)`, `! (logical NOT)`, `\|\| (logical OR)`.

    Why: a symbol the learner cannot name is a symbol the learner cannot search, ask about, or
    remember. "Pakai `??`" teaches nothing; "pakai `??`, namanya nullish coalescing operator,
    dibaca 'cadangan kalau null'" teaches three things at once.

    If the symbol is unfamiliar, open `Docs/Reference/SYMBOLS.md` and quote the row before using it.

---

## Working Skills — what the job actually asks for

The gate in the section above trains production: write it from memory. Work asks for
something else: understand and change code that already exists. Google's review guide puts
Design first and Style last. LaToza's study found 49% of developer time goes to bugs. The
reading-to-writing ratio is above 10:1. These six rules train that side.

29. **Code reading — one file per week, no running.** A file of 20–30 lines the learner has
    never seen. The learner answers from reading alone, then runs it to check. Question set is
    fixed: (a) what does it take in, (b) what does it produce, (c) what happens with bad input,
    (d) which line is most fragile, (e) what would you rename and why. Running before reading
    is forbidden — the whole point is to predict. Written up in `Trace.md`.

30. **Code review — two directions, weekly.** The reviewer order is Google's: design, then
    functionality, then complexity, then tests, then naming. Style comes last and is a nit.
    - **Reviewing:** the learner receives code with defects and writes comments labelled
      `[blocking]` (must fix) or `[nit]` (optional). Every blocking comment needs a reason,
      not just "this is wrong".
    - **Being reviewed:** the learner's own code gets reviewed the same way. The reviewer
      points and asks; the reviewer never edits. Rule 21 still holds.

31. **Documentation first, AI second.** When a task needs an API the learner does not know, the
    first stop is MDN or the official docs, not the tutor. The learner quotes the relevant
    line, then asks. Reporting "I could not find it" is a valid answer and gets logged — it
    means the docs were unclear, which is real information.

32. **Bug report before bug fix.** Every bug gets written in this shape before any code changes:

    ```
    Judul             : one specific sentence
    Langkah reproduksi: 1. ... 2. ... 3. ...
    Harapan           : what should happen
    Kenyataan         : what actually happens
    Dugaan penyebab   : hypothesis, explicitly marked as a guess
    ```

    The skill is separating observation from explanation. A report that mixes them cannot be
    acted on by anyone else. Lives in `Catatan.md` under `## Bug log`.

33. **Reading an unfamiliar codebase — one question, not full understanding.** Never read a
    codebase to "understand it". Pick one question ("where does a ticket get its price?") and
    follow the thread. Understanding accumulates as a side effect. This replaces the earlier
    plan of reading a whole file top to bottom.

34. **Debugging — evidence over intuition.** Four steps, in order: reproduce, locate, find root
    cause, verify the fix. When stuck after 20 minutes on the same code, the cause is usually
    the curse of knowledge — reading what was intended instead of what is written. The remedy
    is to switch tactics, not to read again: explain the code line by line out loud, or print
    the actual values.

---

## Session Protocol

35. **Every session opens with the same four checks, in this order.** No material starts until
    all four are done. Two minutes total.

    **The assistant runs step 1, not the learner.** Before answering anything else, the first
    action of every session is `node working_skills.js`. Report which block is charged, then
    continue with whatever was asked.

    1. **`node working_skills.js`** — which Working Skills block is being charged this session?
       That block runs before the daily gate (rule 41).
    2. **`## Deferred`** in the week's `Catatan.md` — is anything waiting? If yes, that concept
       comes first, not new material (rule 25).
    3. **`REVIEW_QUEUE.md`** — anything due today? Re-check it before new material (rule 20).
    4. **`## Explain back`** — is yesterday's entry still empty? If yes, that is the first task,
       not the last.

    Why: without this, a due re-check silently expires, a Deferred concept is forgotten, and the
    working-skills block never happens. All three failures were observed: the re-check went two
    days late, and eight Working Skills stayed at status 0 for two weeks.

    Why the assistant runs it: a rule that depends on the learner remembering fails exactly when
    remembering is the problem. Two weeks and 78 gate entries passed with every Working Skill at
    zero, under four separate safeguards that all relied on the same memory. The trigger has to
    sit with whoever does not forget.

36. **Every session closes with three writes.** Not optional, not "later".

    1. **Gate Log** — every FAIL, and every MEDIUM/HARD pass (rule 22b).
    2. **`## What I learned`** — one line, in own words.
    3. **`## Explain back`** — five lines, no notes. If it cannot be written, the day is not
       finished (rule 6).

    A session that ends without these three has no evidence, and evidence is the only thing
    that survives a month.

37. **Health check before starting.** Run `node check_system.js` at the start of each week.
    It verifies syntax, guards, keys, template locations, evidence files, and overdue re-checks.
    Exit code 1 means something critical is broken — fix it before studying. A warning is not a
    failure but must be read.

    Why: the system audit on 2026-11-08 found two exercises that leaked their own answers and
    one file referencing a template that no longer existed. None of it was visible from reading
    the files; all of it was visible to a script. The script is written in Node, not Python,
    because this is a JavaScript repository and Node is already installed.

38. **Re-check intervals expand, they do not stay fixed.** A concept that passes cleanly waits
    longer before the next check than one that needed several attempts.

    | Result                   | Next interval |
    |--------------------------|---------------|
    | passed first try         | 4 days        |
    | passed after corrections | 2 days        |
    | failed                   | 1 day         |

    Why: the SM-2 scheduler used by Anki expands the interval after each success and resets it
    after a failure. A fixed 2-day interval re-tests strong concepts too often and weak ones too
    slowly. Both cost the same minutes; only one of them teaches.

39. **Re-checks must interleave, not repeat one concept.** A re-check session mixes the due
    concept with at least one concept that is not due.

    Why: blocked practice — one topic until it is finished — produces better results on an
    immediate test and worse retention weeks later. Interleaved practice reverses that. The
    blocked form is right for first acquisition; the interleaved form is right for review.

40. **Every answer records confidence before the answer.** Say "sure" or "unsure" before
    answering, and log it next to the verdict.

    Why: retrieval practice improves metacognition — the accuracy of judging what you actually
    know. Without a confidence record, a wrong answer and a wrong-but-confident answer look
    identical in the log, and they need different treatment. A confident error is corrected
    strongly by immediate feedback; an unsure error needs the material again.

41. **Every session includes one Working Skills block.** Not weekly, not "when there is time".
    One block per session, chosen by `node working_skills.js` from `Working Skills/status.json`.
    It runs before the daily gate, as part of rule 35 step 3.

    The block is chosen by the script, not by the day of the week. A day-based rotation loses a
    block whenever that day is missed, and study sessions do not always land on the same weekday.
    The script picks whichever block has gone longest untouched and warns about anything pending
    more than seven days. `check_system.js` checks the same file, so a block cannot be quietly
    skipped.

    Why: eight Working Skills sat at status 0 across two weeks while 78 gate entries
    accumulated. The gate trains recall of a concept. It does not train reading unfamiliar
    code, writing a review comment, or finding a bug in someone else's file — and those are
    what the job asks for. A skill only moves when it is scheduled, and only stays scheduled
    when something asks for it every session.


42. **A question may only use material already taught.** No forward references, not even as a
    "small" example. If the answer needs a concept from a later week, the question is wrong,
    not the answer.

    Questions about bug types 1, 3, and 6 must state the code's intent. All three are graded by
    comparing the result against what the code was supposed to do, so without a stated intent
    the question has two valid answers.

    Why: this happened four times. Drill 01 item 9 had no type at all. Drill 02 items 13 and 15
    and drill 03 items 13 and 15 each had two defensible answers, and the learner was graded
    wrong on the one the author privately meant. An ambiguous question teaches the learner that
    the system is arbitrary.

    Why: on 2026-11-15 a re-check asked about `penjualan[i]`, which is week 3 array indexing,
    while the learner was in week 1. The answer was graded as a failure before the learner
    could possibly have known it. A question that cannot be answered teaches nothing except
    that the system is unfair, and an unfair system gets abandoned.

43. **Ask for a value, not a type, and show the format first.** When a question asks "what is
    `jumlah`", state whether the answer is a value, a type, or an expression, and give one
    filled example row before asking.

    Why: one question was answered three different wrong ways in a row — first with an
    expression, then with a type, then with a guess. The concept was not the problem; the
    question was ambiguous. Three failed attempts is the signal to change the question format,
    not to repeat it louder.

44. **A computed value that nobody reads is a bug.** Every new variable must be read somewhere
    after it is created. If its name appears only on the line that creates it, either the
    check is missing or the line is dead.

    Why: Reading 01 computes `valid`, gets `false` for a zero quantity, and then ignores it.
    The program prints `total: 0` and gives no warning. It is bug type 7 in `Docs/Reference/BUG_TAXONOMY.md`,
    and it is invisible to anyone who only runs the code.


45. **Every concept has six levels, not four.** EASY, MEDIUM, HARD, WRITE, VERIFY, EXPLAIN.
    The order matters: you cannot verify what you cannot write.

    Why: a randomized trial on skill formation (2026) found AI use reduced conceptual
    understanding, code reading, and debugging by 17% of evaluation score (d = 0.738,
    p = 0.010). But three of six usage patterns preserved learning — all three involved
    staying cognitively engaged. VERIFY trains exactly that pattern: the AI writes, you audit.

46. **VERIFY: the AI writes, the learner finds the bug.** The code is given, working, and
    wrong. No fixing until the bug is found and named. A bug that cannot be named cannot be
    reported, and a bug that cannot be reported cannot be fixed by anyone else.

    Why: 66% of 49,000 developers named "AI solutions that are almost right, but not quite"
    as their biggest frustration, and 45% said debugging AI-generated code takes more time.
    "Almost right" is the failure mode of this decade, and it is invisible to anyone who
    only runs the code.

47. **EXPLAIN: a review comment must name what breaks, when, and how to fix it.** Maximum
    three sentences. Scored by one test: can someone else fix the code using only your
    comment, without asking you anything?

    Why: a survey of 105 reviewers across 27 competencies found reviewers feel *less*
    confident about communicating clearly and giving constructive feedback than about the
    technical work, while rating both equally essential. The bottleneck is transmission,
    not detection.

48. **A wrong answer must name its bug type.** Every miss is filed against one of the seven
    types in `Docs/Reference/BUG_TAXONOMY.md`. "I was careless" is not a type. "Off-by-one" is.

    Why: people cannot find a category of bug they have no name for. Naming turns a vague
    feeling of wrongness into a checklist item that can be run deliberately next time.

49. **Pattern drill: five minutes, twenty snippets, classification only.** No computing, no
    running, no fixing. Name the bug type. This is separate from the daily gate and is not
    a replacement for it.

    Why: expertise research finds experts spot typical errors "incredibly fast" because they
    have abstracted the comprehension process — they recognise shapes, not recompute them.
    Recognition is built by seeing many examples, which the gate cannot do at 3-6 questions
    per session. The drill gets 20 examples into 5 minutes.

50. **Do not increase question count to increase skill.** Add levels and variety instead.

    Why: overlearning research shows diminishing returns past the point of correct
    performance, while deliberate-practice research shows gains come from feedback quality,
    a specific goal, and focus on weakness — none of which more repetitions supply. A day of
    39 questions already produced worse quality than a day of 10.

---

51. **One commit = one artifact.** An artifact is something that can be reverted on its own
    without leaving a file half-finished. "Record while easy gate answers" is not an
    artifact, because reverting it leaves `13_While.js` half-answered. "Complete while all
    six levels" is an artifact.

    Why: commit history is an audit trail for understanding *how and why* code changed
    (ICSE 2022, ~44% of commit messages in active OSS projects could be improved). Four
    commits for one gate answer "what", never "why", and make the history unreadable.

52. **One artifact, one commit. Five artifacts a day is the standard.** The count is a
    *result*, never a target. A day that produces five real artifacts produces five
    commits; a day with two artifacts produces two, and that is not a failure.

    Why the change: the old cap of two per session produced two opposite failures in three
    days. On 23 Nov there were ten commits for two artifacts; on 24 and 25 Nov there was
    one commit for eight artifacts. Both are wrong. The unit is the artifact, not the
    sitting and not the day.

    What counts as one artifact: one file, or one coherent change to one file. A gate file,
    a Working Skills block, a re-check result, a plan document, and a log entry are five
    separate artifacts. Splitting one artifact into five commits to reach five is forbidden.

53. **A day with fewer than three artifacts is a signal, not a sin.** Write down why in
    `TRAIN_LOG.md`: too little time, one hard block, or a day that was mostly reading.

54. **Unfinished work may still be committed.** Use `wip:` when no artifact is complete.
    A commit is a checkpoint, not a declaration that the work is done.

    Why: conflating commit with "finished" is why Day 4 stretched over three days with
    nothing committed. Git was built for work in progress.

55. **Work directly on `main`.** Do not use a work branch for daily study.

    Why: GitHub only counts commits on the default branch or `gh-pages`. Commits on a side
    branch do not appear on the contribution graph until merged, so a week of work on a
    branch produces a week of grey squares.

56. **Pull requests only for system changes.** Rules, scripts, hooks, and data structure.
    Not study content, not answers, not materials.

    Why: a system change alters how every later session runs, so it deserves a review
    checkpoint. A material file affects one file. Opening a PR every day would also mean
    changing the system every day, which is the "building machines instead of lifting
    weights" pattern this repo has already fallen into twice.

57. **Issues for code or system defects. Not for understanding defects.** A wrong answer
    belongs in `Docs/Learner/KESALAHAN.md`; a broken hook belongs in an issue.

    Why: the two are handled differently. A defect is fixed and closed. A misunderstanding
    needs re-teaching and repeated testing.

58. **Every day has a floor, and the floor counts as passing.** The floor is one block plus
    one commit, twenty minutes. On a day that cannot even manage that, one documentation
    commit in five minutes.

    Why: a system that only works on your best day fails in month three, when novelty is
    gone and nobody is watching. Three previous attempts at this repo stopped for exactly
    that reason: the entry cost was set for a good day and the bad days broke the chain.

------

59. **No question may use an array until arrays are taught.** Checked automatically by
    `check_system.js` #31. A file may opt out only with a `BAHAN-DILUAR-JADWAL` header
    recording the learner's explicit decision.

    Why: this happened five times — W1 exercises asking for functions, a re-check using
    `penjualan[i]`, and four pattern drill series built on arrays. Each time the learner
    could still answer, so nothing broke loudly. That is exactly what makes it dangerous:
    a question built on untaught material is graded as a failure of understanding when it
    is a failure of the question.

## Structure

```
Phase 1 Foundation/
  1 Week/
    01_Js Basic/
      Exercises/
        12_For.js
        13_While.js
        14_DoWhile.js
        15_Nested.js
      Catatan.md
    Trace.md
Working Skills/
  Templates/
  Kunci/
  Reading/
  Review/
  Docs/
  Debug/
  Pattern Drill/
  Cara Membaca Kode.md
  Latihan Memecah Masalah.md
  status.json
Recheck/
Audit/                (kosong sejak 2026-12-30)
Rencana/              (kosong sejak 2026-12-30)
Course/
  README.md
  Jadwal 60 Hari.md
  Progress.md
check_system.js
working_skills.js
Docs/Reference/BUG_TAXONOMY.md
Docs/Reference/HARD_SKILL.md
```

Naming pattern:

| Level  | Style         | Example                   |
|--------|---------------|---------------------------|
| Phase  | Title Case    | `Phase 1 Foundation`      |
| Group  | N Week        | `1 Week`                  |
| Week   | NN_Title Case | `01_Js Basic`             |
| Inside | Title Case    | `Exercises`, `Catatan.md` |

---

## Progress

Fase mengikuti PLAN.md §2 (5 fase). README sebelumnya memakai 4 fase dan bentrok — sudah diselaraskan 2026-11-08.

### Phase 1 Foundation - 9 Nov 2026 to 31 Jan 2027 (minggu 1-12)

| Week | Topic                | Done                     |
|------|----------------------|--------------------------|
| 01   | Js Basic             | selesai                  |
| 02   | Function Scope       | 6 dari 8 konsep          |
| 03   | Object Oriented      | [ ]  (baru 2026-12-18)   |
| 04   | Array Methods        | [ ]                      |
| 05   | Object Destructuring | [ ]                      |
| 06   | Async Await          | [ ]                      |
| 07   | Http Fundamental     | [ ]                      |
| 08   | Nodejs Basics        | [ ]  (+ modularisasi)    |
| 09   | Express Api          | [ ]                      |
| 10   | Sql Crud             | [ ]                      |
| 11   | Sql Query            | [ ]                      |
| 12   | Sql Join             | [ ]                      |
| 13   | Database Design      | [ ]                      |
| 14   | Testing              | [ ]  (baru 2026-12-22)   |

### Phase 2 Second Language - 1 Feb to 25 Apr 2027 (minggu 13-24)

| Week | Topic               | Done |
|------|---------------------|------|
| 13   | Java Syntax         | [ ]  |
| 14   | Java Method         | [ ]  |
| 15   | Java Oop Basics     | [ ]  |
| 16   | Java Oop Advanced   | [ ]  |
| 17   | Java Collection     | [ ]  |
| 18   | Java Exception Io   | [ ]  |
| 19   | Spring Boot Get     | [ ]  |
| 20   | Spring Boot Crud    | [ ]  |
| 21   | Spring Jpa Postgres | [ ]  |
| 22   | Docker Basics       | [ ]  |
| 23   | Docker Compose      | [ ]  |
| 24   | Testing Junit       | [ ]  |

### Phase 3 Project - 26 Apr to 20 Jun 2027 (minggu 25-32)

| Week | Topic                 | Done |
|------|-----------------------|------|
| 25   | Setup Auth            | [ ]  |
| 26   | Jwt Middleware        | [ ]  |
| 27   | Crud Events           | [ ]  |
| 28   | Validation Pagination | [ ]  |
| 29   | Ticketing Stock       | [ ]  |
| 30   | Promo Pricing         | [ ]  |
| 31   | Payment               | [ ]  |
| 32   | Api Documentation     | [ ]  |

### Phase 4 Preparation - 21 Jun to 15 Agu 2027 (minggu 33-40)

| Week | Topic                  | Done |
|------|------------------------|------|
| 33   | Github Actions         | [ ]  |
| 34   | Deploy                 | [ ]  |
| 35   | Error Handling Logging | [ ]  |
| 36   | Polish Readme          | [ ]  |
| 37   | Linux Basics           | [ ]  |
| 38   | Linux Ssh              | [ ]  |
| 39   | System Design          | [ ]  |
| 40   | System Design 2        | [ ]  |

### Phase 5 Application - 16 Agu to 10 Okt 2027 (minggu 41-48)

| Week | Topic                | Done |
|------|----------------------|------|
| 41   | Mock Interview       | [ ]  |
| 42   | Project Architecture | [ ]  |
| 43   | Leetcode Sprint 1    | [ ]  |
| 44   | Leetcode Sprint 2    | [ ]  |
| 45   | Polish Repo          | [ ]  |
| 46   | Github Profile       | [ ]  |
| 47   | Cv Application       | [ ]  |
| 48   | Interview Prep       | [ ]  |

---

## Time Budget

| Unit            | Target                         |
|-----------------|--------------------------------|
| Per day         | 2-3 hours (minimum 30 minutes) |
| Per week        | 15-20 hours                    |
| Per month       | 60-80 hours                    |
| Total, 48 weeks | 720-960 hours                  |

---

## Resources

| Resource                 | For                 |
|--------------------------|---------------------|
| javascript.info          | JavaScript in depth |
| java-programming.mooc.fi | Structured Java     |
| sqlbolt.com              | Interactive SQL     |
| baeldung.com             | Spring Boot         |
| neetcode.io              | LeetCode            |
| roadmap.sh/backend       | Skill map           |
| docs.docker.com          | Docker              |

---

## Key Concepts Learned

A running list of things I do not want to forget.

### Week 01 - JS Basics

**Variables**
- `const` by default, `let` only when the value changes, never `var`
- Variable names use camelCase

**Template literals**
- `${}` only works inside backticks `` ` ``, not single or double quotes
- Wrong quotes do not throw an error, they just print the literal text

**Type conversion**
- Data from outside (forms, URLs, files, APIs) always arrives as a string
- `Number("123abc")` is `NaN` because `Number` is strict
- `parseInt("123abc")` is `123` because it stops at the first non-digit
- `Number("")` is `0` but `parseInt("")` is `NaN`

**The `+` trap**
- `+` has two jobs: add numbers and join strings
- If either side is a string, `+` joins instead of adds
- `-`, `*`, `/`, `%` only have one job, so they always convert to number
- `"5" + 3` is `"53"` but `"5" - 3` is `2`

**Comparison**
- `==` converts types before comparing, `===` does not
- Always use `===`. `0 == ""` is `true`, which causes real bugs

**NaN**
- `NaN` is the only value not equal to itself
- Use `Number.isNaN(x)`, never `x === NaN`
- One `NaN` in a calculation poisons the whole result

**Truthy and falsy**
- Only 8 falsy values: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`
- `[]` and `{}` are truthy even when empty
- `"false"` is truthy because it is a non-empty string

**Browser vs Node.js**
- `alert`, `prompt`, `document`, `window` exist only in the browser
- Node.js has no DOM, so use `console.log` instead of `alert`

**Reading errors**
- The first line of an error shows the file and line number
- Everything starting with `at Module...` is internal Node.js, ignore it
- When an error happens, JavaScript stops and the rest of the file never runs

60. **Hooks live in the repo, and one script installs them.** The folder `.git/` is never
    committed, so a hook that only lives in `.git/hooks/` disappears on a fresh clone and
    nobody notices. Hooks are kept in `hooks/`, and `sh install_hooks.sh` copies them into
    `.git/hooks/`. After cloning, run the installer before the first commit.

61. **The pre-commit hook is verified, not assumed.** On 2026-11-20 the hook was found dead:
    `working_skills.js` always exited `0` because its guard only fired when *no* block had
    ever been done. It had been silent since the first block was completed. A hook that
    never rejects anything is worse than no hook, because it looks like protection.

62. **GitHub counts the commit date, not the push date.** A commit made at 22:12 on the 23rd
    and pushed on the 24th counts as the 23rd. So a contribution graph only reflects work
    done *that day*, and pushing late does not move the square. Push the same day.

63. **A planning exercise is split into numbered boxes with real numbers.** Not "write five
    steps" but "stock is 10, request is 3 — what does the counter become?" One decision per
    box. On 2026-11-28 the same problem failed three times when asked as five steps, then
    passed in one pass once split into nine boxes.

    Why: a plan has many decisions inside it. Asking for all of them at once measures
    working memory, not understanding.

---

## Batas aturan — dibekukan di 63 (2026-12-04)

**Aturan baru tidak langsung masuk ke file ini.**

Sampai 2026-12-04, file ini bertambah setiap kali ada satu kejadian. Hasilnya 63 aturan
dalam 33 hari. Dua di antaranya lahir dari **satu** teguran saja.

Kalau dibiarkan, dalam 48 minggu jumlahnya akan mencapai ±200 — dan aturan yang tidak
diingat sama saja tidak ada.

### Cara menambah aturan sekarang

```
Ide muncul
    ↓
Tulis di Docs/System/IMPROVEMENTS.md
    ↓
Muncul lagi? (2×)  -> tetap catatan, ditandai
    ↓
Muncul lagi? (3×)  -> baru naik jadi aturan README di sini
```

| Berapa kali | Perlakuan                       |
|-------------|---------------------------------|
| 1×          | catatan saja di IMPROVEMENTS.md |
| 2×          | catatan, ditandai "hampir naik" |
| **3×**      | **naik jadi aturan resmi**      |

**Kenapa 3:** satu kejadian bisa kebetulan. Dua bisa kebetulan. Tiga itu pola.

### Yang tetap berlaku

Semua **63 aturan di atas tetap berlaku penuh.** Dibekukan bukan berarti dimatikan —
artinya pintunya dipersempit supaya isinya tetap bisa dibaca dan diingat.

### Contoh yang sudah benar

| Pola                           | Muncul | Status                         |
|--------------------------------|--------|--------------------------------|
| Menebak padahal punya terminal | 4×     | sudah jadi aturan              |
| `.length` dikira isi elemen    | 3×     | sudah jadi aturan              |
| Menjawab "yang seharusnya"     | 2×     | **belum** — tunggu sekali lagi |

Baris terakhir itu contoh aturan yang **belum** naik. Benar, tapi baru 2 kali.

### Perubahan 2026-12-18 — OOP masuk, 13 topik

| Perubahan | Alasan |
|---|---|
| **03 Object Oriented** ditambahkan | OOP lebih awal; materi baru selesai di course modul 8 |
| Semua nomor 03-12 bergeser | OOP jadi topik 03 |
| **Modularisasi** masuk ke `08_Nodejs Basics` | `import`/`export` baru terpakai di Node.js |

**Kenapa OOP dua kali:**

| Kapan | Bentuk |
|---|---|
| Phase 1 topik 03 (JS) | class, constructor, `this`, encapsulation |
| Phase 2 (Java) | tingkat lanjut: abstract, interface, inheritance |

Sesuai permintaan learner: *"mulai dari awal dan tingkat lanjut"*.

**Batas waktu:** Phase 1 sekarang 13 topik dalam 44 hari (18 Des - 31 Jan)
= **3,4 hari per topik**. — *usang: lihat 2026-12-22 di bawah.*

### Perubahan 2026-12-22 — 14 topik, empat celah lowongan

Dari riset lowongan (`Docs/Reference/LOWONGAN_BACKEND.md`):

| Perubahan | Alasan |
|---|---|
| **14 Testing** ditambahkan | unit testing disebut hampir semua lowongan |
| **09_Express Api** jadi 12 konsep | + JWT, hashing, auth, role, rate limit |
| CI/CD di Phase 2 | belum ada folder — Phase 2 belum dibuat |
| Bahasa Inggris | kebiasaan harian, bukan topik |

**Phase 1 sekarang 14 topik.** Tenggat 31 Jan **mundur** — learner memilih A
(2026-12-22), tanggal baru belum ditetapkan.
