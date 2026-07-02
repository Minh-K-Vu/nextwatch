import Link from "next/link"

type PaginationProps = {
    query: string;
    currentPage: number;
    totalPages: number;
}

function createPageHref(query: string, page: number){
    const params = new URLSearchParams();

    params.set("query", query);
    params.set("page", page.toString());
    
    return `/search?${params.toString()}`;
}

export function Pagination({
    query,
    currentPage,
    totalPages
} : PaginationProps) {
    if (totalPages <= 1) {
        return null;
    }

    const hasPreviousPage = currentPage > 1;
    const hasNextPage = currentPage < totalPages;

    return (
        <nav
            aria-label="Search results pagination"
            className="flex items-center justify-between gap-4"
        >   
            {hasPreviousPage ? (
                <Link
                    href={createPageHref(query, currentPage - 1)}
                    className="rounded-lg border border-gray-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-900"
                >
                    ← Previous
                </Link>
            ) : (
                <span className="rounded-lg border border-gray-800 px-4 py-2 text-sm text-gray-600">
                    ← Previous
                </span>
            )}

            <span className="text-sm text-gray-400">
                Page {currentPage} of {totalPages}
            </span>

            {hasNextPage ? (
                 <Link
                    href={createPageHref(query, currentPage - 1)}
                    className="rounded-lg border border-gray-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-900"
                >
                    Next →
                </Link>
            ) : (
                <span className="rounded-lg border border-gray-800 px-4 py-2 text-sm text-gray-600">
                    Next →
                </span>
            )}
        </nav>
    );
}