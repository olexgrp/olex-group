import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const MONGODB_URI = process.env.MONGODB_URI!;
const JWT_SECRET = process.env.JWT_SECRET!;

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(MONGODB_URI);
};

const ForkliftSchema = new mongoose.Schema(
  {
    name: String,
    manufacturer: String,
    model: String,
    year: Number,
    capacity: Number,
    liftHeight: Number,
    driveType: String,
    price: Number,
    description: String,
    mainImage: String,
    gallery: [String],
    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Forklift =
  mongoose.models.Forklift || mongoose.model("Forklift", ForkliftSchema);

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Brak autoryzacji" }, { status: 401 });
    }

    jwt.verify(token, JWT_SECRET);

    await connectDB();

    const data = await req.json();

    const forklift = await Forklift.create(data);

    return NextResponse.json({ success: true, forklift });
  } catch (err) {
    return NextResponse.json(
      { error: "Błąd serwera lub autoryzacji" },
      { status: 500 }
    );
  }
}

export async function GET() {
  await connectDB();
  const forklifts = await Forklift.find({ active: true }).sort({
    createdAt: -1,
  });

  return NextResponse.json(forklifts);
}