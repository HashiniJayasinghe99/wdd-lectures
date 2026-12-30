// js/components/sorter.js
// ---------------------------------------------------------------
// A "sort into categories" activity. Students choose a category for
// every item, then press "Check my answers". When every item is in the
// right category the activity is marked done.
//
// In the HTML:   <div class="sorter" data-activity="a_tech"></div>
// In the lecture's script, inside "activities" (see lectures/lo2/session-01.js):
//   a_tech: {
//     instructions: "Text shown above the items (can contain HTML)",
//     categories: ["Front end", "Back end", "Database"],
//     items: [
//       { text: "MySQL", answer: 2, hint: "It stores data in tables." },
//     ]
//   }
// "answer" is the position of the right category (0 = first).
// "hint" is shown when the student's choice is wrong.
// ---------------------------------------------------------------

import { completeItem, isItemDone } from "../progress.js";
import { getCurrentStudent } from "../auth.js";
import { celebrate, showToast, escapeHtml } from "../ui.js";

export function setupSorter(container, lectureId, itemId, activity) {
  const items = shuffle(activity.items);

  const rowsHtml = items
    .map((item, index) => {
      const optionsHtml = activity.categories
        .map(
          (category, position) => `
          <label class="sorter-option">
            <input type="radio" name="${itemId}-${index}" value="${position}">
            <span>${escapeHtml(category)}</span>
          </label>`
        )
        .join("");
      return `
        <fieldset class="sorter-row">
          <legend>${escapeHtml(item.text)}</legend>
          <div class="sorter-options">${optionsHtml}</div>
          <p class="sorter-hint" hidden></p>
        </fieldset>`;
    })
    .join("");

  container.innerHTML = `
    <div class="lab-instructions">${activity.instructions}</div>
    ${rowsHtml}
    <div class="lab-actions">
      <button type="button" class="btn btn-success sorter-check">Check my answers</button>
      <button type="button" class="btn btn-ghost sorter-reset">Start again</button>
      <span class="lab-status" role="status" aria-live="polite"></span>
    </div>`;

  const rows = Array.from(container.querySelectorAll(".sorter-row"));
  const status = container.querySelector(".lab-status");

  // Changing an answer removes the old right / wrong colour.
  rows.forEach((row) => row.addEventListener("change", () => clearRow(row)));

  container.querySelector(".sorter-check").addEventListener("click", checkAnswers);
  container.querySelector(".sorter-reset").addEventListener("click", () => {
    rows.forEach((row) => {
      row.querySelectorAll("input").forEach((input) => (input.checked = false));
      clearRow(row);
    });
    setStatus("", "");
  });

  function clearRow(row) {
    row.classList.remove("correct", "wrong");
    row.querySelector(".sorter-hint").hidden = true;
  }

  async function checkAnswers() {
    let correctCount = 0;

    rows.forEach((row, index) => {
      clearRow(row);
      const chosen = row.querySelector("input:checked");
      const correct = Boolean(chosen) && Number(chosen.value) === items[index].answer;
      row.classList.add(correct ? "correct" : "wrong");
      if (correct) {
        correctCount++;
        return;
      }
      const hint = row.querySelector(".sorter-hint");
      hint.textContent = chosen ? `Not quite. ${items[index].hint}` : "Choose a category.";
      hint.hidden = false;
    });

    if (correctCount < items.length) {
      setStatus("fail", `${correctCount} of ${items.length} correct. Read the hints, then check again.`);
      return;
    }
    await finish();
  }

  async function finish() {
    celebrate();
    if (!getCurrentStudent()) {
      setStatus("ok", "Well done, everything is in the right place! Sign in to save your progress and earn points.");
      return;
    }
    const result = await completeItem(lectureId, itemId);
    if (result.saved) {
      setStatus("ok", `Well done! +${result.gained} points`);
      showToast(`Activity complete: +${result.gained} points`);
    } else if (result.reason === "already-done") {
      setStatus("ok", "Well done! You had already completed this activity.");
    } else {
      setStatus("fail", "Your answers are correct, but we could not save your progress. Try again.");
    }
  }

  function setStatus(kind, message) {
    status.className = `lab-status ${kind}`;
    status.textContent = message;
  }

  if (isItemDone(lectureId, itemId)) setStatus("ok", "You have completed this activity.");
}

// Returns a copy of the list in random order, so the pattern of answers is not obvious.
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
