import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function GET() {
  try {
    await connectDB();

    const employees = await User.find(
      { role: "employee" },
      { password: 0 } // password hide
    ).sort({ createdAt: -1 });

    return NextResponse.json(
      { success: true, data: employees },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch employees" },
      { status: 500 }
    );
  }
}
