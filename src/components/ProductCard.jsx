import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { formatPrice } from "../utils/formatPrice.js";

export default function ProductCard({ product, index = 0 }) {
    const { id, name, price, stock, image_url, category_name } = product;

    let stockText = "In stock";
    let dotClass = "bg-green-400";

    if (stock === 0) {
        stockText = "Out of stock";
        dotClass = "bg-red-400";
    } else if (stock <= 5) {
        stockText = `Only ${stock} left`;
        dotClass = "bg-amber-400";
    }

    return (
        <Link
            to={`/products/${id}`}
            style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
            className="group glass card-glow animate-fade-up flex flex-col overflow-hidden rounded-2xl"
        >
            <div
                className="relative flex h-36 items-center justify-center overflow-hidden sm:h-52 md:h-56"
                style={{
                    background:
                        "radial-gradient(circle at 50% 40%, rgba(255,184,0,0.14), transparent 65%)"
                }}
            >
                {category_name && (
                    <span className="glass absolute left-3 top-3 z-10 hidden rounded-full px-3 py-1 text-xs font-semibold text-accent sm:block">
                        {category_name}
                    </span>
                )}

                <span className="glass absolute left-2 top-2 z-10 flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] text-white/90 sm:left-auto sm:right-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
                    <span className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${dotClass}`} />
                    {stockText}
                </span>

                {image_url ? (
                    <img
                        src={image_url}
                        alt={name}
                        loading="lazy"
                        className={`h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-110 sm:p-6 ${
                            stock === 0 ? "opacity-50 grayscale" : ""
                        }`}
                    />
                ) : (
                    <span className="text-sm text-muted">No image</span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-3 sm:p-5">
                <h3 className="truncate text-sm font-bold sm:text-lg" title={name}>
                    {name}
                </h3>

                {category_name && (
                    <p className="mt-0.5 truncate text-xs text-muted sm:hidden">
                        {category_name}
                    </p>
                )}

                <div className="mt-2 flex items-end justify-between sm:mt-4">
                    <div>
                        <p className="hidden text-xs uppercase tracking-wider text-muted sm:block">
                            Price
                        </p>
                        <p className="text-gradient text-base font-extrabold sm:text-xl">
                            {formatPrice(price)}
                        </p>
                    </div>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white transition duration-300 group-hover:border-transparent group-hover:bg-accent group-hover:text-black sm:h-10 sm:w-10">
                        <ArrowUpRight size={16} />
                    </span>
                </div>
            </div>
        </Link>
    );
}