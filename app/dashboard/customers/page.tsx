'use client';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  return <h2 onClick={() => router.back()}>Customers pages place holder</h2>;
}
