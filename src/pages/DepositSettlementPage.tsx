import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, CheckCircle, Receipt, ShieldCheck, Wallet } from "@phosphor-icons/react";
import { PublicLayout, SectionHeading } from "../components";

const money = (minor: number) => `NT$${new Intl.NumberFormat("zh-TW", { maximumFractionDigits: 0 }).format(minor / 100)}`;
const bpAmount = (amount: number, bp: number) => Number((BigInt(amount) * BigInt(bp) + 5000n) / 10000n);

const NO_FUNDS_NOTE = "訂金由商家透過自有收款帳號／自有金流直接向消費者收取，創百業智慧鏈（陳靈有限公司）僅提供預約管理、訂金紀錄與月結對帳報表工具，不經手、不代收代付任何商家交易款項。";

export function DepositSettlementPage() {
  const [total, setTotal] = useState("10000");
  const [depositRate, setDepositRate] = useState("30");
  const [processingRate, setProcessingRate] = useState("2.75");
  const estimate = useMemo(() => {
    const order = Math.max(0, Math.round(Number(total || 0) * 100));
    const depositBp = Math.max(0, Math.min(10000, Math.round(Number(depositRate || 0) * 100)));
    const processingBp = Math.max(0, Math.min(10000, Math.round(Number(processingRate || 0) * 100)));
    const deposit = bpAmount(order, depositBp), processing = bpAmount(deposit, processingBp);
    return { order, deposit, processing, balance: Math.max(0, order - deposit) };
  }, [depositRate, processingRate, total]);
  const faqs = [
    ["訂金是付給平台還是商家？", "直接付給商家。消費者透過商家自己的收款帳號或商家自行申請的金流付款，款項不會經過創百業智慧鏈。"],
    ["平台會代收代付或幫商家撥款嗎？", "不會。創百業智慧鏈不經手、不代收代付任何商家交易款項，也不從交易款項中扣款或撥款；平台只提供預約、訂金紀錄與對帳報表工具。"],
    ["這項服務怎麼收費？", "本服務為選配工具，依個別報價以服務費向商家收取，與消費者支付給商家的交易款項完全分開，不按交易金額從款項中抽成。"],
    ["需要先有自己的金流嗎？", "需要。商家須自行申請並完成金流服務商審核，或使用自有收款帳號；平台協助將付款結果串接到預約與訂金紀錄。"],
  ];
  return <PublicLayout>
    <section className="deposit-hero"><div className="container deposit-hero-grid"><div><span className="eyebrow">選配數位營運工具</span><h1>商家自有金流訂金串接與對帳報表</h1><p>串接商家自有的收款帳號或金流，把每筆預約的訂金付款紀錄、尾款與退款整理成月結對帳報表，讓商家自己的帳一目了然。</p><div className="hero-actions"><Link className="btn btn-primary" to="/contact">申請服務評估 <ArrowRight /></Link><Link className="btn btn-outline" to="/contact">聯絡平台</Link></div></div><aside><ShieldCheck weight="duotone"/><strong>平台不經手交易款項</strong><p>{NO_FUNDS_NOTE}</p></aside></div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="服務流程" title="款項直接進商家帳戶，平台只負責紀錄與報表"/><div className="steps-grid">{[
      [Wallet,"消費者付訂金給商家","消費者透過商家自有收款帳號或商家自有金流付款，款項直接進入商家帳戶。"],
      [CheckCircle,"系統記錄訂金","付款結果串接回預約紀錄，訂金是否已付、金額與時間清楚可查。"],
      [Receipt,"產生月結對帳報表","彙整預約、訂金、尾款、退款與商家金流服務商手續費，方便商家自行核對。"],
      [ShieldCheck,"報表鎖定可追溯","鎖定後的報表保存快照與 Hash，後續差異列入下一期調整紀錄。"],
    ].map(([Icon,title,text])=>{const I=Icon as typeof Wallet;return <article className="step-card" key={String(title)}><span className="step-icon"><I weight="duotone"/></span><h3>{String(title)}</h3><p>{String(text)}</p></article>})}</div></div></section>
    <section className="section deposit-offset"><div className="container deposit-offset-grid"><div><span className="eyebrow">金流責任清楚分開</span><h2>收款是商家的，工具是平台的</h2><article><strong>商家</strong><p>以自有收款帳號或自行申請的金流向消費者收取訂金與尾款，並自行負責收款、退款與開立發票。</p></article><article><strong>創百業智慧鏈</strong><p>提供預約管理、訂金紀錄與月結對帳報表工具，不經手、不代收代付任何商家交易款項。</p></article></div><div><h3>對帳報表內容</h3><ul><li>預約與訂金付款紀錄</li><li>尾款與退款紀錄</li><li>商家金流服務商手續費（實際／估算清楚標示）</li><li>差異與下一期調整</li><li>私人 PDF、Excel 相容 CSV 與稽核紀錄</li></ul></div></div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="估算工具" title="訂金與尾款試算" description="協助商家估算訂金、尾款與自有金流手續費；此試算不會建立交易或寫入正式資料。"/><div className="deposit-calculator"><form><label>訂單總額（NT$）<input inputMode="decimal" min="0" value={total} onChange={e=>setTotal(e.target.value)}/></label><label>訂金比例（%）<input inputMode="decimal" min="0" max="100" value={depositRate} onChange={e=>setDepositRate(e.target.value)}/></label><label>商家金流手續費率（%）<input inputMode="decimal" min="0" max="100" value={processingRate} onChange={e=>setProcessingRate(e.target.value)}/></label></form><div className="deposit-results"><Calculator weight="duotone"/><p><span>預估訂金</span><strong>{money(estimate.deposit)}</strong></p><p><span>預估尾款</span><strong>{money(estimate.balance)}</strong></p><p className="deposit-payable"><span>預估商家金流手續費</span><strong>{money(estimate.processing)}</strong></p></div></div><p className="legal-hint">本試算僅供說明。訂金與尾款皆由商家直接向消費者收取，實際手續費依商家自有金流服務商的費率為準。</p></div></section>
    <section className="section section-muted"><div className="container"><SectionHeading title="風險與稅務揭露"/><div className="faq-grid"><article><h3>不代收代付</h3><p>{NO_FUNDS_NOTE}</p></article><article><h3>稅務</h3><p>交易款項由商家直接收取，營業稅與發票由商家依法自行處理；平台報表僅供商家核對參考。</p></article><article><h3>金流與退款</h3><p>退款由商家透過自有金流辦理；報表優先採金流服務商實際費用，未取得時才使用清楚標示的估算值。</p></article></div></div></section>
    <section className="section"><div className="container"><SectionHeading title="常見問題"/><div className="faq-grid">{faqs.map(([q,a])=><article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div><div className="deposit-cta"><h2>先確認商家的收款方式，再決定是否啟用</h2><p>平台會依商家自有金流與預約流程進行串接評估。</p><Link className="btn btn-primary" to="/contact">申請服務評估</Link></div></div></section>
  </PublicLayout>;
}

export function MerchantSettlementsUnavailablePage() {
  return <main className="route-loading"><ShieldCheck size={40} weight="duotone"/><h1>商家月結對帳尚未開放</h1><p>此頁需要正式 server-side Merchant Session。現階段不接受 LocalStorage 或網址參數授權。</p><Link className="btn btn-primary" to="/contact">聯絡平台</Link></main>;
}
