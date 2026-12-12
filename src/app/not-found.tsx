import Link from 'next/link';
import { PageHead } from '@/components/page-head';

export default function NotFound() {
  return (
    <PageHead title="This page isn’t here">
      <p>
        The address may be mistyped, or the page may have moved. Go to the <Link href="/">home page</Link>, or read our{' '}
        <Link href="/privacy/">privacy policy</Link>.
      </p>
    </PageHead>
  );
}
