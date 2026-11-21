import type { Metadata } from "next";

const PHONE = "0978333963";
const SITE_URL = "https://www.hotham.vn";
const PAGE_URL = `${SITE_URL}/mic-y-te-bo-tro`;
const TITLE = "Gói Hạnh Phúc - MIC 360 Y Tế Bổ Trợ - 169K/năm | Hồ Thị Thắm";
const DESCRIPTION =
  "Gói Hạnh Phúc - Bảo hiểm Y tế Bổ trợ MIC 360: 169.000đ/năm/người, STBH 9.600.000đ. Nằm viện Nhóm I 160K/ngày, phòng đặc biệt 320K/ngày. Tai nạn hiệu lực ngay 0 ngày chờ. Tư vấn: Hồ Thị Thắm - 0978333963.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["goi Hanh Phuc MIC", "bao hiem y te bo tro MIC 360", "Hanh Phuc 169K", "tro cap nam vien MIC", "Ho Thi Tham"],
  robots: { index: true, follow: true },
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website", locale: "vi_VN", url: PAGE_URL, siteName: "CTV Lỗ Văn Long",
    title: TITLE, description: DESCRIPTION,
    images: [{ url: "https://hotham.vn/wordpress/wp-content/uploads/sites/30/2026/11/mic-y-te-bo-tro.jpg", width: 1200, height: 630, alt: "Gói Hạnh Phúc - MIC 360 Y Tế Bổ Trợ" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["https://hotham.vn/wordpress/wp-content/uploads/sites/30/2026/11/mic-y-te-bo-tro.jpg"] },
  other: { "contact:phone_number": PHONE },
};

export default function MicYTeBoTroLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product",
    name: "Gói Hạnh Phúc - Bảo hiểm Y tế Bổ trợ MIC 360",
    description: DESCRIPTION,
    brand: { "@type": "Brand", name: "MIC - Bảo hiểm Quân đội" },
    offers: [{ "@type": "Offer", name: "Gói Hạnh Phúc", price: "169000", priceCurrency: "VND", availability: "https://schema.org/InStock" }],
    url: PAGE_URL,
  };
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />{children}</>);
}
