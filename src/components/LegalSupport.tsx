import { useState } from "react";
import { Check, CircleHelp, ShieldCheck, Trash2, X } from "lucide-react";

type Category = "Food" | "Transport" | "Shopping" | "Bills" | "Entertainment" | "Uncategorized";
type Transaction = { id: string; merchant: string; amount: number; time: string; category: Category; confidence: "High" | "Medium" | "Low"; accepted: boolean; source: string };
type Rule = { keyword: string; category: Category; learned: boolean };

export function LegalSupport() {
  const [open, setOpen] = useState(false);
  return <><button onClick={() => setOpen(true)} className="font-semibold text-[#718078] transition hover:text-[#23665d]">Legal &amp; support</button>{open && <div className="fixed inset-0 z-[60] grid place-items-center bg-[#18302b]/35 p-4 backdrop-blur-[2px]" onClick={() => setOpen(false)}><section role="dialog" aria-modal="true" aria-labelledby="legal-title" className="w-full max-w-[520px] rounded-[22px] border border-[#e7ece7] bg-white p-5 shadow-2xl sm:p-7" onClick={e => e.stopPropagation()}><header className="flex items-start justify-between"><div><div className="mb-2 flex items-center gap-2 text-[#347d76]"><ShieldCheck size={17}/><span className="text-[9px] font-bold uppercase tracking-[1.2px]">Project information</span></div><h2 id="legal-title" className="text-[18px] font-bold tracking-[-.4px]">Legal &amp; support</h2></div><button aria-label="Close legal and support" onClick={() => setOpen(false)} className="rounded-lg p-2 text-[#829089] hover:bg-[#f3f5f2]"><X size={17}/></button></header><div className="mt-5 rounded-[14px] bg-[#f6f8f5] p-4"><h3 className="text-[11px] font-bold text-[#344640]">Legal &amp; privacy</h3><p className="mt-2 text-[11px] leading-[1.8] text-[#687771]">AfterSpend is a personal budgeting and , not professional financial advice. All expenses and learned rules stay locally in your browser (localStorage). Do not enter bank passwords or sensitive credentials.</p></div><div className="mt-3 rounded-[14px] border border-[#edf0ec] p-4"><h3 className="flex items-center gap-2 text-[11px] font-bold text-[#344640]"><CircleHelp size={14} className="text-[#347d76]"/> Support</h3><p className="mt-2 text-[10px] text-[#718078]">Project email: <span className="font-semibold text-[#52635c]">[your project email]@gmail.com</span></p><a className="mt-2 inline-block text-[10px] font-bold text-[#347d76] underline decoration-[#bad0c6] underline-offset-2" href="https://github.com/issues" target="_blank" rel="noreferrer">Send feedback via GitHub Issues ↗</a></div><div className="mt-4 border-t border-[#edf0ec] pt-4 text-[10px] font-semibold leading-[1.65] text-[#687771]">AfterSpend— Personal AI Expense Tracker (Educational Project)</div></section></div>}</>;
}

export function ClearLocalData({ setTransactions, setRules, setBudget, onCleared }: { setTransactions: (v: Transaction[]) => void; setRules: (v: Rule[]) => void; setBudget: (v: number) => void; onCleared: () => void }) {
  const [confirm, setConfirm] = useState(false);
  const clear = () => {
    localStorage.removeItem("rupeewise-transactions");
    localStorage.removeItem("rupeewise-rules");
    localStorage.removeItem("rupeewise-budget");
    setTransactions([]);
    setRules([]);
    setBudget(0);
    setConfirm(false);
    onCleared();
  };
  return <><button onClick={() => setConfirm(true)} className="flex items-center gap-1.5 text-[9px] font-semibold text-[#819089] transition hover:text-[#a0524d]"><Trash2 size={11}/> Clear my data</button>{confirm && <div className="fixed inset-0 z-[70] grid place-items-center bg-[#18302b]/35 p-4 backdrop-blur-[2px]" onClick={() => setConfirm(false)}><section role="alertdialog" aria-modal="true" aria-labelledby="clear-data-title" className="w-full max-w-[420px] rounded-[20px] border border-[#e7ece7] bg-white p-5 shadow-2xl sm:p-6" onClick={e => e.stopPropagation()}><h2 id="clear-data-title" className="text-[16px] font-bold text-[#263a34]">Clear saved data?</h2><p className="mt-2 text-[11px] leading-[1.75] text-[#718078]">This will permanently delete your saved expenses, budget settings, and learned rules from this browser. Continue?</p><div className="mt-5 flex justify-end gap-2"><button onClick={() => setConfirm(false)} className="rounded-lg border border-[#e5eae4] px-3.5 py-2 text-[10px] font-bold text-[#62716a] hover:bg-[#f7f8f6]">Cancel</button><button onClick={clear} className="flex items-center gap-1.5 rounded-lg bg-[#a6524e] px-3.5 py-2 text-[10px] font-bold text-white hover:bg-[#914743]"><Check size={12}/> Yes, clear data</button></div></section></div>}</>;
}

export default LegalSupport;
