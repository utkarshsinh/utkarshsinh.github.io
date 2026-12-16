// A small, deterministic illustration of DBSCAN on synthetic two-dimensional points.
(() => {
  const demo = document.querySelector("#demo");
  const slider = document.querySelector("#radius");
  const open = document.querySelector("#try-demo");
  const [preview, chart] = document.querySelectorAll(".cluster-chart");

  let seed = 125;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const points = [];
  function arc(cx, cy, radius, start, count) {
    for (let i = 0; i < count; i++) {
      const angle = start + Math.PI * i / count;
      const r = radius + (random() + random() - 1) * 26;
      points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
    }
  }
  arc(125, 117, 67, 3, 92);
  arc(229, 102, 67, -.13, 92);
  for (let i = 0; i < 35; i++) {
    points.push([325 + (random() + random() - 1) * 31, 61 + (random() + random() - 1) * 29]);
  }
  for (let i = 0; i < 48; i++) points.push([random() * 368 + 16, random() * 193 + 16]);

  function cluster(radius, minPoints) {
    const neighbors = points.map(([x, y]) => {
      const nearby = [];
      points.forEach(([px, py], i) => {
        if ((x - px) ** 2 + (y - py) ** 2 <= radius ** 2) nearby.push(i);
      });
      return nearby;
    });
    const labels = Array(points.length).fill(-1);
    let count = 0;
    neighbors.forEach((nearby, index) => {
      if (labels[index] !== -1 || nearby.length < minPoints) return;
      // Newly added neighbors are visited by the same Set iteration.
      const pending = new Set(nearby);
      for (const i of pending) {
        if (labels[i] !== -1) continue;
        labels[i] = count;
        if (neighbors[i].length >= minPoints) neighbors[i].forEach(n => pending.add(n));
      }
      count++;
    });
    return { labels, count };
  }
  const palette = ["#ff9558", "#a5e3c3", "#ffdb89", "#96caf6", "#ffb5df"];
  function paint(svg, radius) {
    const { labels, count } = cluster(radius, 5);
    const dots = points.map(([x, y], i) => {
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      const id = labels[i];
      const color = id < 0 ? "#94a6a5" : palette[id] || "hsl(" + (id * 137.5 % 360) + " 80% 78%)";
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
      dot.setAttribute("r", id < 0 ? 2 : 3);
      dot.setAttribute("fill", color);
      return dot;
    });
    svg.replaceChildren(...dots);
    const outliers = labels.filter(id => id === -1).length;
    return count + (count === 1 ? " cluster" : " clusters") + ", " + outliers + (outliers === 1 ? " outlier" : " outliers");
  }

  function update() {
    demo.querySelector("output").textContent = paint(chart, slider.valueAsNumber);
    demo.querySelector("#radius-value").textContent = slider.value;
  }
  paint(preview, slider.valueAsNumber);
  open.hidden = false;
  open.addEventListener("click", () => {
    update();
    demo.showModal();
    slider.focus();
  });
  slider.addEventListener("input", update);
  demo.querySelector("#reset-demo").addEventListener("click", () => {
    slider.value = slider.defaultValue;
    update();
  });
  demo.querySelector(".dismiss").addEventListener("click", () => demo.close());
  demo.addEventListener("click", event => {
    if (event.target !== demo) return;
    const box = demo.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) demo.close();
  });
})();
