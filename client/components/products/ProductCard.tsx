import Image from "next/image";

export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    originalPrice?: number;
    discount?: string;
    image: string;
    images?: string[];
    description: string;
    subtitle?: string;
    details?: {
        color: string;
        stone?: string;
        material?: string;
        type: string;
        coating: string;
    };
}

interface ProductCardProps {
    product: Product;
    onClick: (product: Product) => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
    return (
        <div
            onClick={() => onClick(product)}
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col group relative overflow-hidden cursor-pointer hover:shadow-md transition-all active:scale-[0.98] animate-in fade-in zoom-in-95 duration-300"
        >
            {product.discount && (
                <div className="absolute top-2 right-2 z-10 flex flex-col items-center justify-center w-10 h-10 rounded-full shadow-md text-center"
                    style={{ background: "linear-gradient(135deg, #D4A017, #C8870A)" }}>
                    <span className="text-white font-extrabold text-[10px] leading-tight">{product.discount}</span>
                    <span className="text-white font-semibold text-[8px] leading-tight">OFF</span>
                </div>
            )}
            <div className="h-32 bg-gray-50 rounded-lg mb-4 relative overflow-hidden shrink-0">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
            </div>
            <div className="flex flex-col flex-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">{product.category}</p>
                <h3 className="text-xs font-semibold text-[#0B1120] line-clamp-1 mb-2 transition-colors">
                    {product.name}
                </h3>
                <p className="font-sans font-extrabold text-[#0B1120] mt-auto self-end text-sm">₹{product.price}</p>
            </div>
        </div>
    );
}
