import { useEffect, useState } from "react";

export function go(to: string) {
  history.pushState(null, "", to);
  dispatchEvent(new PopStateEvent("popstate"));
}

/** Current URL, plus in-app navigation for ordinary <a href="/..."> links. */
export function useRoute() {
  const read = () => location.pathname + location.search;
  const [url, setUrl] = useState(read);
  useEffect(() => {
    const onPop = () => setUrl(read());
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      const href = a?.getAttribute("href");
      if (!a || !href?.startsWith("/") || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      go(href);
      scrollTo({ top: 0, behavior: "instant" });
    };
    addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => { removeEventListener("popstate", onPop); document.removeEventListener("click", onClick); };
  }, []);
  return new URL(url, location.origin);
}
