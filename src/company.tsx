// 公司資訊、退換貨政策、運送政策：一般頁面（PublicLayout）和靜態廣告頁（AdsPage）共用同一份內容。
// 【待確認】標記的是還沒定案的數字，確認後直接改這個檔案。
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

/** 待確認的數字：畫面上用醒目的標記，避免被當成正式條件 */
export function Tbd({ children }: { children: ReactNode }) {
  return <mark className="policy-tbd">【待確認：{children}】</mark>;
}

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
  <>電話 <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>，或 Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></>
);

export const REFUND_POLICY: Policy = {
  title: "退換貨政策",
  updated: "2026 年 11 月 28 日",
  intro: `${COMPANY.name}（${COMPANY.brand}，以下稱「本公司」）提供網站建置服務與商品代銷服務。以下依服務類型說明退換貨與退費方式，所有金額皆以新台幣計算。`,
  sections: [
    {
      heading: "一、服務範圍",
      body: <p>本公司提供兩類服務：（1）網站建置等客製化數位服務；（2）實體商品代銷。兩者適用的退換貨規定不同，請依您購買的項目參閱以下說明。</p>,
    },
    {
      heading: "二、實體商品：7 天鑑賞期",
      body: (
        <>
          <p>依《消費者保護法》第 19 條，透過網路等通訊交易購買實體商品，您享有收到商品次日起 7 天的鑑賞期，可以不說明理由、不負擔任何費用解除契約。鑑賞期並非試用期。</p>
          <ul>
            <li>退換的商品須保持全新狀態，外包裝、內包裝、配件、贈品、保證書及發票等須完整齊全。</li>
            <li>商品如已使用、拆封致無法回復原狀，或缺少配件，本公司得依實際情形向您請求回復原狀所需費用或減損的價額。</li>
          </ul>
        </>
      ),
    },
    {
      heading: "三、退貨方式與運費",
      body: (
        <>
          <ol>
            <li>請於鑑賞期內，透過本頁最下方的聯絡方式提出退貨申請，並提供訂單編號、商品名稱與退貨原因。</li>
            <li>本公司確認後，會告知退貨寄送方式：<Tbd>由本公司安排物流到府收件，或由您自行寄回指定地址</Tbd>。</li>
            <li>請將商品連同完整包裝與配件妥善包裝後交寄。</li>
          </ol>
          <p>運費負擔：</p>
          <ul>
            <li>商品有瑕疵、寄錯或運送途中損壞：來回運費由本公司負擔。</li>
            <li>於 7 天鑑賞期內解除契約的一般退貨：<Tbd>退貨運費由本公司或消費者負擔</Tbd>。</li>
            <li>換貨（非瑕疵原因，例如更換款式）：<Tbd>運費負擔方式與金額 NT$＿＿</Tbd>。</li>
          </ul>
        </>
      ),
    },
    {
      heading: "四、退款方式與時程",
      body: <p>本公司收到退回商品並確認無誤後，會以您原本的付款方式退款（例如刷卡者退回原信用卡）。退款作業約需 7–14 個工作天，實際入帳時間依各銀行或金流業者作業而定。</p>,
    },
    {
      heading: "五、客製化數位服務（網站建置等）",
      body: (
        <>
          <p>依行政院公告之《通訊交易解除權合理例外情事適用準則》，「依消費者要求所為之客製化給付」以及「已經消費者事先同意始提供之非以有形媒介提供之數位內容或一經提供即為完成之線上服務」，不適用 7 天鑑賞期。網站建置屬於依您的需求量身製作的客製化服務，因此不適用 7 天無條件解除契約。</p>
          <p>但為保障雙方權益，取消時依下列方式退費：</p>
          <ul>
            <li><strong>簽約付款後、尚未開工前取消：</strong>退還已付金額的 <Tbd>＿＿%</Tbd>（扣除 <Tbd>行政作業費 NT$＿＿ 或＿＿%</Tbd>）。</li>
            <li><strong>已開工、尚未交付初稿前取消：</strong>退還已付金額的 <Tbd>＿＿%</Tbd>。</li>
            <li><strong>已交付初稿或進入修改階段後取消：</strong>退還已付金額的 <Tbd>＿＿%（或不予退費）</Tbd>。</li>
            <li><strong>網站已完成交付並上線：</strong>不予退費。</li>
          </ul>
          <p>「開工」指本公司依雙方確認的需求開始進行設計或製作，並以書面（含 Email、LINE 訊息）通知您的日期為準。個別合約另有約定者，從其約定。</p>
        </>
      ),
    },
    {
      heading: "六、不適用退換貨的情況",
      body: (
        <ul>
          <li>超過 7 天鑑賞期才提出申請的實體商品。</li>
          <li>商品已使用、損壞，或外包裝、配件、贈品不全，且無法回復原狀者。</li>
          <li>易於腐敗、保存期限較短或解約時即將逾期的商品（如食品）。</li>
          <li>依您要求客製化製作的商品或服務（退費依第五點處理）。</li>
          <li>報紙、期刊或雜誌。</li>
          <li>經您事先同意後提供、非以有形媒介提供的數位內容或一經提供即為完成的線上服務。</li>
          <li>已拆封的個人衛生用品。</li>
        </ul>
      ),
    },
    {
      heading: "七、申請退換貨",
      body: (
        <>
          <p>請透過以下方式與我們聯絡，並提供訂單編號、購買人姓名、聯絡電話及申請原因：</p>
          <p>{contactLine}<br />地址：{COMPANY.address}</p>
          <p>本公司會在收到申請後 <Tbd>＿＿ 個工作天</Tbd> 內回覆處理方式。</p>
        </>
      ),
    },
  ],
};

