import type { Transition, Variants } from 'framer-motion';

export const EASE: Transition['ease'] = [0.16, 1, 0.3, 1];

/** Asosiy kirish animatsiyasi: pastdan, xiralikdan aniqlikka */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

/** Kartalar uchun: 3D burilib, kattalashib chiqadi */
export const popIn: Variants = {
  hidden: { opacity: 0, y: 60, rotateX: -25, scale: 0.92 },
  visible: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { duration: 1, ease: EASE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const stagger = (step = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: step, delayChildren: delay } },
});

/** Bir marta, element 15% ko'ringanda ishga tushadi */
export const viewportOnce = { once: true, amount: 0.15 } as const;
