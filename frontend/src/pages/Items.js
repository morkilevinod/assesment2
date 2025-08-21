import React, {useCallback, useEffect, useState} from 'react';
import {useData} from '../state/DataContext';
import {Link} from 'react-router-dom';

function Items() {
    const {items, fetchItems, totalPages} = useData();
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const pageSize = 5; // items per page

    useEffect(() => {
        let active = true;

        (async () => {
            try {
                setLoading(true);
                await fetchItems(search, page, pageSize);
            } catch (err) {
                if (active) console.error(err);
            } finally {
                if (active) setLoading(false);
            }
        })();

        return () => {
            active = false;
        };
    }, [fetchItems, search]);

    const handleSearch = useCallback((e) => {
        setSearch(e.target.value);
        setPage(1); // reset to first page on new search
    }, []);

    const handlePagination = useCallback(async (pageNumber) => {
        try {
            setLoading(true);
            await fetchItems(search, pageNumber, pageSize);
            setPage(pageNumber)
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    if (loading) return <p className="text-gray-600 text-center py-4">Loading...</p>;

    return (<div className="max-w-2xl mx-auto p-6">
        <div className="mb-6">
            <input
                type="text"
                placeholder="Search items..."
                value={search}
                onChange={handleSearch}
                className="w-full rounded-xl border border-gray-300 px-4 py-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>

        {items.length > 0 ? (<ul className="space-y-3">
            {items.map((item) => (<li
                key={item.id}
                className="p-4 bg-white rounded-xl shadow hover:shadow-md transition"
            >
                <Link
                    to={`/items/${item.id}`}
                    className="text-blue-600 font-medium hover:underline"
                >
                    {item.name}
                </Link>
            </li>))}
        </ul>) : (<p className="text-center text-gray-500">No items found</p>)}

        {totalPages > 1 && (<div className="flex justify-center items-center gap-3 mt-6">
            <button
                onClick={() => handlePagination(Math.max(page - 1, 1))}
                disabled={page === 1}
                className="px-3 py-1 rounded-lg border bg-gray-100 text-gray-700 disabled:opacity-50"
            >
                Prev
            </button>
            <span className="text-gray-600">
            Page {page} of {totalPages}
          </span>
            <button
                onClick={() => handlePagination(Math.min(page + 1, totalPages))}
                disabled={page === totalPages}
                className="px-3 py-1 rounded-lg border bg-gray-100 text-gray-700 disabled:opacity-50"
            >
                Next
            </button>
        </div>)}
    </div>);
}

export default Items;
