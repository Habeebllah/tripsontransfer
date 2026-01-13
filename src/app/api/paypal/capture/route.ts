import { NextResponse } from "next/server";

const PAYPAL_API_URL =
  process.env.PAYPAL_API_URL || "https://api-m.sandbox.paypal.com";

async function getPayPalAccessToken() {
  const auth = Buffer.from(
    `${process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`,
  ).toString("base64");

  const res = await fetch(`${PAYPAL_API_URL}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = await res.json();
  return data.access_token;
}

export async function POST(req: Request) {
  const { orderID } = await req.json();

  const accessToken = await getPayPalAccessToken();

  const res = await fetch(
    `${PAYPAL_API_URL}/v2/checkout/orders/${orderID}/capture`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    },
  );

  const data = await res.json();

  const capture = data.purchase_units?.[0]?.payments?.captures?.[0];

  if (!capture || capture.status !== "COMPLETED") {
    return NextResponse.json(
      { error: "PayPal capture failed" },
      { status: 400 },
    );
  }

  return NextResponse.json({
    captureId: capture.id,
    status: capture.status,
    paymentMethod: "paypal",
  });
}
