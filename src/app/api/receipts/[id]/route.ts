import { NextResponse } from "next/server";
import { PDFDocument, PDFFont, StandardFonts, rgb } from "pdf-lib";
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

    let y = 780;

    const drawWrappedText = (
      text: string,
      x: number,
      startY: number,
      maxWidth: number,
      lineHeight: number,
      font: PDFFont,
      size: number,
    ) => {
      const words = text.split(" ");
      let line = "";
      let offsetY = 0;

      for (const word of words) {
        const testLine = line + word + " ";
        const width = font.widthOfTextAtSize(testLine, size);

        if (width > maxWidth) {
          page.drawText(line, { x, y: startY - offsetY, size, font });
          line = word + " ";
          offsetY += lineHeight;
        } else {
          line = testLine;
        }
      }

      if (line) {
        page.drawText(line, { x, y: startY - offsetY, size, font });
        offsetY += lineHeight;
      }

      return offsetY;
    };

    // ================= HEADER =================
    page.drawRectangle({
      x: 0,
      y: 780,
      width: 595,
      height: 62,
      color: rgb(0.05, 0.2, 0.45),
    });

    page.drawText("PAYMENT RECEIPT", {
      x: 220,
      y: 805,
      size: 18,
      font: bold,
      color: rgb(1, 1, 1),
    });

    page.drawText(`Booking Date: ${formatDate(booking.pickup_date)}`, {
      x: 380,
      y: 788,
      size: 9,
      font,
      color: rgb(0.9, 0.9, 0.9),
    });

    try {
      const origin = new URL(req.url).origin;
      const logoUrl =
        process.env.NODE_ENV === "development"
          ? `${origin}/images/logo.png`
          : "https://gettranzport.com/images/logo.png";

      const logoRes = await fetch(logoUrl);
      if (!logoRes.ok) throw new Error("Failed to fetch logo");
      const logoBytes = await logoRes.arrayBuffer();
      const logo = await pdfDoc.embedPng(logoBytes);
      const dims = logo.scale(40 / logo.height);

      page.drawImage(logo, {
        x: 40,
        y: 790,
        width: dims.width,
        height: dims.height,
      });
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

    y = 720;

    // ================= STATUS BADGE =================
    const statusColor =
      booking.status === "cancelled" ? rgb(0.8, 0.2, 0.2) : rgb(0.2, 0.6, 0.3);

    page.drawRectangle({
      x: 430,
      y: y + 5,
      width: 100,
      height: 22,
      color: statusColor,
    });

    page.drawText(booking.status.toUpperCase(), {
      x: 448,
      y: y + 11,
      size: 10,
      font: bold,
      color: rgb(1, 1, 1),
    });

    /* ================= BOOKING DETAILS ================= */
    const leftX = 50;
    const rightX = 310;
    const columnWidth = 220;

    const label = (x: number, text: string) =>
      page.drawText(text, {
        x,
        y,
        size: 10,
        font,
        color: rgb(0.45, 0.45, 0.45),
      });

    const value = (x: number, text?: string) =>
      page.drawText(text ?? "-", {
        x,
        y: y - 14,
        size: 11,
        font: bold,
      });

    // Row 1
    label(leftX, "Booking ID");
    value(leftX, booking.book_id);

    label(rightX, "Trip Date");
    value(rightX, formatDate(booking.pickup_date));

    y -= 45;

    // Row 2 (WRAPPED)
    label(leftX, "Pickup Location");
    label(rightX, "Dropoff Location");

    const pickupHeight = drawWrappedText(
      booking.pickup_address ?? "-",
      leftX,
      y - 14,
      columnWidth,
      14,
      bold,
      11,
    );

    const dropoffHeight = drawWrappedText(
      booking.dropoff_address ?? "-",
      rightX,
      y - 14,
      columnWidth,
      14,
      bold,
      11,
    );

    // move y based on tallest column
    y -= Math.max(pickupHeight, dropoffHeight) + 25;

    /* ================= DIVIDER ================= */
    page.drawLine({
      start: { x: 50, y },
      end: { x: 545, y },
      thickness: 1,
      color: rgb(0.9, 0.9, 0.9),
    });

    y -= 30;

    /* ================= BILLING SUMMARY ================= */
    page.drawText("Billing Summary", {
      x: 50,
      y,
      size: 14,
      font: bold,
    });

    y -= 32;

    page.drawRectangle({
      x: 50,
      y: y - 5,
      width: 495,
      height: 25,
      color: rgb(0.95, 0.96, 0.98),
    });

    page.drawText("Description", { x: 60, y, size: 11, font: bold });
    page.drawText("Amount", { x: 450, y, size: 11, font: bold });

    y -= 30;

    const currency = booking.currency;
    const total = offer?.total_price ?? "0.00";

    const row = (label: string, value: string) => {
      page.drawText(label, { x: 60, y, size: 11, font });
      page.drawText(value, { x: 450, y, size: 11, font });
      y -= 26;
    };

    row("Trip Fare", `${currency} ${total}`);
    row("Discount", `${currency} 0.00`);

    y -= 18;

    /* ================= TOTAL PAID ================= */
    page.drawRectangle({
      x: 50,
      y: y - 10,
      width: 495,
      height: 40,
      color: rgb(0.9, 0.96, 0.92),
    });

    page.drawText("TOTAL PAID", {
      x: 60,
      y,
      size: 13,
      font: bold,
    });

    page.drawText(`${currency} ${total}`, {
      x: 420,
      y,
      size: 15,
      font: bold,
    });

    /* ================= WATERMARK ================= */
    if (booking.status === "cancelled") {
      page.drawText("CANCELLED", {
        x: 120,
        y: 420,
        size: 60,
        font: bold,
        color: rgb(0.9, 0.3, 0.3),
        opacity: 0.15,
      });
    }

    /* ================= FOOTER ================= */
    page.drawText(
      "This receipt is electronically generated and does not require a signature.\nSupport: support@gettranzport.com",
      {
        x: 50,
        y: 60,
        size: 9,
        font,
        color: rgb(0.55, 0.55, 0.55),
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
