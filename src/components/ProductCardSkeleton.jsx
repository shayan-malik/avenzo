export default function ProductCardSkeleton() {
    return (
        <div className="glass overflow-hidden rounded-2xl">
            <div className="skeleton h-36 sm:h-52 md:h-56" />

            <div className="space-y-2 p-3 sm:space-y-3 sm:p-5">
                <div className="skeleton h-4 w-3/4 rounded sm:h-5" />
                <div className="skeleton h-3 w-1/3 rounded sm:hidden" />

                <div className="flex items-end justify-between pt-2 sm:pt-3">
                    <div className="skeleton h-5 w-16 rounded sm:h-6 sm:w-24" />
                    <div className="skeleton h-8 w-8 rounded-full sm:h-10 sm:w-10" />
                </div>
            </div>
        </div>
    );
}