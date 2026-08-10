const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {
    const header = req.get("Authorization") || "";
    const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";

    if (!token) {
        return res.status(401).json({ message: "Authorization token is required." });
    }

    const secret = process.env.JWT_SECRET || "";
    if (secret.length < 32) {
        console.error("JWT_SECRET must contain at least 32 characters.");
        return res.status(503).json({ message: "Review service authentication is not configured." });
    }

    try {
        const claims = jwt.verify(token, secret, { algorithms: ["HS256"] });
        const userId = Number(claims.userId);

        if (!Number.isInteger(userId) || userId <= 0) {
            throw new Error("JWT userId claim is invalid");
        }

        req.user = { userId, email: claims.sub, role: claims.role };
        return next();
    } catch (_error) {
        return res.status(401).json({ message: "Invalid or expired authentication token." });
    }
}

module.exports = authenticate;
