import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { getSingleTripRequestsApi } from "@/services/apis/ride.api";
import { formatDate } from "@/helpers/date";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const tripId = id;
  const { searchParams } = new URL(req.url);
  const request_type = searchParams.get("request_type");

  if (!tripId || !request_type) {
    return NextResponse.json({ error: "Missing field" }, { status: 400 });
  }

  try {
    const rsp = await getSingleTripRequestsApi(
      tripId,
      request_type as OriginalRequestType,
    );

    if (!rsp.ok) {
      return NextResponse.json(
        { message: "Unable to fetch receipt data" },
        { status: 400 },
      );
    }

    const booking = rsp.body;
    const offer = booking.offers?.[0];

    // 🔹 Create PDF
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595, 842]);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    let y = 800;

    try {
      const origin = new URL(req.url).origin;
      const logoUrl =
        process.env.NODE_ENV === "development"
          ? `${origin}/logo.png`
          : "https://app.gettranzport.com/logo.png";

      const logoRes = await fetch(logoUrl);
      if (!logoRes.ok) throw new Error("Failed to fetch logo");
      const logoBytes = await logoRes.arrayBuffer();
      const logo = await pdfDoc.embedPng(logoBytes);
      const logoWidth = 150;
      const logoDims = logo.scale(logoWidth / logo.width);

      page.drawImage(logo, {
        x: 50,
        y: y - logoDims.height,
        width: logoDims.width,
        height: logoDims.height,
      });
      y -= logoDims.height + 20;
    } catch {
      page.drawText("GetTranzport", {
        x: 50,
        y,
        size: 22,
        font: bold,
        color: rgb(0.1, 0.5, 0.6),
      });
      y -= 30;
    }

    page.drawText("Payment Receipt", {
      x: 50,
      y,
      size: 16,
      font: bold,
    });

    y -= 15;

    page.drawLine({
      start: { x: 50, y },
      end: { x: 545, y },
      thickness: 1,
      color: rgb(0.85, 0.85, 0.85),
    });

    y -= 30;

    // ---------------- META ----------------
    const drawRow = (label: string, value?: string) => {
      page.drawText(label, {
        x: 50,
        y,
        size: 11,
        font,
        color: rgb(0.4, 0.4, 0.4),
      });

      page.drawText(value ?? "-", {
        x: 200,
        y,
        size: 11,
        font: bold,
      });

      y -= 18;
    };

    drawRow("Booking ID", booking.book_id);
    drawRow("Status", booking.status.toUpperCase());
    drawRow("Trip Date", formatDate(booking.pickup_date ?? booking.date));
    drawRow("Route Pickup", `${booking.pickup ?? booking.pickup_address}`);
    drawRow("Route Dropoff", `${booking.dropoff ?? booking.dropoff_address}`);

    y -= 15;

    page.drawLine({
      start: { x: 50, y },
      end: { x: 545, y },
      thickness: 1,
      color: rgb(0.9, 0.9, 0.9),
    });

    y -= 25;

    // ---------------- BILLING ----------------
    page.drawText("Billing Summary", {
      x: 50,
      y,
      size: 14,
      font: bold,
    });

    y -= 20;

    const currency = booking.currency;
    const total = offer?.total_price ?? "0.00";

    drawRow("Subtotal", `${currency} ${total}`);
    drawRow("Discount", `${currency} 0.00`);

    y -= 5;

    page.drawText("Total Paid", {
      x: 50,
      y,
      size: 13,
      font: bold,
    });

    page.drawText(`${currency} ${total}`, {
      x: 200,
      y,
      size: 13,
      font: bold,
    });

    y -= 40;

    // ---------------- FOOTER ----------------
    page.drawLine({
      start: { x: 50, y },
      end: { x: 545, y },
      thickness: 1,
      color: rgb(0.9, 0.9, 0.9),
    });

    y -= 20;

    page.drawText(
      "Thank you for choosing GetTranzport. This receipt confirms your payment.",
      {
        x: 50,
        y,
        size: 10,
        font,
        color: rgb(0.5, 0.5, 0.5),
      },
    );

    const pdfBytes = await pdfDoc.save();

    return new NextResponse(Buffer.from(pdfBytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="receipt-${booking.book_id}.pdf"`,
      },
    });
  } catch (error) {
    console.log("🚀 ~ GET ~ error:", error);
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 },
    );
  }
}
