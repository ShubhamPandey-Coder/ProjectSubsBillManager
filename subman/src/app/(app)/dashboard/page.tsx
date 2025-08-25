import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";
import Link from "next/link";

export default async function DashboardPage() {
	const session = await getServerSession(authOptions);
	if (!session) {
		return (
			<div className="min-h-screen flex items-center justify-center p-8">
				<div className="text-center space-y-3">
					<p className="text-gray-700">You need to sign in to view your dashboard.</p>
					<div className="flex gap-3 justify-center">
						<Link href="/signin" className="px-4 py-2 rounded bg-black text-white">Sign in</Link>
						<Link href="/signup" className="px-4 py-2 rounded border">Create account</Link>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="p-6">
			<h1 className="text-2xl font-semibold mb-4">Welcome, {session.user?.name || session.user?.email}</h1>
			<div className="grid gap-4 md:grid-cols-2">
				<div className="border rounded-lg p-4">
					<h2 className="font-medium mb-2">Upcoming bills</h2>
					<p className="text-sm text-gray-600">No bills due soon.</p>
				</div>
				<div className="border rounded-lg p-4">
					<h2 className="font-medium mb-2">Active subscriptions</h2>
					<p className="text-sm text-gray-600">Add your first subscription.</p>
				</div>
			</div>
		</div>
	);
}