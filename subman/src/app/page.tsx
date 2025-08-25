import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-3xl font-semibold">Subscription & Bill Manager</h1>
        <p className="text-gray-600">Track Netflix, Spotify, gym, insurance, and credit card bills with smart reminders.</p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/signup" className="px-4 py-2 rounded bg-black text-white">Get started</Link>
          <Link href="/signin" className="px-4 py-2 rounded border">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
