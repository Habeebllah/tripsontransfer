import { NextResponse } from "next/server";
import Twilio from "twilio";
import { AccessTokenOptions } from "twilio/lib/jwt/AccessToken";

export async function POST() {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const apiKey = process.env.TWILIO_API_KEY;
  const apiSecret = process.env.TWILIO_API_SECRET;
  const twimlAppSid = process.env.TWILIO_TWIML_APP_SID;

  if (!accountSid || !apiKey || !apiSecret || !twimlAppSid) {
    return NextResponse.json(
      { error: "Missing Twilio configuration" },
      { status: 500 }
    );
  }

  const AccessToken = Twilio.jwt.AccessToken;
  const VoiceGrant = AccessToken.VoiceGrant;

  // Create a "grant" which enables a client to use Voice as a given user
  const voiceGrant = new VoiceGrant({
    outgoingApplicationSid: twimlAppSid,
    incomingAllow: false, // Set to true if you want to receive calls
  });

  // Create an access token which we will sign and return to the client
  const identity = "user_" + Math.random().toString(36).substring(7);
  const options: AccessTokenOptions = { identity };
  
  const token = new AccessToken(accountSid, apiKey, apiSecret, options);
  token.addGrant(voiceGrant);

  // Serialize the token to a JWT string
  return NextResponse.json({ token: token.toJwt(), identity });
}