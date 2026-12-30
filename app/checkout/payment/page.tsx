 "use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

function PaymentForm() {
  const params=useSearchParams(); const orderId=params.get("order")??"";
  const [utr,setUtr]=useState(""); const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent) {
    e.preventDefault();setBusy(true);setMessage("");
    try {
      const r=await fetch("/api/v1/payments/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({orderId,utr})});
      const d=await r.json();if(!r.ok)throw new Error(d.error?.message??d.error??"Submission failed");
      setMessage("Payment proof submitted. It will be reviewed manually; your order is not yet paid.");
    } catch(err) {setMessage(err instanceof Error?err.message:"Unable to submit");}
    finally{setBusy(false);}
  }
  const upi=process.env.NEXT_PUBLIC_UPI_ID;
  return <main className="mx-auto max-w-xl px-5 py-12"><h1 className="text-3xl font-black">UPI payment</h1><div className="panel mt-6 p-6"><p className="text-sm muted">Order: {orderId}</p><div className="my-5 rounded-xl bg-[#21152f] p-4"><p className="text-sm muted">Pay to UPI ID</p><p className="mt-1 break-all text-xl font-bold">{upi||"UPI ID not configured"}</p><p className="mt-2 text-xs muted">{process.env.NEXT_PUBLIC_PAYEE_NAME||"NBAHURTING OFFICIAL"}</p></div><p className="text-xs muted">Only pay to an account confirmed by the store. Payment is manually verified. Never share your UPI PIN or OTP.</p><form onSubmit={submit} className="mt-6 space-y-3"><label className="block text-sm">UPI transaction reference / UTR<input className="field mt-1" value={utr} onChange={e=>setUtr(e.target.value)} minLength={8} maxLength={30} required/></label><button className="btn w-full" disabled={busy||!upi}>{busy?"Submitting...":"Submit payment proof"}</button></form>{message&&<p className="mt-4 text-sm text-violet-200">{message}</p>}</div></main>;
}
export default function PaymentPage(){return <Suspense fallback={<main className="p-10">Loading...</main>}><PaymentForm/></Suspense>}
