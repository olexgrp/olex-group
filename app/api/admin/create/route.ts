import { NextResponse } from "next/server";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI nie jest ustawione w .env.local");
}

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(MONGODB_URI);
};

const AdminSchema = new mongoose.Schema({
  email: String,
  password: String,
});

const Admin =
  mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

export async function GET() {
  try {
    await connectDB();

    const existing = await Admin.findOne({ email: "admin@olex.pl" });

    if (existing) {
      return NextResponse.json({
        message: "Admin już istnieje",
      });
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    await Admin.create({
      email: "admin@olex.pl",
      password: hashedPassword,
    });

    return NextResponse.json({
      success: true,
      email: "admin@olex.pl",
      password: "admin123",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Błąd serwera" },
      { status: 500 }
    );
  }
}