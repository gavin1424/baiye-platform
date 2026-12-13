// 方案公開計費方式：每次收費週期不超過 12 個月（第三方金流審核要求）。
// 方案目錄 API 仍回傳舊的 24 個月契約欄位，前台一律先經過 annualizePlan() 再顯示。
// 要改價格或計費文字，改這個檔案。

type PlanLike = {
  plan_id: string;
  price_minor: number;
  term_months: number;
  trial_months: number;
  activation_fee_minor: number;
  deposit_minor: number;
  first_cycle_balance_minor: number;
  renewal_terms?: string;
  badge?: string;
  features?: string[];
};

export type PlanBilling = {
  /** 主要價格 */
  price_minor: number;
  /** 價格後面的短說明，例如「一次性建置與導入費（含首年 12 個月系統維運）」 */
  price_note: string;
  /** 一次性設備／系統導入費（沒有則為 0） */
  setup_fee_minor: number;
  /** 次年起續約與計費週期說明 */
  renewal_terms: string;
  /** 價格的簡短標籤（方案比較表、按鈕） */
  short_price: string;
};

export const BILLING_CYCLE_NOTE = "單次收費週期皆不超過 12 個月，次年起按年續約，不會未經商家同意自動扣款。";

export const PLAN_BILLING: Record<string, PlanBilling> = {
  baiye_standard_18000_addons: {
    price_minor: 1800000,
    price_note: "一次性網站建置與導入費（含首年 12 個月系統維運）",
    setup_fee_minor: 0,
    renewal_terms: "次年起如選擇續約，按年計費：平台上架 NT$3,000、網域 NT$1,000、後台／網站維持 NT$3,000，合計 NT$7,000／年（12 個月）。",
    short_price: "18k 標準",
  },
  baiye_commerce_ai_45000: {
    price_minor: 5000000,
    price_note: "一次性網站建置與導入費（含首年 12 個月系統維運）",
    setup_fee_minor: 0,
    renewal_terms: "次年起如選擇續約，按年計費（12 個月），年費於續約前由雙方另行確認。",
    short_price: "50k 商城",
  },
  baiye_softpos_24000: {
    price_minor: 1200000,
    price_note: "年費（12 個月）",
    setup_fee_minor: 300000,
    renewal_terms: "前 3 個月系統服務費 NT$0；另收一次性設備／系統導入費 NT$3,000。體驗期滿後按年計費，年費 NT$12,000（12 個月，平均 NT$1,000／月），次年起按年續約。",
    short_price: "12k／年 點餐",
  },
};

export function planBilling(planId: string): PlanBilling | undefined {
  return PLAN_BILLING[planId];
}

/** 把方案目錄的舊欄位換成年繳（≤12 個月）的公開計費方式 */
export function annualizePlan<T extends PlanLike>(plan: T): T {
  const billing = PLAN_BILLING[plan.plan_id];
  if (!billing) return { ...plan, term_months: Math.min(plan.term_months, 12), deposit_minor: 0 };
  const next: T = {
    ...plan,
    price_minor: billing.price_minor,
    term_months: 12,
    activation_fee_minor: billing.setup_fee_minor,
    deposit_minor: 0,
    first_cycle_balance_minor: billing.price_minor,
  };
  if (plan.renewal_terms !== undefined) next.renewal_terms = billing.renewal_terms;
  if (plan.features) next.features = plan.features.map((f) => f.replace(/24 ?個月/g, "12 個月"));
  return next;
}

export const money = (minor: number) => `NT$${Math.round(minor / 100).toLocaleString("zh-TW")}`;

/** 一行說明，例如「百工標準方案：NT$18,000 一次性網站建置與導入費（含首年 12 個月系統維運）」 */
export function planPriceLine(plan: PlanLike, label: string) {
  const billing = PLAN_BILLING[plan.plan_id];
  if (!billing) return `${label}：${money(plan.price_minor)}／${Math.min(plan.term_months, 12)} 個月`;
  const setup = billing.setup_fee_minor ? `，另收一次性設備／系統導入費 ${money(billing.setup_fee_minor)}` : "";
  const trial = plan.trial_months ? `；前 ${plan.trial_months} 個月系統服務費 NT$0` : "";
  return `${label}：${money(billing.price_minor)} ${billing.price_note}${setup}${trial}`;
}
