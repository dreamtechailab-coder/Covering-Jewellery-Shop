import Link from "next/link";
import { PageHeader } from "@/components/admin/shared";

// Plain string here: values exported from a client module are not usable in a server component.
const panel = "bg-white rounded-[20px] border border-slate-200/70 shadow-[0_6px_24px_rgba(13,24,46,0.06)]";

const IDEAS = [
    { t: "Festive discounts", d: "Run percentage-off campaigns for Diwali, weddings and seasonal sales." },
    { t: "Homepage banners", d: "Swap the hero carousel slides without touching code." },
    { t: "Category promotions", d: "Highlight a collection with a limited-time offer." },
];

export default function OffersPage() {
    return (
        <div className="space-y-6 text-[14px]">
            <PageHeader title="Offers & Banners" subtitle="Promotions and homepage banners for your storefront." />
            <div className={`${panel} px-6 py-12 text-center`}>
                <span className="inline-flex px-4 py-1.5 rounded-full bg-[#FEF7E6] border border-[#E0BA63]/50 text-[13px] font-semibold text-[#A67C22] mb-4">Coming soon</span>
                <h2 className="text-[22px] font-bold text-[#0D182E]">Offer management is on its way</h2>
                <p className="text-[15px] text-[#64748B] mt-2 max-w-lg mx-auto">Offers are not stored in the database yet. Once the backend supports them, you will create and schedule them right here.</p>
                <Link href="/admin/products" className="inline-flex mt-6 h-11 items-center px-5 rounded-xl bg-[#0D182E] text-white text-sm font-semibold border border-[#E0BA63]/40 hover:border-[#E0BA63]">Manage products meanwhile →</Link>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
                {IDEAS.map((i) => (
                    <div key={i.t} className={`${panel} p-5`}>
                        <p className="text-base font-bold text-[#0D182E]">{i.t}</p>
                        <p className="text-sm text-[#64748B] mt-1">{i.d}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
