import { LegalDocument } from '@/components/legal/legal-document';
import { LEGAL_DOCS } from '@/lib/legal';
import { pageMetadata } from '@/lib/page-metadata';

const meta = LEGAL_DOCS.deleteAccount;

export const metadata = pageMetadata({ title: meta.title, description: meta.description, path: meta.path });

export default function Page() {
  return <LegalDocument docKey="deleteAccount" />;
}