export const SHIPPING_POLICY: Policy = {
  title: "運送政策",
  updated: "2026 年 11 月 28 日",
  intro: `本頁說明${COMPANY.name}（${COMPANY.brand}）代銷之實體商品的配送方式與時程，以及網站建置等數位服務的交付方式。所有金額皆以新台幣計算。`,
  sections: [
    {
      heading: "一、配送範圍",
      body: (
        <ul>
          <li>台灣本島：全區配送。</li>
          <li>離島（澎湖、金門、馬祖、綠島、蘭嶼、小琉球等）：<Tbd>可配送／不配送，及加收運費 NT$＿＿</Tbd>。</li>
          <li>目前不提供海外配送。</li>
        </ul>
      ),
    },
    {
      heading: "二、配送方式與運費",
      body: (
        <ul>
          <li><strong>宅配到府：</strong>運費 <Tbd>NT$＿＿</Tbd>。</li>
          <li><strong>超商取貨：</strong>運費 <Tbd>NT$＿＿；可用的超商（7-ELEVEN、全家等）</Tbd>。</li>
          <li><strong>免運門檻：</strong>單筆訂單滿 <Tbd>NT$＿＿</Tbd> 免運費。</li>
        </ul>
      ),
    },
    {
      heading: "三、出貨與到貨時間",
      body: (
        <>
          <p>付款完成後 1–3 個工作天內出貨（不含週六、週日及國定假日）。預購、訂製或缺貨商品，會在商品頁另外標示出貨時間，或由客服另行通知。</p>
          <ul>
            <li>宅配：出貨後約 <Tbd>＿＿ 個工作天</Tbd> 送達。</li>
            <li>超商取貨：出貨後約 <Tbd>＿＿ 個工作天</Tbd> 送達門市，到店後會以簡訊通知，請於 <Tbd>＿＿ 天</Tbd> 內取件。</li>
            <li>離島：<Tbd>約＿＿ 個工作天</Tbd>。</li>
          </ul>
          <p>遇颱風、地震、連續假期或物流業者作業量大時，到貨時間可能延後。</p>
        </>
      ),
    },
    {
      heading: "四、數位服務（網站建置）的交付",
      body: (
        <>
          <p>網站建置等數位服務不需實體配送，交付方式如下：</p>
          <ol>
            <li>簽約並完成付款後，本公司與您確認網站需求、內容與素材。</li>
            <li>本公司提供網站初稿預覽網址，供您檢視並提出修改意見。</li>
            <li>修改完成並經您確認後，網站正式上線，並以 Email 或 LINE 交付網址、管理後台帳號與使用說明。</li>
          </ol>
          <p>預計時程：自收齊所需素材起約 <Tbd>＿＿ 個工作天</Tbd> 交付初稿，總時程依方案內容與修改次數而定，實際以合約或報價單記載為準。</p>
        </>
      ),
    },
    {
      heading: "五、配送異常、地址錯誤與拒收",
      body: (
        <ul>
          <li><strong>商品損壞或錯誤：</strong>收到商品時如發現外箱破損、商品損壞或品項錯誤，請保留原包裝並拍照，於收到後 7 天內與我們聯絡，本公司將負擔運費為您換貨或退款。</li>
          <li><strong>延遲未到貨：</strong>超過預計到貨時間仍未收到，請與我們聯絡，我們會協助向物流業者查詢。</li>
          <li><strong>地址或收件資料錯誤：</strong>請在出貨前盡快通知修改；因收件資料填寫錯誤而無法送達或退回，重新寄送的運費 <Tbd>由消費者負擔 NT$＿＿</Tbd>。</li>
          <li><strong>拒收或逾期未取件：</strong>商品退回本公司後，本公司會與您聯絡確認重新寄送或取消訂單。取消訂單者，退款時將扣除 <Tbd>來回運費 NT$＿＿</Tbd>，並以原付款方式退款。</li>
        </ul>
      ),
    },
    {
      heading: "六、聯絡我們",
      body: <p>配送相關問題請洽：{contactLine}。</p>,
    },
  ],
};
