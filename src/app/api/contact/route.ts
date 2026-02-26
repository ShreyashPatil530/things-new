import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, organization, interest, message } = body;

        // Basic validation
        if (!name || !email || !interest || !message) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json({ error: "Invalid email" }, { status: 400 });
        }

        // In production, send via Resend or similar.
        // Log for now.
        console.log("Contact form submission:", { name, email, organization, interest, message, timestamp: new Date().toISOString() });

        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
