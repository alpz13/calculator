// Pure calculator functions and a small DOM wiring layer.
//
// add/subtract/parseInteger are exported for the test file (Node) while
// staying usable as a plain <script> in the browser.

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

// Returns { ok: true, value } for a valid integer string, or
// { ok: false, reason } with a short, specific reason otherwise.
function parseInteger(input) {
  const trimmed = typeof input === 'string' ? input.trim() : '';
  if (trimmed === '') {
    return { ok: false, reason: 'Value is required.' };
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return { ok: false, reason: `"${input}" is not an integer.` };
  }
  return { ok: true, value: parseInt(trimmed, 10) };
}

function wireUpCalculator() {
  const inputA = document.getElementById('operand-a');
  const inputB = document.getElementById('operand-b');
  const resultEl = document.getElementById('result');
  const addBtn = document.getElementById('add-btn');
  const subtractBtn = document.getElementById('subtract-btn');

  function showError(reason) {
    resultEl.textContent = reason;
    resultEl.classList.add('error');
  }

  function showResult(value) {
    resultEl.textContent = String(value);
    resultEl.classList.remove('error');
  }

  function compute(operation) {
    const a = parseInteger(inputA.value);
    if (!a.ok) {
      showError(a.reason);
      return;
    }
    const b = parseInteger(inputB.value);
    if (!b.ok) {
      showError(b.reason);
      return;
    }
    showResult(operation(a.value, b.value));
  }

  addBtn.addEventListener('click', () => compute(add));
  subtractBtn.addEventListener('click', () => compute(subtract));
}

if (typeof document !== 'undefined') {
  wireUpCalculator();
}

if (typeof module !== 'undefined') {
  module.exports = { add, subtract, parseInteger };
}
