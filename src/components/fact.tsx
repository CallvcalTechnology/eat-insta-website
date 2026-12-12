import { factFor, type FactName } from '@/content/company';

/** A company fact in a page, marked while it still needs confirming (src/content/company.ts). */
export function Fact({ name }: { name: FactName }) {
  const { text, pending } = factFor(name);
  if (!pending) return <>{text}</>;
  return (
    <mark className="pending-fact" title="To be confirmed">
      {text}
    </mark>
  );
}
