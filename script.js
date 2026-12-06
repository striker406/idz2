let cellSize = 12;
let rows = 0;
let cols = 0;
let field = [];
let generation = 0;
let timer = null;

let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

function createField() {
  stop();
  cols = Number(document.getElementById("cols").value);
  rows = Number(document.getElementById("rows").value);
  if (cols < 10) {
    cols = 10;
  }
  if (cols > 80) {
    cols = 80;
  }
  if (rows < 10) {
    rows = 10;
  }
  if (rows > 60) {
    rows = 60;
  }
  document.getElementById("cols").value = cols;
  document.getElementById("rows").value = rows;

  field = [];
  for (let i = 0; i < rows; i++) {
    field.push([]);
    for (let j = 0; j < cols; j++) {
      field[i].push(0);
    }
  }
  canvas.width = cols * cellSize;
  canvas.height = rows * cellSize;
  generation = 0;
  draw();
}

function randomField() {
  stop();
  let density = Number(document.getElementById("density").value);
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (Math.random() * 100 < density) {
        field[i][j] = 1;
      } else {
        field[i][j] = 0;
      }
    }
  }
  generation = 0;
  draw();
}

function clearField() {
  stop();
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      field[i][j] = 0;
    }
  }
  generation = 0;
  draw();
}

function countNeighbors(r, c) {
  let count = 0;
  for (let i = r - 1; i <= r + 1; i++) {
    for (let j = c - 1; j <= c + 1; j++) {
      if (i == r && j == c) {
        continue;
      }
      if (i >= 0 && i < rows && j >= 0 && j < cols) {
        count += field[i][j];
      }
    }
  }
  return count;
}

function step() {
  let birth = document.getElementById("birth").value;
  let survive = document.getElementById("survive").value;
  let newField = [];
  for (let i = 0; i < rows; i++) {
    newField.push([]);
    for (let j = 0; j < cols; j++) {
      let n = countNeighbors(i, j);
      if (field[i][j] == 1 && survive.includes(String(n))) {
        newField[i].push(1);
      } else if (field[i][j] == 0 && birth.includes(String(n))) {
        newField[i].push(1);
      } else {
        newField[i].push(0);
      }
    }
  }
  field = newField;
  generation++;
  draw();
}

function draw() {
  let alive = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (field[i][j] == 1) {
        ctx.fillStyle = "green";
        alive++;
      } else {
        ctx.fillStyle = "white";
      }
      ctx.fillRect(j * cellSize, i * cellSize, cellSize - 1, cellSize - 1);
    }
  }
  document.getElementById("gen").textContent = generation;
  document.getElementById("alive").textContent = alive;
}

function start() {
  if (timer != null) {
    return;
  }
  let speed = Number(document.getElementById("speed").value);
  if (speed < 20) {
    speed = 20;
  }
  timer = setInterval(step, speed);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

canvas.addEventListener("click", function(e) {
  let rect = canvas.getBoundingClientRect();
  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;
  let c = Math.floor(x / cellSize);
  let r = Math.floor(y / cellSize);
  if (r >= 0 && r < rows && c >= 0 && c < cols) {
    if (field[r][c] == 1) {
      field[r][c] = 0;
    } else {
      field[r][c] = 1;
    }
    draw();
  }
});

document.getElementById("sizeBtn").addEventListener("click", createField);
document.getElementById("randomBtn").addEventListener("click", randomField);
document.getElementById("clearBtn").addEventListener("click", clearField);
document.getElementById("stepBtn").addEventListener("click", step);
document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("stopBtn").addEventListener("click", stop);

createField();
randomField();