import { Server as SocketIOServer } from "socket.io";
import { HumanMessage, AIMessage } from "@langchain/core/messages";
import { workflow } from "../agents/workflow";
import prisma from "./prisma";
import { getChatHistory, getOrCreateThread, updateLatestCheckpoint, } from "./checkpointer.js";
export class SocketManager {
    io;
    constructor(server) {
        this.io = new SocketIOServer(server, {
            cors: {
                origin: process.env.FRONTEND_URL || "http://localhost:3000",
                methods: ["GET", "POST"],
            },
        });
        this.setupEventHandlers();
    }
    setupEventHandlers() {
        this.io.on("connection", (socket) => {
            console.log("Client connected:", socket.id);
            socket.on("join-project", async (data) => {
                try {
                    const { projectId, userId } = data;
                    const project = await prisma.project.findFirst({
                        where: { id: projectId, userId },
                        include: { ProjectSandbox: true },
                    });
                    if (!project) {
                        socket.emit("error", {
                            message: "Project not found or access denied",
                        });
                        return;
                    }
                    // if (
                    //   !project.ProjectSandbox ||
                    //   project.ProjectSandbox.sandboxStatus !== "READY"
                    // ) {
                    //   socket.emit("error", {
                    //     message: "Sandbox not ready. Please prepare sandbox first.",
                    //   });
                    //   return;
                    // }
                    // Get or create thread for this project
                    const { threadId, checkpointId } = await getOrCreateThread(projectId);
                    socket.join(`project:${projectId}`);
                    socket.emit("joined-project", { projectId, status: "ready" });
                    // Load chat history from checkpointer (persistent memory)
                    const chatHistory = await getChatHistory(threadId, checkpointId);
                    console.log("chatHistory", chatHistory);
                    if (chatHistory.length > 0) {
                        // Convert LangGraph messages to our format
                        const formattedHistory = chatHistory.map((msg) => ({
                            id: msg.id || `msg_${Date.now()}_${Math.random()}`,
                            message: msg.content,
                            role: msg._getType() === "human" ? "USER" : "ASSISTANT",
                            type: msg._getType() === "human"
                                ? "USER_QUERY"
                                : "ASSISTANT_RESPONSE",
                            projectId,
                            createdAt: new Date(),
                            updatedAt: new Date(),
                        }));
                        socket.emit("chat-history", formattedHistory);
                    }
                    else {
                    }
                }
                catch (error) {
                    console.error("[Socket] Error joining project:", error);
                    socket.emit("error", { message: "Failed to join project" });
                }
            });
            socket.on("send-message", async (data) => {
                try {
                    const { message, projectId } = data;
                    const project = await prisma.project.findUnique({
                        where: { id: projectId },
                        select: { threadId: true, latestCheckpointId: true },
                    });
                    if (!project?.threadId || !project?.latestCheckpointId) {
                        socket.emit("error", { message: "Project thread not found" });
                        return;
                    }
                    // 1. Save user message to database (for backup)
                    const userMessage = await prisma.projectChatMessages.create({
                        data: {
                            projectId,
                            message: message,
                            role: "USER",
                            type: "USER_QUERY",
                            createdAt: new Date(),
                            updatedAt: new Date(),
                        },
                    });
                    // 2. Emit user message immediately
                    this.io.to(`project:${projectId}`).emit("new-message", userMessage);
                    // 3. Process with LangGraph workflow (with persistent state)
                    // Add timeout for workflow processing
                    const workflowResult = await Promise.race([
                        workflow.invoke({ messages: [new HumanMessage(message)] }, {
                            configurable: {
                                thread_id: project.threadId,
                                checkpoint_id: project.latestCheckpointId, // ← ADD THIS!
                            },
                        }),
                        new Promise((_, reject) => setTimeout(() => reject(new Error("Workflow timeout")), 100000)),
                    ]);
                    // 4. Extract AI response
                    const aiMessage = workflowResult.messages[workflowResult.messages.length - 1];
                    const aiResponse = aiMessage instanceof AIMessage
                        ? aiMessage.content.toString()
                        : "Sorry, I couldn't generate a response.";
                    // 5. Save AI message to database (for backup)
                    const aiMessageRecord = await prisma.projectChatMessages.create({
                        data: {
                            projectId,
                            message: aiResponse,
                            role: "ASSISTANT",
                            type: "ASSISTANT_RESPONSE",
                            createdAt: new Date(),
                            updatedAt: new Date(),
                        },
                    });
                    // 6. Update latest checkpoint ID (CRITICAL MISSING STEP!)
                    if (workflowResult.config?.configurable?.checkpoint_id) {
                        await updateLatestCheckpoint(projectId, workflowResult.config.configurable.checkpoint_id);
                        console.log(`💾 [SOCKET] Updated latest checkpoint: ${workflowResult.config.configurable.checkpoint_id}`);
                    }
                    else {
                        console.warn("⚠️ [SOCKET] No checkpoint ID in workflow result");
                    }
                    // 7. Emit AI message to frontend
                    this.io
                        .to(`project:${projectId}`)
                        .emit("new-message", aiMessageRecord);
                }
                catch (error) {
                    console.error("[Socket] Error handling message:", error);
                    socket.emit("error", { message: "Failed to process message" });
                }
            });
            socket.on("disconnect", () => {
                console.log("Client disconnected:", socket.id);
            });
        });
    }
    getIO() {
        return this.io;
    }
}
//# sourceMappingURL=socket.js.map