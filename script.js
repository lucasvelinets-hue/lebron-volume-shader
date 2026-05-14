const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

resize();
window.addEventListener("resize", resize);

let time = 0;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function draw() {
  time += 0.01;

  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 80; i++) {
    const x =
      canvas.width / 2 +
      Math.sin(time + i * 0.3) * 300;

    const y =
      canvas.height / 2 +
      Math.cos(time * 1.3 + i * 0.2) * 200;

    const radius =
      50 + Math.sin(time + i) * 25;

    const gradient = ctx.createRadialGradient(
      x,
      y,
      0,
      x,
      y,
      radius
    );

    gradient.addColorStop(0, "rgba(255,215,0,0.15)");
    gradient.addColorStop(0.5, "rgba(128,0,255,0.08)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");

    ctx.beginPath();
    ctx.fillStyle = gradient;
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const glow = ctx.createRadialGradient(
    canvas.width / 2,
    canvas.height / 2,
    50,
    canvas.width / 2,
    canvas.height / 2,
    250
  );

  glow.addColorStop(0, "rgba(255,140,0,0.9)");
  glow.addColorStop(1, "rgba(255,140,0,0)");

  ctx.beginPath();
  ctx.fillStyle = glow;
  ctx.arc(
    canvas.width / 2,
    canvas.height / 2,
    250,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.fillStyle = "rgba(0,0,0,0.9)";

  ctx.beginPath();

  ctx.arc(
    canvas.width / 2,
    canvas.height / 2 - 120,
    40,
    0,
    Math.PI * 2
  );

  ctx.fillRect(
    canvas.width / 2 - 30,
    canvas.height / 2 - 80,
    60,
    180
  );

  ctx.fillRect(
    canvas.width / 2 - 90,
    canvas.height / 2 - 70,
    180,
    20
  );

  ctx.fillRect(
    canvas.width / 2 - 25,
    canvas.height / 2 + 100,
    20,
    100
  );

  ctx.fillRect(
    canvas.width / 2 + 5,
    canvas.height / 2 + 100,
    20,
    100
  );

  requestAnimationFrame(draw);
}

draw();
