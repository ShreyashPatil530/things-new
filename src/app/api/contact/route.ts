import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, org, interest, message } = body;

        // Basic validation server-side
        if (!name || !email || !interest || !message) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // ── In production, wire to Resend or SendGrid here ──
        // import { Resend } from 'resend';
        // const resend = new Resend(process.env.RESEND_API_KEY);
        // await resend.emails.send({ from: 'noreply@evenacademy.in', to: 'info@evenacademy.in', ... });

        console.log("[Contact Form]", { name, email, org, interest, messageLength: message.length });

        return NextResponse.json({ success: true }, { status: 200 });
    } catch {
        return NextResponse.json({ error: "Internal error" }, { status: 500 });
    }
}
