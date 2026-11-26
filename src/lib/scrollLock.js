// Overlays can stack (the command palette can open a case study), so the page
// unlocks only when the last one closes.
let locks = 0;

export function lockScroll() {
  if (locks++ === 0) document.body.style.overflow = "hidden";
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--locks === 0) document.body.style.overflow = "";
  };
}
