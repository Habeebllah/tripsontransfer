import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      amount,
      currency = "usd",
      description = "Trip payment",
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
      success_url: `${origin}/user/offers/${offer_id}/success?session_id={CHECKOUT_SESSION_ID}&request_type=${request_type}`,
      cancel_url: `${origin}/user/offers/${offer_id}&request_type=${request_type}`,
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
