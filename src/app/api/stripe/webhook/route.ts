import Stripe from "stripe";
import { ConvexHttpClient } from "convex/browser";

import { api } from "@convex/_generated/api";

const apiVersion: Stripe.LatestApiVersion = "2025-12-15.clover";

const getStripeClient = () => {
  const key = process.env.STRIPE_SECRET_KEY ?? process.env.STRIPE_KEY;
  if (!key) {
    throw new Error("Missing STRIPE_SECRET_KEY / STRIPE_KEY");
  }
  return new Stripe(key, { apiVersion });
};

export const runtime = "nodejs";

const getConvexClient = () => {
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!convexUrl) {
    throw new Error("Missing NEXT_PUBLIC_CONVEX_URL");
  }
  return new ConvexHttpClient(convexUrl);
};

export async function POST(request: Request): Promise<Response> {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return Response.json(
      { error: "Missing STRIPE_WEBHOOK_SECRET" },
      { status: 500 },
    );
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return Response.json(
      { error: "Missing stripe-signature header" },
      { status: 400 },
    );
  }

  const body = await request.text();
  let stripe: Stripe;
  try {
    stripe = getStripeClient();
  } catch (error) {
    console.error("Stripe webhook misconfiguration", error);
    return Response.json(
      { error: "Webhook server misconfigured" },
      { status: 500 },
    );
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return Response.json(
      { error: "Invalid Stripe signature" },
      { status: 400 },
    );
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      console.info("Stripe checkout.session.completed received", {
        eventId: event.id,
        sessionId: session.id,
        mode: session.mode,
        paymentStatus: session.payment_status,
      });
    }

    const convex = getConvexClient();
    await convex.action(api.stripe.handleWebhookFromNext, { body, signature });

    return Response.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error("Stripe webhook processing failed", error);
    return Response.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}

export async function GET(): Promise<Response> {
  return Response.json({ error: "Method not allowed" }, { status: 405 });
}
