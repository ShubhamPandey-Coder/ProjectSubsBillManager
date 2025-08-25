"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		const res = await signIn("credentials", { email, password, redirect: true, callbackUrl: "/dashboard" });
		if (res?.error) setError("Invalid email or password");
	}

	return (
		<div className="min-h-screen flex items-center justify-center p-6">
			<div className="w-full max-w-sm border rounded-xl p-6 shadow-sm">
				<h1 className="text-xl font-semibold mb-4">Sign in</h1>
				<form onSubmit={onSubmit} className="space-y-3">
					<input className="w-full border rounded px-3 py-2" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
					<input className="w-full border rounded px-3 py-2" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
					{error && <p className="text-sm text-red-600">{error}</p>}
					<button type="submit" className="w-full bg-black text-white rounded px-3 py-2">Sign in</button>
				</form>
				<p className="text-sm text-gray-600 mt-4">No account? <Link href="/signup" className="underline">Create one</Link></p>
			</div>
		</div>
	);
}