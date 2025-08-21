function validateItem(req, res, next) {

    const { name, category, price } = req.body;

    // Name regex: 2–50 chars
    const nameRegex = /^[A-Za-z0-9\s\-]{2,50}$/;

    // Available Categories
    const categories = ['electronics','furniture']

    if (typeof name !== "string" || !nameRegex.test(name)) {
        return res.status(400).json({ error: "Invalid 'name'. Must be 2–50 chars." });
    }

    if (typeof category !== "string" || !category.trim()) {
        return res.status(400).json({ error: "Invalid 'category'. Must be a non-empty string." });
    }

    if (!categories.some(p => p === category.toLowerCase())) {
        return res.status(400).json({ error: `Invalid 'category'. Category can be ${categories.toString()}.` });
    }

    if (typeof price !== "number" || price <= 0) {
        return res.status(400).json({ error: "Invalid 'price'. Must be a positive number." });
    }

    next();
}

module.exports = validateItem;