// モバイル用メニューの開閉
const menuButton = document.querySelector('.menu-button');
const siteNav = document.querySelector('.site-nav');
if (menuButton && siteNav) {
  const setOpen = (open) => {
    siteNav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  };
  menuButton.addEventListener('click', () => setOpen(!siteNav.classList.contains('is-open')));
  siteNav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
}

// ホーム: 対応 OS での絞り込み（カードの data-platforms と照合）
const filterButtons = document.querySelectorAll('.os-filter button');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const os = button.dataset.os;
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelectorAll('.app-card').forEach((card) => {
      card.hidden = os !== 'all' && !card.dataset.platforms.split(' ').includes(os);
    });
  });
});

// リリースページ: OS 切り替えタブ（左右キーでも移動可）
const tabs = [...document.querySelectorAll('.os-tabs [role="tab"]')];
const selectTab = (tab) => {
  tabs.forEach((t) => {
    const selected = t === tab;
    t.setAttribute('aria-selected', String(selected));
    t.tabIndex = selected ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
  });
};
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});
