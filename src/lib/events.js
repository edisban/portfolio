// Small window events let the command palette drive parts of the page it does
// not own (the theme toggle, the project dialog) without lifting their state.
export const EVENTS = {
  openPalette: "portfolio:open-palette",
  toggleTheme: "portfolio:toggle-theme",
  openProject: "portfolio:open-project",
};

export function emit(name, detail) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}
