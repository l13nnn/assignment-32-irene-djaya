import { NextResponse } from 'next/server';

const EXTERNAL_API_URL = "https://course.summitglobal.id/students";

export async function GET() {
  try {
    const res = await fetch(EXTERNAL_API_URL);
    if (!res.ok) {
      return NextResponse.json({ error: `External API error: ${res.status}` }, { status: res.status });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message || "Unknown error" }, { status: 500 });
  }
}