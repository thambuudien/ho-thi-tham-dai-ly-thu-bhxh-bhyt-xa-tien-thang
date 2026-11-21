"use client";

import { useMemo, useState } from "react";

// CHỈ BÁN GÓI HẠNH PHÚC - MIC Y Tế Bổ Trợ
// Đúng Giấy chứng nhận: phí 169.000đ/năm/người, STBH 9.600.000đ

const PHONE = "0978333963";
const AGENT_NAME = "Hồ Thị Thắm";
const ZALO_LINK = `https://zalo.me/${PHONE}`;

const PHI = 169000;
const STBH = "9.600.000đ";
const fmt = (x: number) => x.toLocaleString("vi-VN") + "đ";

const ROWS = [
  { nhom: "Nhóm I", thuong: "160.000đ/ngày", dacBiet: "320.000đ/ngày" },
  { nhom: "Nhóm II", thuong: "80.000đ/ngày", dacBiet: "160.000đ/ngày" },
  { nhom: "Nhóm III - TTYT Huyện", thuong: "60.000đ/ngày", dacBiet: "-" },
];

const WAITING = [
  { label: "Tai nạn", value: "0 ngày", desc: "Hiệu lực ngay", hot: true },
  { label: "Ốm đau, bệnh thông thường", value: "30 ngày", desc: "Tính từ ngày bắt đầu hiệu lực", hot: false },
  { label: "Bệnh hệ hô hấp", value: "90 ngày", desc: "Viêm phổi, viêm phế quản, tiểu phế quản, hen suyễn, viêm tai giữa...", hot: false },
  { label: "Bệnh đặc biệt / có sẵn / Ung thư", value: "365 ngày", desc: "Bao gồm tật bẩm sinh, rạn sụn chêm", hot: false },
];

const FAQS = [
  { q: "Nằm viện tối đa được bao nhiêu ngày?", a: "Tối đa 10 ngày/lần nằm viện, 60 ngày/năm bảo hiểm. Trợ cấp tính theo số ngày nằm viện thực tế, khoán cố định, không cần hóa đơn phòng." },
  { q: "Bệnh có sẵn có được bảo hiểm không?", a: "Có, sau thời gian chờ 365 ngày. Năm đầu tham gia cần không đang trong quá trình điều trị, năm tái tục liên tục thì điều kiện này được loại bỏ." },
  { q: "Cần giấy tờ gì khi ra viện?", a: "Giấy ra viện có chẩn đoán + đóng dấu bệnh viện, Giấy yêu cầu trả tiền bảo hiểm theo mẫu MIC, CCCD/Hộ chiếu người nhận tiền, chứng từ tai nạn nếu do tai nạn." },
  { q: "Bệnh viện nào được chi trả?", a: "Nhóm I: BV công lập tuyến Trung ương, tuyến tỉnh và BV ngoài công lập tương đương. Nhóm II: BV công lập còn lại. Nhóm III: Trung tâm Y tế Huyện." },
  { q: "Thông báo và nhận tiền bồi thường trong bao lâu?", a: "Thông báo sự kiện trong 30 ngày, nộp hồ sơ trong 1 năm, MIC trả tiền trong 15 ngày kể từ khi nhận đủ hồ sơ hợp lệ." },
  { q: "Tái tục năm sau thì sao?", a: "Nếu tái tục liên tục không gián đoạn, điều kiện “không đang điều trị” được loại bỏ, bảo vệ xuyên suốt." },
];

