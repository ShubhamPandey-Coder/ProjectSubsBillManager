import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "../../../lib/prisma";
import { hash } from "bcryptjs";

const SignupSchema = z.object({
	email: z.string().email(),
	password: z.string().min(8),
	name: z.string().min(1).max(100),
});

export async function POST(request: Request) {
	try {
		const body = await request.json();
		const { email, password, name } = SignupSchema.parse(body);
		const existing = await prisma.user.findUnique({ where: { email } });
		if (existing) return NextResponse.json({ error: "Email already in use" }, { status: 400 });
		const hashedPassword = await hash(password, 10);
		await prisma.user.create({ data: { email, name, hashedPassword } });
		return NextResponse.json({ ok: true });
	} catch (err) {
		return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
	}
}