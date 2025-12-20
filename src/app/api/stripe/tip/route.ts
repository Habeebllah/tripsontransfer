import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      amount,
      currency = "usd",
      description = "Tip Payment",
      offer_id,
      request_type = "ride",
    } = body;

    if (!amount) {
      return NextResponse.json({ error: "Missing amount" }, { status: 400 });
    }

    const origin =
      req.headers.get("origin") ||
      process.env.NEXT_PUBLIC_APP_URL ||
      "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency,
            product_data: { name: description },
            unit_amount: Math.round(Number(amount) * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      metadata: {
        offer_id: offer_id,
        request_type,
        amount: amount.toString(),
        currency,
      },
      success_url: `${origin}/user/my-orders/${offer_id}?request_type=${request_type}&session_id={CHECKOUT_SESSION_ID}&tip=payment_success&tipAmount=${amount}`,
      cancel_url: `${origin}/user/offers/${offer_id}?request_type=${request_type}`,
    });

    return NextResponse.json({ url: session.url, session: session });
  } catch (err) {
    if (err instanceof Stripe.errors.StripeError) {
      const stripeErr = err as Stripe.errors.StripeError;
      return NextResponse.json(
        {
          error: stripeErr.message,
          type: stripeErr.type,
          code: stripeErr.code,
          doc_url: stripeErr.doc_url,
          statusCode: stripeErr.statusCode,
          param: stripeErr.param,
          raw: stripeErr.raw,
        },
        { status: stripeErr.statusCode || 500 },
      );
    }

    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 },
    );
  }
}
