(() => {
  const theme = document.querySelector('#theme');
  const root = document.documentElement;
  const refresh = () => theme.textContent = root.dataset.theme === 'light' ? 'Modo oscuro' : 'Modo claro';
  refresh();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    refresh();
    try { localStorage.setItem('deetsiadi-a1', root.dataset.theme); } catch {}
  });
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
