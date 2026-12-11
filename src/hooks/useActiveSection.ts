import { useEffect, useState } from 'react';

/** Ekranning yuqori qismidagi bo'limni aniqlaydi (navigatsiyadagi aktiv indikator uchun) */
const useActiveSection = (ids: readonly string[]) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // Ekran balandligining 35–45% oralig'idagi chiziqni kesib o'tgan bo'lim aktiv hisoblanadi
      { rootMargin: '-35% 0px -55% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

export default useActiveSection;
