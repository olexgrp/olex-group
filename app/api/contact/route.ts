import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Brak zmiennych środowiskowych!");
      return NextResponse.json(
        { error: "Brak konfiguracji email" },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "olexgrp@gmail.com",
      subject: "Nowa wiadomość ze strony Olex",
      html: `
        <h3>Nowa wiadomość:</h3>
        <p><strong>Imię:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Wiadomość:</strong><br/> ${message}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Błąd wysyłki:", error);
    return NextResponse.json(
      { error: "Błąd wysyłki" },
      { status: 500 }
    );
  }
}