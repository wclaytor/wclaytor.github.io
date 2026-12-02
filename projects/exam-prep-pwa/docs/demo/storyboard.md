# Exam Prep demo storyboard

## Brief

- **Audience:** people who are studying for an exam and have never seen Exam Prep. They know what a practice test is, but not how this app works.
- **Message:** Exam Prep turns any exam file into realistic practice tests, shows where you went wrong, and keeps everything on your device.
- **Target length:** 45-55 seconds (limits: 30-60). The final recording is 54.4 seconds.
- **Size:** 1280 × 720, no audio, captions burned in and in WebVTT
- **Data:** `demo-exam-beekeeping.json` (imported on camera) and `demo-library.json` (imported before recording starts). All exams, questions and results are invented for this demo.

## Scenes

| # | Time | Scene | Caption (line 1 / line 2) | On screen |
| --- | --- | --- | --- | --- |
| 1 | 0:00 | Title card | Exam Prep / Practise for any exam, right in your browser. | App icon, name and promise. |
| 2 | 0:03 | Import an exam | Bring any exam as a JSON file / Your library keeps every exam and result | The library already holds two exams with saved results. The cursor selects **Import JSON**; "Urban Beekeeping Foundations" appears in the list and opens. |
| 3 | 0:08 | Exam overview | See the format and blueprint at a glance | The cursor moves over the format stats and the exam blueprint (category weights). |
| 4 | 0:12 | Custom test | Build a custom test in seconds / Pick the length, timer and categories | **Custom test**; type 5 questions and 8 minutes; the summary shows the split by category; **Start test**. |
| 5 | 0:20 | Take the test | Answer, flag and move on / The navigator shows where you are (caption at the top) | Answer five questions, including a choose-two question. Question 2 is flagged; question 3 is answered wrongly on purpose. The navigator fills in. **Complete test** and confirm. |
| 6 | 0:36 | Results | See your score by category / Against the pass mark | 80%, Pass, with a bar for each category and the pass-mark line. |
| 7 | 0:40 | Answer review | Learn from every mistake / Each question explains the right answer | Filter to **Incorrect**, expand the question to show your answer, the correct answer and the explanation. |
| 8 | 0:46 | Save result | Save results and track your progress | **Save result**; the library shows the new saved result. |
| 9 | 0:50 | End card | Exam Prep / Works offline, and your data stays on your device. | Chips: Import any exam, Custom tests, Answer review, Saved results, Installable app. |

Times come from `exam-prep-demo-timeline.json`. Scene 6 starts at 0:36, after the "Complete the test?" dialog, which is shown without a caption.

## Poster frame

The results screen at 0:37: a large 80% score with "Pass" and the category bars. It shows the app's payoff in one image.

## Left out

- **Exam simulation mode:** it uses the whole question bank with the full time limit, which is too slow to show. The custom test shows the same test screen.
- **Export library, Clear library and Remove:** useful but not what a new user needs to see first.
- **Load example and the authoring kit:** shown on screen but not used, to keep the story to one exam.
- **Installing the app and offline use:** the recording blocks service workers so every run starts clean, so these can't be shown. The end card mentions them.
- **Phone layout:** the demo is recorded at 1280 × 720 only.
- **Error messages for invalid files:** error states are not part of a first look.
