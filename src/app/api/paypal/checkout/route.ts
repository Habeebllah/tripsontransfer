import { NextResponse } from "next/server";

interface PayPalLink {
  rel: string;
  href: string;
}

const PAYPAL_API_URL =
  process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com";

async function getPayPalAccessToken() {
  try {
    const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
    const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      throw new Error("Missing PayPal credentials");
    }

    const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
    const response = await fetch(`${PAYPAL_API_URL}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error_description || "Failed to get access token");
    }

    return data.access_token;
  } catch (error) {
    console.error("Error getting PayPal access token:", error);
    throw error;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      amount,
      currency,
      description = "Trip payment",
      offer_id,
      request_type = "ride",
    } = body;

    if (!amount || !currency) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }
    // Get PayPal access token
    const accessToken = await getPayPalAccessToken();
    console.log("Got PayPal access token");
    // Capture the payment

    const origin = request.headers.get("origin") || "http://localhost:3000";

    const res = await fetch(`${PAYPAL_API_URL}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [
          {
            description,
            amount: {
              currency_code: currency.toUpperCase(),
              value: amount.toString(),
            },
          },
        ],
        application_context: {
          return_url: `${origin}/user/offers/${offer_id}/success?request_type=${request_type}`,
          cancel_url: `${origin}/user/offers/${offer_id}?request_type=${request_type}`,
        },
      }),
    });

    const order = await res.json();
    console.log("🚀 ~ POST ~ order:", order);

    if (!res.ok) {
      console.error("PayPal API Error:", order);
      return NextResponse.json(
        { error: "PayPal API Error", details: order },
        { status: res.status },
      );
    }

    const approvalUrl = order.links?.find(
      (link: PayPalLink) => link.rel === "approve",
    )?.href;

    return NextResponse.json({
      orderID: order.id, // this is your token
      token: order.id, // send explicitly
      url: approvalUrl,
    });
  } catch (error) {
    console.error("Payment processing error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
export async function GET() {
  return NextResponse.json(
    { message: "Payment API endpoint" },
    { status: 200 },
  );
}
