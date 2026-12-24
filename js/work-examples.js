// JavaScriptが無効な環境では全例を並べ、写真は元画像にリンクする。
(() => {
  const section = document.getElementById('works');
  if (!section) return;
  const list = section.querySelector('.work-tabs');
  const panels = Array.from(section.querySelectorAll('.work-example'));
  const viewer = section.querySelector('.work-viewer');
  const frame = viewer.querySelector('.viewer-image');
  const sizeButton = viewer.querySelector('.viewer-size');

  function select(index) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
  }

  const tabs = panels.map((panel, index) => {
    const title = panel.querySelector('h3');
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = panel.id + '-tab';
    tab.textContent = title.textContent;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    title.hidden = true;
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      const next = {
        ArrowLeft: (index + panels.length - 1) % panels.length,
        ArrowRight: (index + 1) % panels.length,
        Home: 0,
        End: panels.length - 1
      }[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      select(next);
      tabs[next].focus();
    });
    list.append(tab);
    return tab;
  });
  select(0);
  list.hidden = false;

  if (typeof viewer.showModal !== 'function') return;
  function resize(zoomed) {
    frame.classList.toggle('is-zoomed', zoomed);
    sizeButton.textContent = zoomed ? '全体表示' : '拡大';
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
    frame.scrollTop = (frame.scrollHeight - frame.clientHeight) / 2;
  }
  function toggleSize() {
    resize(!frame.classList.contains('is-zoomed'));
  }

  panels.forEach((panel, index) => {
    const link = panel.querySelector('.work-photo');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = link.querySelector('img').cloneNode();
      image.loading = 'eager';
      frame.replaceChildren(image);
      viewer.querySelector('#viewer-title').textContent = tabs[index].textContent;
      viewer.showModal();
      resize(false);
    });
  });
  sizeButton.addEventListener('click', toggleSize);
  frame.addEventListener('click', toggleSize);
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => frame.replaceChildren());
})();
