import { NextResponse } from "next/server";
import Twilio from "twilio";

export async function POST(request: Request) {
  // Twilio sends form-urlencoded data
  const formData = await request.formData();
  const to = formData.get("To");

  const response = new Twilio.twiml.VoiceResponse();

  if (to) {
    // <Dial> connects the current caller (the browser) to another number
    // callerId: The number the recipient will see on their phone.
    // This MUST be a Twilio number you own or a Verified Caller ID.
    const dial = response.dial({
      callerId: process.env.TWILIO_CALLER_ID,
    });

    // Check if the 'To' parameter looks like a phone number
    if (/^[\d\+\-\(\) ]+$/.test(to.toString())) {
      dial.number(to.toString());
    } else {
      // If it's not a number, treat it as a Client name (browser-to-browser)
      dial.client(to.toString());
    }
  } else {
    response.say("Thanks for calling!");
  }

  return new NextResponse(response.toString(), {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}
