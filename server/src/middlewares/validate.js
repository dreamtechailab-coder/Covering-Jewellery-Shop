const HttpError = require("../utils/httpError");

// validate(schema, "body" | "query" | "params")
module.exports = (schema, source = "body") => (req, res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
        const details = result.error.issues.map((i) => ({ field: i.path.join("."), message: i.message }));
        return next(new HttpError(400, "Validation failed", details));
    }
    // Express 5: req.query is a getter, so store parsed data separately
    req.valid = { ...(req.valid || {}), [source]: result.data };
    next();
};
