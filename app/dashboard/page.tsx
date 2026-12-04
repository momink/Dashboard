import Link from 'next/link';
export default function Page() {
  return (
    <>
      <h1>Dash board Page</h1>
      <div className="flex gap-3">
        <Link
          href="./customers"
          className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold px-5 py-2.5">
          Customers
        </Link>
        <Link
          href="./invoices"
          className="bg-gray-200 hover:border-b-4 hover:border-gray-500 px-5 py-2.5">
          Invoices
        </Link>
      </div>
    </>
  );
}
