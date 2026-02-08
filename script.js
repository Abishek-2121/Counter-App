let count = 0;
const min = -50;
const max = 50;

const countEl = document.getElementById("count");
const stepEl = document.getElementById("step");

document.getElementById("inc").addEventListener("click", increase);
document.getElementById("dec").addEventListener("click", decrease);
document.getElementById("reset").addEventListener("click", reset);

function updateUI() {
  countEl.innerText = count;

  if (count > 0) countEl.style.color = "lime";
  else if (count < 0) countEl.style.color = "red";
  else countEl.style.color = "white";
}

function increase() {
  let step = Number(stepEl.value);
  if (count + step <= max) {
    count += step;
    updateUI();
  }
}

function decrease() {
  let step = Number(stepEl.value);
  if (count - step >= min) {
    count -= step;
    updateUI();
  }
}

function reset() {
  count = 0;
  updateUI();
}

/* Keyboard Support */
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowUp") increase();
  if (e.key === "ArrowDown") decrease();
});

