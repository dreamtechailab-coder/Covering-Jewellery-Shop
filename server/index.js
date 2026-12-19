const config = require("./src/config");
const app = require("./src/app");
const prisma = require("./src/prisma");

const server = app.listen(config.port, () => {
    console.log(`Server running on port ${config.port} (${config.env})`);
    console.log(`Health check: http://localhost:${config.port}/health`);
});

const shutdown = async () => {
    server.close();
    await prisma.$disconnect();
    process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
