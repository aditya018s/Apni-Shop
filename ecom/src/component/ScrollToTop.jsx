import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop component
 * Automatically resets the scroll position to the top of the page (0, 0)
 * whenever the user navigates to a new page, product, or tab.
 */
export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // If a specific hash anchor is targeted (e.g. #reviews)
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    // Scroll to the very top immediately on route change
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });

    // Cross-browser fallback reset for documentElement & body
    if (document.documentElement) {
      document.documentElement.scrollTop = 0;
    }
    if (document.body) {
      document.body.scrollTop = 0;
    }
  }, [pathname, search, hash]);

  return null;
}
