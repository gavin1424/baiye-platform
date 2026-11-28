// 公司資訊、退換貨政策、運送政策：一般頁面（PublicLayout）和靜態廣告頁（AdsPage）共用同一份內容。
// 修改公司資訊或政策內容時直接改這個檔案。
import type { ReactNode } from "react";

export const COMPANY = {
  name: "陳靈有限公司",
  brand: "創百業智慧鏈 Baiye Connect",
  taxId: "42868714",
  address: "104 臺北市中山區民生東路三段57號4樓之3",
  phone: "02-2721-3625",
  phoneHref: "tel:+886227213625",
  email: "mii460627@gmail.com",
} as const;

export const POLICY_LINKS = [
  { href: "/refund-policy", label: "退換貨政策" },
  { href: "/shipping-policy", label: "運送政策" },
  { href: "/privacy", label: "隱私權政策" },
  { href: "/terms", label: "服務條款" },
] as const;

/** 頁尾的公司資訊與政策連結（用一般 <a>，兩種頁面都能用） */
export function CompanyFooterInfo({ className = "" }: { className?: string }) {
  return (
    <div className={`company-footer-info ${className}`.trim()}>
      <p className="company-footer-name"><strong>{COMPANY.name}</strong>（{COMPANY.brand}）</p>
      <p>
        <span>統一編號：{COMPANY.taxId}</span>
        <span>地址：{COMPANY.address}</span>
        <span>電話：<a href={COMPANY.phoneHref}>{COMPANY.phone}</a></span>
        <span>Email：<a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></span>
      </p>
      <nav aria-label="網站政策">
        {POLICY_LINKS.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        <a href="/contact">聯絡我們</a>
      </nav>
    </div>
  );
}

/** 聯絡我們頁的公司聯絡資訊 */
export function CompanyContactCard() {
  return (
    <div className="company-contact-card">
      <h2>{COMPANY.name}</h2>
      <p className="company-contact-brand">{COMPANY.brand}</p>
      <dl>
        <dt>電話</dt><dd><a href={COMPANY.phoneHref}>{COMPANY.phone}</a></dd>
        <dt>Email</dt><dd><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd>
        <dt>地址</dt><dd>{COMPANY.address}</dd>
        <dt>統一編號</dt><dd>{COMPANY.taxId}</dd>
      </dl>
    </div>
  );
}
export type PolicySection = { heading: string; body: ReactNode };
export type Policy = { title: string; updated: string; intro: string; sections: PolicySection[] };

const contactLine = (
  <>電話 <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>、Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></>
);

export const REFUND_POLICY: Policy = {
  title: "退換貨政策",
  updated: "2026 年 11 月 28 日",
  intro: `本公司（${COMPANY.name}）提供網站建置等客製化數位服務，依「通訊交易解除權合理例外情事適用準則」，客製化商品及已開始提供之數位服務不適用七日解除權（鑑賞期），因此本公司服務一經付款確認並開始執行，恕不接受退貨、退款或取消。`,
  sections: [
    {
      heading: "簽約付款前",
      body: <p>簽約付款前，請詳閱服務內容、報價與交付時程；如有疑問，歡迎先與我們聯繫確認。</p>,
    },
    {
      heading: "交付成果與合約不符",
      body: <p>若交付成果與合約約定內容不符，請於交付後 7 日內聯繫我們，本公司將依約定內容協助修正。</p>,
    },
    {
      heading: "聯絡方式",
      body: <p>{contactLine}。</p>,
    },
  ],
};

export const SHIPPING_POLICY: Policy = {
  title: "運送政策",
  updated: "2026 年 11 月 28 日",
  intro: "本公司僅提供網站建置等數位服務，無實體商品配送，不收取任何運費。",
  sections: [
    {
      heading: "服務交付方式",
      body: <p>完成後以網址、帳號權限或電子郵件方式線上交付。</p>,
    },
    {
      heading: "交付時程",
      body: <p>依雙方簽訂之合約或報價單約定時程交付。</p>,
    },
    {
      heading: "聯絡我們",
      body: <p>如交付過程有任何問題，請聯繫：{contactLine}。</p>,
    },
  ],
};