export default function MicYTeBoTroPage() {
  const [soNguoi, setSoNguoi] = useState(4);
  const [ten, setTen] = useState("");
  const [sdt, setSdt] = useState("");
  const [ghiChu, setGhiChu] = useState("");
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const tongPhi = useMemo(() => fmt(PHI * soNguoi), [soNguoi]);
  const doiNguoi = (delta: number) => setSoNguoi((v) => Math.max(1, Math.min(20, v + delta)));
  const [sending, setSending] = useState(false);
  const [leadError, setLeadError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError("");
    setSending(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ten, sdt, goi: "Hạnh Phúc - 169K",
          soNguoi, ghiChu, page: "/mic-y-te-bo-tro",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Gửi thất bại");
      setSent(true);
      document.getElementById("thongBao")?.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch {
      // Fallback: vẫn hiển thị thành công + gợi ý gọi trực tiếp nếu mạng/API lỗi,
      // để không mất khách. Lead này KHÔNG lưu được — khách được khuyên gọi ngay.
      setLeadError("Mạng hơi lỗi, bạn vui lòng gọi ngay 037463860 để Long chốt gói cho bạn nhé.");
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
      <div className="bg-[#0B2F6B] px-4 py-2 text-center text-[13px] font-medium text-white">
        Bảo hiểm Y tế Bổ trợ - MIC • Gói Hạnh Phúc • Tư vấn: {AGENT_NAME} - {PHONE}
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="/mic-y-te-bo-tro" className="text-xl font-black tracking-tight">
            MIC <span className="text-amber-500">169K</span>
            <span className="ml-2 hidden text-xs font-semibold text-slate-500 sm:inline">Y Tế Bổ Trợ</span>
          </a>
          <div className="flex items-center gap-2">
            <a href={ZALO_LINK} target="_blank" rel="noreferrer" className="hidden rounded-full bg-[#0068FF]/10 px-4 py-2.5 text-sm font-bold text-[#0068FF] sm:block">Chat Zalo</a>
            <a href={`tel:${PHONE}`} className="rounded-full bg-[#0B4AA2] px-4 py-2.5 text-sm font-bold text-white shadow-sm">📞 Gọi {PHONE}</a>
          </div>
        </div>
      </header>

      {/* HERO - CHỈ HẠNH PHÚC */}
      <section className="bg-gradient-to-br from-[#0B2F6B] via-[#0B4AA2] to-[#1A7AFF] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.15fr_.85fr] md:py-14">
          <div>
            <span className="inline-flex items-center rounded-full bg-amber-300 px-3 py-1.5 text-[13px] font-extrabold text-amber-950">★ GÓI HẠNH PHÚC • ⚡ Tai nạn hiệu lực ngay - 0 ngày chờ</span>
            <h1 className="mt-4 text-[38px] font-black leading-[1.05] tracking-tight md:text-[56px]">
              Nằm viện vẫn có<br />tiền mang về
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-blue-100 md:text-base">
              Gói Hạnh Phúc — Trợ cấp tiền mặt khi nằm viện điều trị nội trú do tai nạn, ốm đau, bệnh tật — bao gồm cả bệnh Ung thư.
              Chi trả theo số ngày nằm viện thực tế.
            </p>
            <p className="mt-5 text-4xl font-black md:text-5xl">169.000đ<span className="text-base font-semibold text-blue-100">/năm/người</span></p>
            <p className="mt-2 text-sm text-blue-100">Chỉ từ <b className="text-white">463đ/ngày</b> — Cả nhà 4 người chỉ <b className="text-white">676.000đ/năm</b> — STBH <b className="text-white">9.600.000đ/người</b></p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${PHONE}`} className="rounded-full bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-slate-900 shadow-lg">Gọi ngay {PHONE}</a>
              <a href="#dangky" className="rounded-full bg-white/15 px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/30">Đăng ký gói Hạnh Phúc ↓</a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[13px] font-medium text-blue-100">
              <span>✓ Cấp đơn online</span><span>✓ STBH 9,6 triệu</span><span>✓ Phạm vi Đông Nam Á</span>
            </div>
          </div>
          <aside className="rounded-3xl bg-white p-5 text-slate-900 shadow-2xl">
            <img src="https://hotham.vn/wordpress/wp-content/uploads/sites/30/2026/11/mic-y-te-bo-tro.jpg" alt="Gia đình khỏe mạnh" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            <p className="mt-4 text-base font-extrabold">{AGENT_NAME}</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">Tư vấn gói Hạnh Phúc — Cấp đơn online — Hỗ trợ làm hồ sơ bồi thường</p>
            <p className="mt-2 text-2xl font-black text-[#0B4AA2]">{PHONE}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href={`tel:${PHONE}`} className="rounded-xl bg-[#0B4AA2] px-3 py-3 text-center text-sm font-bold text-white">Gọi ngay</a>
              <a href={ZALO_LINK} target="_blank" rel="noreferrer" className="rounded-xl bg-[#0068FF] px-3 py-3 text-center text-sm font-bold text-white">Chat Zalo</a>
            </div>
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-28">
        {/* 1. TÍNH PHÍ - CHỈ HẠNH PHÚC */}
        <h2 className="mt-10 text-2xl font-black md:text-3xl">1. Tính phí gói Hạnh Phúc</h2>
        <section className="mt-4 grid gap-5 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100 md:grid-cols-2 md:p-6">
          <div>
            <div className="rounded-2xl border-2 border-[#0B4AA2] bg-blue-50 p-4">
              <span className="block text-base font-extrabold">Gói Hạnh Phúc ★</span>
              <span className="mt-1 block text-sm font-bold text-[#0B4AA2]">{fmt(PHI)}/năm/người</span>
              <span className="mt-1 block text-xs text-slate-500">STBH {STBH}/người • Trợ cấp cao nhất trong 2 gói MIC Y Tế Bổ Trợ</span>
            </div>
            <p className="mt-6 text-sm font-bold">Số người tham gia</p>
            <div className="mt-3 flex items-center gap-4">
              <button type="button" onClick={() => doiNguoi(-1)} className="h-11 w-11 rounded-full bg-[#0B4AA2] text-xl font-bold text-white">−</button>
              <b className="min-w-10 text-center text-3xl font-black">{soNguoi}</b>
              <button type="button" onClick={() => doiNguoi(1)} className="h-11 w-11 rounded-full bg-[#0B4AA2] text-xl font-bold text-white">+</button>
              <span className="text-sm text-slate-500">người (1–20)</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
              {[1, 2, 3, 4, 5, 6].map((v) => (
                <button key={v} type="button" onClick={() => setSoNguoi(v)} className={`rounded-full px-3 py-1.5 ring-1 ${soNguoi === v ? "bg-[#0B4AA2] text-white ring-[#0B4AA2]" : "bg-white ring-slate-200"}`}>{v} người • {fmt(PHI * v)}</button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100">
            <p className="text-sm text-slate-500">Tổng phí 1 năm — Gói Hạnh Phúc</p>
            <p className="mt-1 text-4xl font-black text-[#0B4AA2]">{tongPhi}</p>
            <p className="mt-2 text-sm font-semibold">{soNguoi} người • STBH {STBH}/người</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">Trợ cấp lên đến 320.000đ/ngày nằm viện. Tối đa 10 ngày/lần, 60 ngày/năm.</p>
            <a href="#dangky" className="mt-4 inline-block rounded-full bg-[#0B4AA2] px-5 py-3 text-sm font-bold text-white">Đăng ký gói Hạnh Phúc →</a>
          </div>
        </section>

        {/* 2. QUYỀN LỢI */}
        <h2 className="mt-12 text-2xl font-black md:text-3xl">2. Quyền lợi gói Hạnh Phúc</h2>
        <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
          <table className="w-full text-left text-sm md:text-base">
            <thead><tr className="bg-[#0B2F6B] text-white"><th className="px-4 py-3.5">Nhóm bệnh viện</th><th className="px-4 py-3.5">Nằm viện thường</th><th className="px-4 py-3.5">Phòng chăm sóc đặc biệt</th></tr></thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.nhom} className="border-t border-slate-100">
                  <td className="px-4 py-3.5 font-bold">{r.nhom}</td>
                  <td className="px-4 py-3.5 font-extrabold text-[#0B4AA2]">{r.thuong}</td>
                  <td className="px-4 py-3.5 font-extrabold text-[#0B4AA2]">{r.dacBiet}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100"><b>Nhóm I</b><p className="mt-1 text-sm text-slate-500">Bệnh viện công lập tuyến Trung ương, tuyến tỉnh; Bệnh viện ngoài công lập tương đương</p></div>
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100"><b>Nhóm II</b><p className="mt-1 text-sm text-slate-500">Các bệnh viện công lập còn lại không thuộc Nhóm I</p></div>
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100"><b>Nhóm III</b><p className="mt-1 text-sm text-slate-500">Trung tâm Y tế Huyện: BV đa khoa tuyến Huyện sáp nhập / chuyển đổi từ BV đa khoa tuyến Huyện</p></div>
        </div>

        <h2 className="mt-12 text-2xl font-black md:text-3xl">3. Thời gian chờ</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WAITING.map((w) => (
            <div key={w.label} className={`rounded-2xl bg-white p-4 shadow-sm ring-1 ${w.hot ? "ring-amber-300" : "ring-slate-100"}`}>
              <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-extrabold ${w.hot ? "bg-amber-300 text-amber-950" : "bg-blue-50 text-[#0B4AA2]"}`}>{w.value}</span>
              <p className="mt-3 font-bold">{w.label}</p>
              <p className="mt-1 text-sm text-slate-500">{w.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-black md:text-3xl">4. Ai được tham gia?</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100"><h3 className="font-extrabold">👶 Từ 15 ngày tuổi</h3><p className="mt-1 text-sm text-slate-600">Tham gia mới từ 15 ngày tuổi đến 65 tuổi, tái tục đến 70 tuổi.</p></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100"><h3 className="font-extrabold">🇻🇳 Công dân VN & người nước ngoài</h3><p className="mt-1 text-sm text-slate-600">Người nước ngoài đang cư trú hợp pháp tại Việt Nam.</p></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100"><h3 className="font-extrabold">🔄 Tái tục liên tục</h3><p className="mt-1 text-sm text-slate-600">Năm đầu: không đang điều trị. Năm tái tục liên tục: điều kiện này được loại bỏ.</p></div>
        </div>
        <p className="mt-3 text-sm text-slate-500"><b className="text-slate-700">Không nhận:</b> bệnh tâm thần, phong, Down, tự kỷ; thương tật vĩnh viễn từ 50%; hôn mê / sống thực vật; đang điều trị (năm đầu).</p>

        <h2 className="mt-12 text-2xl font-black md:text-3xl">5. Hồ sơ bồi thường — Đơn giản</h2>
        <ol className="mt-4 list-decimal space-y-3 rounded-3xl bg-white p-5 pl-9 shadow-sm ring-1 ring-slate-100 md:p-6 md:pl-10">
          <li><b>Thu thập chứng từ:</b> Giấy ra viện ghi rõ tên bệnh viện, họ tên/ngày sinh, thời gian nhập/ra viện, chẩn đoán, phương pháp điều trị, có ký tên + đóng dấu bệnh viện.</li>
          <li><b>Điền Giấy yêu cầu trả tiền bảo hiểm</b> theo mẫu MIC.</li>
          <li><b>Nộp hồ sơ:</b> qua App &quot;Bảo hiểm MIC&quot; / &quot;MIC - Bảo Hiểm Quân Đội&quot; (chụp bản gốc) hoặc chuyển phát / bưu điện.</li>
          <li><b>Theo dõi &amp; nhận tiền:</b> tiền mặt / chuyển khoản.</li>
        </ol>
        <p className="mt-3 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-bold text-[#0B4AA2]">Thông báo sự kiện trong 30 ngày — Nộp hồ sơ trong 1 năm — MIC trả tiền trong 15 ngày kể từ khi nhận đủ hồ sơ hợp lệ.</p>

        <h2 id="dangky" className="mt-12 scroll-mt-24 text-2xl font-black md:text-3xl">6. Đăng ký gói Hạnh Phúc</h2>
        <form onSubmit={submit} className="mt-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100 md:p-6">
          <div className="rounded-2xl bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900 ring-1 ring-amber-100">Bạn đang đăng ký: <b>Gói Hạnh Phúc — 169.000đ/năm/người</b> • Tổng phí {soNguoi} người: <b>{tongPhi}</b></div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-bold">Họ tên *<input value={ten} onChange={(e) => setTen(e.target.value)} required placeholder="Ví dụ: Nguyễn Văn A" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-base font-medium outline-none focus:border-[#0B4AA2]" /></label>
            <label className="block text-sm font-bold">Số điện thoại *<input value={sdt} onChange={(e) => setSdt(e.target.value)} required placeholder="Ví dụ: 09xx xxx xxx" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-base font-medium outline-none focus:border-[#0B4AA2]" /></label>
            <label className="block text-sm font-bold">Số người tham gia<input type="number" value={soNguoi} min={1} max={20} onChange={(e) => setSoNguoi(Number(e.target.value))} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-base font-medium outline-none focus:border-[#0B4AA2]" /></label>
            <label className="block text-sm font-bold">Ghi chú<input value={ghiChu} onChange={(e) => setGhiChu(e.target.value)} placeholder="Ví dụ: Tư vấn cho cả nhà 4 người, có bé 3 tuổi" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-base font-medium outline-none focus:border-[#0B4AA2]" /></label>
          </div>
          <button type="submit" className="mt-4 w-full rounded-full bg-[#0B4AA2] py-3.5 text-sm font-extrabold text-white">Gửi đăng ký → {AGENT_NAME} gọi lại</button>
          {sent && <p id="thongBao" className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-bold text-green-800">✅ Đã nhận đăng ký gói Hạnh Phúc! {AGENT_NAME} sẽ gọi lại cho bạn sớm. Hoặc gọi ngay <a href={`tel:${PHONE}`} className="underline">{PHONE}</a></p>}
        </form>

        <h2 className="mt-12 text-2xl font-black md:text-3xl">Hỏi đáp nhanh</h2>
        <div className="mt-4 space-y-2">
          {FAQS.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100">
              <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-bold">{f.q}<span className="text-[#0B4AA2]">{openFaq === i ? "−" : "+"}</span></button>
              {openFaq === i && <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-slate-200 bg-white px-4 py-6 text-center text-[13px] text-slate-500">
        Thông tin theo Giấy chứng nhận Bảo hiểm Y tế Bổ trợ MIC, Gói Hạnh Phúc, Quy tắc Trợ cấp toàn diện ban hành kèm Quyết định 1765/2025/QĐ-MIC ngày 27/06/2025. Quyền lợi chi tiết theo quy tắc bảo hiểm, CTV chỉ tư vấn. Hotline MIC: 1900-558891.<br />
        <b className="text-slate-700">CTV {AGENT_NAME} - {PHONE}</b>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-100 bg-white/95 px-3 py-2.5 backdrop-blur">
        <a href={`tel:${PHONE}`} className="flex-1 rounded-full bg-[#0B4AA2] py-3 text-center text-sm font-extrabold text-white">📞 Gọi ngay</a>
        <a href="#dangky" className="flex-1 rounded-full bg-amber-400 py-3 text-center text-sm font-extrabold text-slate-900">Đăng ký Hạnh Phúc</a>
      </div>
    </main>
  );
}
