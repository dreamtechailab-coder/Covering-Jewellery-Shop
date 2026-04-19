const prisma = require("../prisma");

// GET /
const getRoot = (req, res) => {
    res.json({ message: "Covering Shop API is running!" });
};

// GET /health
const getHealth = async (req, res, next) => {
    try {
       const employees = await prisma.$queryRaw`
       SELECT * FROM employees;
       `;
       console.log("Employess data:", employees);
    } catch (error) {
        // the error handler middleware will catch this due to next(error)
        error.statusCode = 500;
        error.message = "Database connection failed: " + error.message;
        next(error);
    }
};

module.exports = {
    getRoot,
    getHealth
};
