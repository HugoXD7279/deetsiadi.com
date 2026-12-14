(() => {
  const result = document.querySelector('output');
  if (!result) return;
  const boxes = Array.from(document.querySelectorAll('tbody input'));
  function update() {
    const total = boxes.reduce((n, box) => n + (box.checked ? Number(box.value) : 0), 0);
    result.textContent = total.toLocaleString('es-ES') + ' de 60 ECTS';
  }
  boxes.forEach(box => box.addEventListener('change', update));
  document.querySelector('#clear').addEventListener('click', () => {
    boxes.forEach(box => { box.checked = false; });
    update();
  });
  window.addEventListener('pageshow', update);
  update();
})();
