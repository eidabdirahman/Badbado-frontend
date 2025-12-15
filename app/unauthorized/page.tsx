import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <AlertTriangle className="mx-auto h-24 w-24 text-red-500" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900">Unauthorized Access</h1>
        <p className="mt-2 text-gray-600">
          You do not have permission to access this page.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}