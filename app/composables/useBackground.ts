/** Bloko „Fonas“ → skilties klasė ir spalvos; baltos kortelės ant spalvoto fono – klasė „paper“ (main.css) */
export const useBackground = (value: () => string | undefined) => {
  const { text } = useContent();
  return computed(() => {
    const id = value();
    if (!id || id === "white") return;
    const chosen = text("theme.color");
    const accent = /^#[0-9a-f]{6}$/.test(chosen) ? chosen : "#df0914";
    const colors = backgroundColors(id, accent);
    if (!colors) return;
    return {
      class: "on-color",
      style: {
        backgroundColor: colors.color,
        color: colors.strong,
        "--ink": colors.strong,
        "--page-red": accent,
        "--color-red-main": colors.line,
        "--on-red": colors.onLine,
        "--color-gray-200": colors.border,
        "--icon-filter": colors.strong === "#ffffff" ? "invert(1)" : "none",
      },
    };
  });
};
