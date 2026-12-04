'use client';
import { useRouter } from 'next/navigation';
export default function Page() {
  const router = useRouter();
  return <h3 onClick={() => router.back()}>Invoices page place holder</h3>;
}
