import Link from "next/link";

/** Logotipo tipográfico provisório (trocar pelo logo oficial do salão) */
export function Logo({ href = "/", small = false }: { href?: string; small?: boolean }) {
  return (
    <Link href={href} className="inline-flex flex-col leading-none text-primary-dark" aria-label="Studio Laudiceia Santos — início">
      <span className="text-2xs font-semibold uppercase tracking-[0.35em] text-gold">Studio</span>
      <span className={`mt-1 font-serif font-semibold italic ${small ? "text-xl" : "text-2xl"}`}>Laudiceia Santos</span>
    </Link>
  );
}
