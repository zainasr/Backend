import { Server as HTTPServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import { HumanMessage, AIMessage } from "@langchain/core/messages";
import { workflow } from "../agents/workflow.js";
import prisma from "./prisma.js";

export class SocketManager {
  private io: SocketIOServer;
  private projectSessions = new Map<string, Set<string>>(); // projectId -> socketIds

  constructor(server: HTTPServer) {
    this.io = new SocketIOServer(server, {
      cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:3000",
        methods: ["GET", "POST"],
      },
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    this.io.on("connection", (socket) => {
      console.log("Client connected:", socket.id);

      // Join project room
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

          // Check sandbox readiness
          if (
            !project.ProjectSandbox ||
            project.ProjectSandbox.sandboxStatus !== "READY"
          ) {
            socket.emit("error", {
              message: "Sandbox not ready. Please prepare sandbox first.",
            });
            return;
          }

          socket.join(`project:${projectId}`);
          socket.emit("joined-project", { projectId, status: "ready" });

          // Load chat history
          const chatHistory = await prisma.projectChatMessages.findMany({
            where: { projectId },
            orderBy: { createdAt: "asc" },
          });

          socket.emit("chat-history", chatHistory);
        } catch (error) {
          console.error("[Socket] Error joining project:", error);
          socket.emit("error", { message: "Failed to join project" });
        }
      });

      // Handle new message
      socket.on("send-message", async (data) => {
        try {
          const { message, projectId, userId } = data;

          // 1. Save user message to database
          const userMessage = await prisma.projectChatMessages.create({
            data: {
              projectId,
              message: message as string,
              role: "USER",
              type: "USER_QUERY",
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          });

          // 2. Immediately emit user message to frontend (for instant display)
          this.io.to(`project:${projectId}`).emit("new-message", userMessage);

          // 3. Process with LangGraph workflow (without user_id/project_id in state)
          const workflowResult = await workflow.invoke({
            messages: [new HumanMessage(message)],
          });

          // 4. Extract AI response
          const aiMessage =
            workflowResult.messages[workflowResult.messages.length - 1];
          const aiResponse =
            aiMessage instanceof AIMessage
              ? aiMessage.content.toString()
              : "Sorry, I couldn't generate a response.";

          // 5. Save AI message to database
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

          // 6. Emit AI message to frontend
          this.io
            .to(`project:${projectId}`)
            .emit("new-message", aiMessageRecord);
        } catch (error) {
          console.error("[Socket] Error handling message:", error);
          socket.emit("error", { message: "Failed to process message" });
        }
      });

      // Handle disconnection
      socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);

        // Remove from project sessions
        for (const [projectId, sessions] of this.projectSessions.entries()) {
          if (sessions.has(socket.id)) {
            sessions.delete(socket.id);
            if (sessions.size === 0) {
              this.projectSessions.delete(projectId);
            }
            break;
          }
        }
      });
    });
  }

  public getIO(): SocketIOServer {
    return this.io;
  }
}
