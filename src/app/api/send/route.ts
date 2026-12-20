import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { Resend } from "resend";
import { z } from "zod";

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

const Email = z.object({
  fullName: z.string().trim().max(120).min(2, "Full name must be at least 2 characters."),
  email: z.string().trim().max(254).email("Please enter a valid email address."),
  message: z.string().trim().max(5000).min(10, "Message must be at least 10 characters."),
});
export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    if (isRateLimited(ip)) {
      return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = await req.json().catch(() => null);
    const {
      success: zodSuccess,
      data: zodData,
      error: zodError,
    } = Email.safeParse(body);
    if (!zodSuccess) {
      const issue = zodError.issues[0];
      const message = issue?.path.length ? issue.message : "Invalid contact form data.";
      return Response.json({ error: message }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return Response.json({ error: "Contact form is unavailable." }, { status: 503 });
    }

    const resend = new Resend(apiKey);
    const { data: resendData, error: resendError } = await resend.emails.send({
      from: "Pham Duc Hieu Portfolio <contact@phamduchieu.site>",
      to: [config.email],
      replyTo: zodData.email,
      subject: "Contact from Pham Duc Hieu Portfolio",
      react: EmailTemplate({
        fullName: zodData.fullName,
        email: zodData.email,
        message: zodData.message,
      }) as React.ReactElement,
    });

    if (resendError) {
      console.error("Resend contact delivery failed", { name: resendError.name });
      return Response.json({ error: "Unable to send your message. Please try again shortly." }, { status: 502 });
    }

    return Response.json(resendData);
  } catch {
    console.error("Contact request failed unexpectedly");
    return Response.json({ error: "Unable to process your message. Please try again." }, { status: 500 });
  }
}
