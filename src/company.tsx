// 公司資訊、退換貨與退款政策、運送政策：一般頁面（PublicLayout）和靜態廣告頁（AdsPage）共用同一份內容。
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
  { href: "/refund-policy", label: "退換貨與退款政策" },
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
  title: "退換貨與退款政策",
  updated: "2026 年 12 月 13 日",
  intro: `本公司（${COMPANY.name}）提供客製化數位建置與線上系統服務，不涉及實體商品寄送，因此沒有實體商品的退貨或換貨。付款後如需取消、解約或退費，依下列分階段條款辦理。`,
  sections: [
    {
      heading: "一、專案啟動前",
      body: <p>付款後 7 日內，且本公司尚未開始製作、亦未為您開通任何帳號或系統權限者，可申請全額退費。如退款過程產生金流服務商手續費，依該金流服務商之實際規範辦理，並於退費前向您說明。</p>,
    },
    {
      heading: "二、專案啟動後或維運期間中途終止",
      body: <p>專案已開始製作，或已進入系統維運期間而中途終止者，依雙方合約所列已完成之工作階段計算；或按未使用之維運月數比例，扣除已發生之建置費用與相關成本後，退還剩餘款項。</p>,
    },
    {
      heading: "三、服務瑕疵或未依約交付",
      body: <p>如交付成果有瑕疵或未依合約約定交付，請通知本公司，本公司將於接獲通知後 7 個工作天內協助修復或調整。若修復後仍無法達到合約約定之功能，依未履約之比例退款。</p>,
    },
    {
      heading: "四、申請方式與退款時程",
      body: <p>請寄信至 <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> 或致電 <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> 提出申請，並提供付款資訊與申請原因。本公司確認無誤後，將於 7～14 個工作天內退回原付款方式或您指定的帳戶。</p>,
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
