import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// POST /api/lead — GỬI EMAIL BẰNG RESEND (miễn phí 100 mail/ngày, không cần SMTP)
// Body: { ten, sdt, goi, soNguoi, ghiChu, page }
// Env (.env.local):
//   RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
//   LEAD_TO=long@gmail.com
//   LEAD_FROM="MIC 360 - Lead mới" <onboarding@resend.dev>

const PHONE_RE = /^(0|\+84)[0-9]{9}$/;
const clean = (v: unknown, max = 200) => String(v ?? "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, max);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body) return NextResponse.json({ ok: false, error: "INVALID_JSON" }, { status: 400 });

    const ten = clean(body.ten, 100);
    const sdtRaw = clean(body.sdt, 20).replace(/[\s.]/g, "");
    const goi = clean(body.goi, 50) || "Hạnh Phúc - 169K";
    const ghiChu = clean(body.ghiChu, 500);
    const page = clean(body.page, 200) || "/mic-y-te-bo-tro";
    const soNguoi = Math.max(1, Math.min(20, Number(body.soNguoi) || 1));
    const tongPhi = 169000 * soNguoi;

    if (ten.length < 2) return NextResponse.json({ ok: false, error: "TEN_INVALID" }, { status: 400 });
    if (!PHONE_RE.test(sdtRaw)) return NextResponse.json({ ok: false, error: "SDT_INVALID" }, { status: 400 });

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.LEAD_TO;
    if (!apiKey || !to) {
      console.error("[LEAD] RESEND_API_KEY / LEAD_TO chưa cấu hình", JSON.stringify({ ten, sdt: sdtRaw }));
      return NextResponse.json({ ok: false, error: "EMAIL_NOT_CONFIGURED" }, { status: 500 });
    }

    const createdAt = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      // Miễn phí: dùng onboarding@resend.dev, KHÔNG cần verify domain.
      // Khi có domain riêng (vd hotham.vn), đổi thành: "MIC 360" <lead@hotham.vn>
      from: process.env.LEAD_FROM || "MIC 360 - Lead mới <onboarding@resend.dev>",
      to: [to],
      // Trả lời trực tiếp cho khách: bấm Reply trong Gmail là gửi cho khách luôn
      replyTo: `${ten} <no-reply@resend.dev>`,
      subject: `🔔 LEAD MỚI - ${goi} - ${ten} - ${sdtRaw}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px">
          <h2 style="color:#0B4AA2">🔔 LEAD MỚI - Gói Hạnh Phúc MIC 360</h2>
          <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">
            <tr><td><b>Thời gian</b></td><td>${createdAt}</td></tr>
            <tr><td><b>Họ tên</b></td><td>${ten}</td></tr>
            <tr><td><b>SĐT</b></td><td><a href="tel:${sdtRaw}">${sdtRaw}</a></td></tr>
            <tr><td><b>Gói</b></td><td>${goi}</td></tr>
            <tr><td><b>Số người</b></td><td>${soNguoi}</td></tr>
            <tr><td><b>Tổng phí</b></td><td><b>${tongPhi.toLocaleString("vi-VN")}đ</b></td></tr>
            <tr><td><b>Ghi chú</b></td><td>${ghiChu || "-"}</td></tr>
            <tr><td><b>Trang</b></td><td>${page}</td></tr>
          </table>
          <p><a href="tel:${sdtRaw}" style="display:inline-block;background:#0B4AA2;color:#fff;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:bold">📞 Gọi lại ngay</a></p>
        </div>`,
      text: [
        "LEAD MỚI - Gói Hạnh Phúc MIC 360",
        `Thời gian: ${createdAt}`,
        `Họ tên: ${ten}`,
        `SĐT: ${sdtRaw}`,
        `Gói: ${goi}`,
        `Số người: ${soNguoi}`,
        `Tổng phí: ${tongPhi.toLocaleString("vi-VN")}đ`,
        `Ghi chú: ${ghiChu || "-"}`,
        `Trang: ${page}`,
      ].join("\n"),
    });

    if (error) {
      console.error("[LEAD_RESEND_ERROR]", error, JSON.stringify({ ten, sdt: sdtRaw }));
      return NextResponse.json({ ok: false, error: "SEND_FAILED" }, { status: 500 });
    }

    console.log("[LEAD_EMAIL_SENT]", data?.id, JSON.stringify({ ten, sdt: sdtRaw }));
    return NextResponse.json({ ok: true, id: data?.id, tongPhi });
  } catch (e) {
    console.error("[LEAD_ERROR]", e);
    return NextResponse.json({ ok: false, error: "SERVER_ERROR" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "METHOD_NOT_ALLOWED" }, { status: 405 });
}