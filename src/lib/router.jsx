"use client";
// The small part of the react-router API this site uses, on top of Next.js navigation.
import { useCallback, useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import NextLink from "next/link";
import { usePathname, useParams as useNextParams, useRouter } from "next/navigation";

// State passed to navigate(), held until the new history entry exists.
let pending = null;
let lastIdx = -1;

const noSubscribe = () => () => {};

/** Keeps `idx` (position in our own history) and `usr` (navigation state) on each history entry. */
export function HistorySync() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    const current = window.history.state || {};
    if (typeof current.idx === "number") {
      lastIdx = current.idx;
    } else {
      lastIdx += 1;
      const usr = pending?.path === pathname ? pending.state : null;
      window.history.replaceState({ ...current, idx: lastIdx, usr }, "");
    }
    pending = null;
  }, [pathname]);
  return null;
}

export function useLocation() {
  const pathname = usePathname() || "/";
  const state = useSyncExternalStore(
    noSubscribe,
    () => (pending?.path === pathname ? pending.state : window.history.state?.usr ?? null),
    () => null
  );
  return { pathname, state };
}

export function useParams() {
  const params = useNextParams() || {};
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      try {
        return [key, decodeURIComponent(value)];
      } catch {
        return [key, value];
      }
    })
  );
}

export function useNavigate() {
  const router = useRouter();
  return useCallback(
    (to, { replace = false, state = null } = {}) => {
      if (typeof to === "number") {
        window.history.go(to);
        return;
      }
      pending = { path: to, state };
      if (replace) router.replace(to);
      else router.push(to);
    },
    [router]
  );
}

export function Navigate({ to, replace = false }) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(to, { replace });
  }, [navigate, to, replace]);
  return null;
}

export function Link({ to, ...props }) {
  return <NextLink href={to} {...props} />;
}
