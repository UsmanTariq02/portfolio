import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = (await req.json()) as { name?: string; email?: string; message?: string };

  const name = body.name?.trim();
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });
  }

  console.log("Contact submission", {
    name,
    email,
    message,
    timestamp: new Date().toISOString()
  });

  return NextResponse.json({ success: true });
}
