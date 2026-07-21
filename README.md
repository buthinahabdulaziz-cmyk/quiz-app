# Interactive Quiz App

An interactive web-based quiz application built with HTML, CSS, and vanilla JavaScript.

## Requirement 7: Debug with AI Report

### 1. Introduced Bug
In `script.js`, during the implementation of Event Delegation on the options container, the event listener was intentionally written as:

```javascript
// INTENTIONALLY BROKEN CODE
optionsContainer.addEventListener("click", (e) => {
  const targetBtn = e.target; // Bug: e.target points directly to the clicked child node
  targetBtn.classList.add("selected");
  selectedOptionIndex = parseInt(targetBtn.dataset.index);
  nextBtn.classList.remove("hidden");
});
2. Symptom & Behavior
When a user clicks directly on the inner <strong> element containing the option number (e.g., 1.), e.target returns the <strong> element rather than the parent .option-btn button. Consequently, targetBtn.dataset.index evaluates to undefined, which breaks answer selection and stops the user from moving to the next question.
3. AI Debugging Steps & Solution
Step 1 (Analysis): The AI evaluated the DOM event structure and recognized that e.target captures the exact innermost target element clicked rather than the parent button container.
Step 2 (Root Cause): Due to event bubbling, clicking inner tags inside a button targets the child node, which lacks the data-index property.
Step 3 (Fix Implemented): The AI recommended using e.target.closest(".option-btn") to traverse up the DOM tree and reliably select the outer button element, regardless of which inner element was clicked.
Corrected Code Solution:
JavaScript
// FIXED CODE
optionsContainer.addEventListener("click", (e) => {
  const targetBtn = e.target.closest(".option-btn");
  if (!targetBtn) return; // Ignore clicks outside option buttons

  document.querySelectorAll(".option-btn").forEach(btn => btn.classList.remove("selected"));
  targetBtn.classList.add("selected");
  selectedOptionIndex = parseInt(targetBtn.dataset.index);
  nextBtn.classList.remove("hidden");
});
