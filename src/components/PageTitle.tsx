import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

/* Ekran başlığı. Ekran değişince odak başlığa gelir; ekran okuyucu yeni ekranı duyurur. */
export function PageTitle({ children, title, lead }: { children: ReactNode; title: string; lead?: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { key } = useLocation();
  useEffect(() => { document.title = `${title} · Serverdone`; }, [title]);
  useEffect(() => {
    if (key === "default") return; // ilk yükleme
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, [key]);
  return (
    <div>
      <h1 ref={ref} tabIndex={-1} className="text-balance font-display text-[32px] font-semibold leading-10 outline-none">{children}</h1>
      {lead && <div className="mt-2 text-muted">{lead}</div>}
    </div>
  );
}
