import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";

const root = resolve(import.meta.dirname, "..");
const source = readFileSync(resolve(root, "data.js"), "utf8");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const data = context.window.COURSE_DATA;

assert.ok(data, "COURSE_DATA should exist");
assert.ok(data.lessons.length >= 8, "Course should contain at least 8 lessons");
assert.ok(data.tests.length >= 2, "Course should contain periodic tests");
assert.ok(data.writingPrompts.length >= 3, "Course should contain writing tasks");

const ids = new Set();
for (const lesson of data.lessons) {
  assert.ok(lesson.id && !ids.has(lesson.id), `Unique lesson id: ${lesson.id}`);
  ids.add(lesson.id);
  assert.ok(lesson.reading.length >= 3, `${lesson.id} should contain a reading text`);
  assert.ok(lesson.vocabulary.length >= 6, `${lesson.id} should contain vocabulary`);
  assert.ok(lesson.exercises.length >= 5, `${lesson.id} should contain exercises`);
  for (const exercise of lesson.exercises) {
    assert.ok(!ids.has(exercise.id), `Unique exercise id: ${exercise.id}`);
    ids.add(exercise.id);
    const answers = Array.isArray(exercise.answer) ? exercise.answer : [exercise.answer];
    assert.ok(answers.length && answers.every(Boolean), `${exercise.id} should have an answer`);
    if (exercise.type === "choice") {
      assert.ok(exercise.options.includes(exercise.answer), `${exercise.id} answer should be one of the options`);
    }
  }
}

for (const test of data.tests) {
  assert.ok(test.questions.length >= 8, `${test.id} should contain at least 8 questions`);
  for (const question of test.questions) {
    assert.ok(question.options.includes(question.answer), `${question.id} answer should be one of the options`);
  }
}

const manifest = JSON.parse(readFileSync(resolve(root, "manifest.webmanifest"), "utf8"));
assert.equal(manifest.display, "standalone");
assert.ok(manifest.icons.some((icon) => icon.purpose.includes("maskable")), "Manifest should include a maskable icon");
for (const icon of manifest.icons) assert.ok(existsSync(resolve(root, icon.src)), `Manifest icon should exist: ${icon.src}`);

const requiredFiles = ["index.html", "styles.css", "app.js", "data.js", "service-worker.js", "manifest.webmanifest"];
for (const file of requiredFiles) assert.ok(existsSync(resolve(root, file)), `Required file should exist: ${file}`);

console.log(`Validated ${data.lessons.length} lessons, ${data.lessons.reduce((sum, lesson) => sum + lesson.exercises.length, 0)} exercises, ${data.tests.length} tests and PWA assets.`);
