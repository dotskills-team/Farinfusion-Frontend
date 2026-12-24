"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Its own chunk, requested only once the page has finished loading.
const SnowCanvas = dynamic(() => import("./SnowCanvas"), { ssr: false });

/** Decorative snowfall when a page opens. Waits until the page itself is ready. */
export default function SnowFall() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (
      connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let idle = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => setReady(true);
    const whenIdle = () => {
      // Safari has no requestIdleCallback.
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(start, { timeout: 2000 });
      } else {
        timer = setTimeout(start, 300);
      }
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      window.removeEventListener("load", whenIdle);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);

  return ready ? <SnowCanvas /> : null;
}
