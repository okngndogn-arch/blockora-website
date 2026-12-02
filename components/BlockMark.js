import { asset } from '@/lib/site';

// Uygulama ikonu (altin tac + 3x3 neon blok). Dekoratif; yaninda her zaman yazili ad var.
export default function BlockMark({ size = 28 }) {
  return (
    <img
      className="brand-mark"
      src={asset(size > 64 ? '/icon-192.png' : '/icon-64.png')}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
    />
  );
}
