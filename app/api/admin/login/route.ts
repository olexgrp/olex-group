import { NextResponse } from "next/server";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const MONGODB_URI = process.env.MONGODB_URI;
const JWT_SECRET = process.env.JWT_SECRET;

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  if (!MONGODB_URI) throw new Error("Brak MONGODB_URI");
  await mongoose.connect(MONGODB_URI);
};

const AdminSchema = new mongoose.Schema({
  email: String,
  password: String,
});

const Admin =
  mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

export async function POST(req: Request) {
  try {
    // 🔐 Sprawdzenie zmiennych środowiskowych
    if (!MONGODB_URI || !JWT_SECRET) {
      console.error("Brak zmiennych środowiskowych");
      return NextResponse.json(
        { error: "Brak konfiguracji serwera" },
        { status: 500 }
      );
    }

    await connectDB();

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Brak danych logowania" },
        { status: 400 }
      );
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return NextResponse.json(
        { error: "Nieprawidłowe dane" },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(password, admin.password);

    if (!valid) {
      return NextResponse.json(
        { error: "Nieprawidłowe dane" },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      { id: admin._id },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    const response = NextResponse.json({ success: true });

    response.cookies.set("admin_token", token, {
      httpOnly: true,
      secure: false, // zmienimy na true na produkcji
      sameSite: "lax",
      path: "/",
    });

    return response;

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return NextResponse.json(
      { error: "Błąd serwera" },
      { status: 500 }
    );
  }
}