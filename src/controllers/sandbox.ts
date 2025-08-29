import { Request, Response } from "express";
import { sandboxService } from "../services/sandboxService.js";
import {
  SandboxInitRequest,
  SandboxSyncRequest,
  SandboxRestoreRequest,
} from "../types/index.js";

export class SandboxController {
  async initializeSandbox(req: Request, res: Response) {
    try {
      const { projectId }: SandboxInitRequest = req.body;

      if (!projectId) {
        return res.status(400).json({
          success: false,
          error: "Missing required field: projectId",
          message: "Project ID is required",
        });
      }

      const result = await sandboxService.initializeSandbox(projectId);
      return res.json(result);
    } catch (error) {
      console.error("[SandboxController] Initialize error:", error);
      return res.status(500).json({
        success: false,
        error: "Internal server error",
        message: "Failed to initialize sandbox",
      });
    }
  }

  async syncSandbox(req: Request, res: Response) {
    try {
      const { projectId }: SandboxSyncRequest = req.body;

      if (!projectId) {
        return res.status(400).json({
          success: false,
          error: "Missing required field: projectId",
          message: "Project ID is required",
        });
      }

      const result = await sandboxService.syncSandbox(projectId);
      return res.json(result);
    } catch (error) {
      console.error("[SandboxController] Sync error:", error);
      return res.status(500).json({
        success: false,
        error: "Internal server error",
        message: "Failed to sync sandbox",
      });
    }
  }

  async getSandboxStatus(req: Request, res: Response) {
    try {
      const { projectId } = req.params;

      if (!projectId) {
        return res.status(400).json({
          success: false,
          error: "Missing project ID",
          message: "Project ID is required",
        });
      }

      const result = await sandboxService.getSandboxStatus(projectId);
      return res.json(result);
    } catch (error) {
      console.error("[SandboxController] Status error:", error);
      return res.status(500).json({
        success: false,
        error: "Internal server error",
        message: "Failed to get sandbox status",
      });
    }
  }

  async restoreSandbox(req: Request, res: Response) {
    try {
      const { projectId }: SandboxRestoreRequest = req.body;
      console.log("Restore sandbox called");

      if (!projectId) {
        return res.status(400).json({
          success: false,
          error: "Missing required field: projectId",
          message: "Project ID is required",
        });
      }

      const result = await sandboxService.restoreSandbox(projectId);
      return res.json(result);
    } catch (error) {
      console.error("[SandboxController] Restore error:", error);
      return res.status(500).json({
        success: false,
        error: "Internal server error",
        message: "Failed to restore sandbox",
      });
    }
  }

  async getSandboxUrl(req: Request, res: Response) {
    try {
      const { projectId, sandboxId, port }= req.body;
      const result = await sandboxService.getSandboxUrl(projectId, sandboxId, port);
      return res.json(result);
    } catch (error) {
      console.error("[SandboxController] Get URL error:", error);
    }
  }
}

export const sandboxController = new SandboxController();
