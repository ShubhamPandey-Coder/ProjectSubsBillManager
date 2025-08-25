"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignUpPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [name, setName] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setLoading(true);
		try {
			const res = await fetch("/api/signup", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, password, name }),
			});
			if (!res.ok) {
				const data = await res.json().catch(() => ({}));
				throw new Error(data.error || "Sign up failed");
			}
			router.push("/signin");
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="min-h-screen flex items-center justify-center p-6">
			<div className="w-full max-w-sm border rounded-xl p-6 shadow-sm">
				<h1 className="text-xl font-semibold mb-4">Create account</h1>
				<form onSubmit={onSubmit} className="space-y-3">
					<input className="w-full border rounded px-3 py-2" type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
					<input className="w-full border rounded px-3 py-2" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
					<input className="w-full border rounded px-3 py-2" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
					{error && <p className="text-sm text-red-600">{error}</p>}
					<button disabled={loading} type="submit" className="w-full bg-black text-white rounded px-3 py-2">{loading ? "Creating..." : "Create account"}</button>
				</form>
				<p className="text-sm text-gray-600 mt-4">Already have an account? <Link href="/signin" className="underline">Sign in</Link></p>
			</div>
		</div>
	);
}