import express from "express";
import cors from "cors";
import { createServer } from "http";
import { sandboxController } from "./controllers/sandbox.js";
import { SocketManager } from "./lib/socket.js";
import { initializeCheckpointer } from "./lib/checkpointer.js";
const app = express();
const httpServer = createServer(app);
// Initialize Socket.IO
const socketManager = new SocketManager(httpServer);
// Middleware
app.use(cors());
app.use(express.json());
// Sandbox routes
app.post("/api/sandbox/init", sandboxController.initializeSandbox);
app.get("/api/sandbox/getUrl", sandboxController.getSandboxUrl);
app.post("/api/sandbox/sync", sandboxController.syncSandbox);
app.get("/api/sandbox/status/:projectId", sandboxController.getSandboxStatus);
app.post("/api/sandbox/restore", sandboxController.restoreSandbox);
// Health check
app.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});
const PORT = process.env.PORT || 8000;
async function startServer() {
    try {
        // Initialize checkpointer before starting server
        await initializeCheckpointer();
        httpServer.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
            console.log(`🔌 Socket.IO server initialized`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=server.js.map