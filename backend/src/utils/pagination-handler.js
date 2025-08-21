function handlePagination(array, page , limit , query) {
    const filtered = query
        ? array.filter(item => item.name.toLowerCase().includes(query.toLowerCase()))
        : array;

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    return {
        page,
        limit,
        totalItems: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
        query,
        data: filtered.slice(startIndex, endIndex),
    };
}

module.exports = handlePagination;