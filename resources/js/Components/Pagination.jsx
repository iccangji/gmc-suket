import { Link } from "@inertiajs/react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

export default function Pagination({ current_page, last_page }) {
    const delta = 2;
    const pages = [];

    for (let i = 1; i <= last_page; i++) {
        if (
            i === 1 ||
            i === last_page ||
            (i >= current_page - delta && i <= current_page + delta)
        ) {
            pages.push(i);
        }
    }

    const pagesWithDots = [];
    let last = 0;

    for (let p of pages) {
        if (p - last > 1) {
            pagesWithDots.push("...");
        }
        pagesWithDots.push(p);
        last = p;
    }

    return (
        <div className="flex items-center gap-1 mt-4">
            {/* Previous */}
            <Link
                href={current_page > 1 ? `?page=${current_page - 1}` : "#"}
                className="px-2 py-1 rounded border hover:bg-gray-200"
            >
                <ChevronLeftIcon className="w-4 h-4 my-1" />
            </Link>

            {/* Numbered pages */}
            {pagesWithDots.map((p, i) =>
                p === "..." ? (
                    <span key={i} className="px-3 py-1 text-gray-400">
                        ...
                    </span>
                ) : (
                    <Link
                        key={i}
                        href={`?page=${p}`}
                        className={
                            "px-3 py-1 rounded border " +
                            (p === current_page
                                ? "bg-blue-600 text-white"
                                : "hover:bg-gray-200")
                        }
                    >
                        {p}
                    </Link>
                )
            )}

            {/* Next */}
            <Link
                href={current_page < last_page ? `?page=${current_page + 1}` : "#"}
                className="px-2 py-1 rounded border hover:bg-gray-200"
            >
                <ChevronRightIcon className="w-4 h-4 my-1" />
            </Link>
        </div>
    );
}
