import QRCode from "qrcode";
import cfg from "@/content/donate.json";

export type PayOption = { label: string; link: string; qr: string };
export type Pay = { id: string; name: string; options: PayOption[] };

/** The UPI details from content/donate.json, or null while no account is set. A wrong ID stops the build. */
export async function pay(): Promise<Pay | null> {
  const id = cfg.upiId.trim(), name = cfg.payeeName.trim();
  if (!id) return null;
  if (!/^[a-zA-Z0-9._-]{2,256}@[a-zA-Z][a-zA-Z0-9]{1,63}$/.test(id)) throw new Error("content/donate.json: upiId must look like name@bank");
  if (!name) throw new Error("content/donate.json: payeeName is missing");
  const option = async (label: string, amount?: number): Promise<PayOption> => {
    const link = `upi://pay?pa=${id}&pn=${encodeURIComponent(name)}&cu=INR&tn=${encodeURIComponent("Support Dmon OS")}${amount ? `&am=${amount}.00` : ""}`;
    return { label, link, qr: await QRCode.toString(link, { type: "svg", margin: 2, errorCorrectionLevel: "M" }) };
  };
  return { id, name, options: [await option("Any amount"), ...await Promise.all(cfg.amounts.map((a) => option(`₹${a.toLocaleString("en-IN")}`, a)))] };
}
