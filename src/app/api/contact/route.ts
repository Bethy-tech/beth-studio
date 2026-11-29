import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  services?: string[];
  budget?: string;
  message?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    if (message.length < 15) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please share a brief note about your project (at least 15 characters).",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: `Thank you, ${name}. Your inquiry has been received — Beth will respond within two business days.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
