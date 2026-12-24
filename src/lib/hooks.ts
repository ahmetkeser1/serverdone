import { useEffect, useState } from "react";

/* Verilen ana kadar kalan saniye. */
export function useCountdown(until: number) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    setNow(Date.now());
    if (until <= Date.now()) return;
    const t = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= until) clearInterval(t);
    }, 250);
    return () => clearInterval(t);
  }, [until]);
  return Math.max(0, Math.ceil((until - now) / 1000));
}

type Errors<K extends string> = Partial<Record<K, string | undefined>>;

/* Alan hataları: dolu alan terk edilince, tümü gönderirken denetlenir. Anahtarlar alanların id'sidir. */
export function useFormErrors<K extends string>(validate: () => Errors<K>) {
  const [errors, setErrors] = useState<Errors<K>>({});
  return {
    errors,
    clear: (...keys: K[]) => setErrors((e) => ({ ...e, ...Object.fromEntries(keys.map((k) => [k, undefined])) })),
    check: (key: K) => setErrors((e) => ({ ...e, [key]: validate()[key] })),
    checkAll: () => {
      const all = validate();
      setErrors(all);
      const first = (Object.keys(all) as K[]).find((k) => all[k]);
      if (first) document.getElementById(first)?.focus();
      return !first;
    },
  };
}
