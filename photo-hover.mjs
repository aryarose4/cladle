export function enablePhotoHover(boardItems, preview, viewport) {
  const image = preview.querySelector('img');
  const gap = 10;
  let timer;

  function hide() {
    clearTimeout(timer);
    preview.hidden = true;
  }

  function show(card, thumbnail) {
    if (!card.isConnected || !card.matches(':hover') || !thumbnail.isConnected) return;
    const cardBox = card.getBoundingClientRect();
    const naturalWidth = thumbnail.naturalWidth || thumbnail.offsetWidth;
    const naturalHeight = thumbnail.naturalHeight || thumbnail.offsetHeight;
    const aspect = naturalWidth && naturalHeight ? naturalWidth / naturalHeight : 1;
    const width = Math.min(viewport.clientWidth / 3, window.innerWidth - 2 * gap);
    const height = Math.min(width / aspect, window.innerHeight - 2 * gap);
    const fittedWidth = height * aspect;
    let left = cardBox.right + gap;
    let top = (cardBox.top + cardBox.bottom - height) / 2;
    if (left + fittedWidth + gap > window.innerWidth) {
      left = cardBox.left - fittedWidth - gap;
      if (left < gap) {
        left = Math.max(gap, Math.min((cardBox.left + cardBox.right - fittedWidth) / 2, window.innerWidth - fittedWidth - gap));
        top = cardBox.top >= height + 2 * gap ? cardBox.top - height - gap : cardBox.bottom + gap;
      }
    }
    image.src = thumbnail.currentSrc || thumbnail.src;
    preview.style.width = `${fittedWidth}px`;
    preview.style.height = `${height}px`;
    preview.style.left = `${left}px`;
    preview.style.top = `${Math.max(gap, Math.min(top, window.innerHeight - height - gap))}px`;
    preview.hidden = false;
  }

  boardItems.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse' || event.buttons) return;
    const card = event.target.closest('.tree-card');
    if (!card || card.contains(event.relatedTarget)) return;
    hide();
    const thumbnail = card.querySelector('.species-photo');
    if (thumbnail) timer = setTimeout(() => show(card, thumbnail), 500);
  });
  boardItems.addEventListener('pointerout', event => {
    const card = event.target.closest('.tree-card');
    if (card && !card.contains(event.relatedTarget)) hide();
  });
  window.addEventListener('pointerdown', hide, true);
  window.addEventListener('scroll', hide, true);
  window.addEventListener('resize', hide);
  window.addEventListener('blur', hide);
  return hide;
}
