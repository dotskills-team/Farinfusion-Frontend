import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";
import "./menu-icons.css";

/** Longest icon animation in menu-icons.css, plus a little room. */
const ICON_ANIMATION_MS = 950;

/** Plays the item's icon animation once; it finishes even if the mouse leaves. */
const playIconAnimation = (item: HTMLElement) => {
  if (item.dataset.animate !== undefined) return;
  item.dataset.animate = "";
  setTimeout(() => delete item.dataset.animate, ICON_ANIMATION_MS);
};

/**
 * One hover background shared by all items of a menu, so it slides between them
 * instead of fading out and in. The menu must be the items' positioned parent
 * and render an element with `highlight` before them.
 */
export function useMenuHover() {
  const [hover, setHover] = useState({ top: 0, visible: false, slide: false });

  const moveTo = useCallback((item: HTMLElement) => {
    playIconAnimation(item);
    const top = item.offsetTop;
    // Coming from outside the menu it appears in place instead of sliding in.
    setHover((prev) => ({ top, visible: true, slide: prev.visible }));
  }, []);

  const hide = useCallback(
    () => setHover((prev) => ({ ...prev, visible: false })),
    [],
  );

  const highlight = {
    "aria-hidden": true,
    style: { transform: `translateY(${hover.top}px)` },
    className: cn(
      "pointer-events-none absolute duration-300 ease-out motion-reduce:transition-none",
      hover.slide ? "transition-[transform,opacity]" : "transition-opacity",
      hover.visible ? "opacity-100" : "opacity-0",
    ),
  } as const;

  return { moveTo, hide, highlight };
}
