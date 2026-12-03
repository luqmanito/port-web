"use server";

import React from "react";
import { Resend } from "resend";
import { validateString, getErrorMessage } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (formData: FormData) => {
  if (formData.getAll("website").some((value) => value !== "")) {
    return {};
  }

  const email = formData.get("senderEmail");
  const senderEmail = typeof email === "string" ? email.trim() : email;
  const message = formData.get("message");

  if (
    !validateString(senderEmail, 500) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)
  ) {
    return {
      error: "Invalid sender email",
    };
  }
  if (!validateString(message, 5000) || !message.trim()) {
    return {
      error: "Invalid message",
    };
  }

  // Repeated spam consists of a single long, mixed-case letter sequence.
  if (/^(?=[a-z]*[A-Z])(?=[A-Z]*[a-z])[A-Za-z]{16,}$/.test(message.trim())) {
    return { error: "Please write a short sentence describing your message." };
  }

  let data;
  try {
    data = await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: "luqmangrahito@gmail.com",
      subject: "Message from contact form",
      reply_to: senderEmail,
      react: React.createElement(ContactFormEmail, {
        message: message,
        senderEmail: senderEmail,
      }),
    });
  } catch (error: unknown) {
    return {
      error: getErrorMessage(error),
    };
  }

  return {
    data,
  };
};
