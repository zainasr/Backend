export interface SandboxInitRequest {
  projectId: string;
  userId: string;
}

export interface SandboxInitResponse {
  success: boolean;
  sandboxId: string;
  sandboxUrl: string;
  status: "READY" | "PREPARING" | "ERROR";
  message: string;
  data: {
    isInitialSync: boolean;
    restoredFromVersion: number | undefined;
  };
}

export interface ChatMessage {
  id: string;
  content: string;
  role: "USER" | "ASSISTANT";
  projectId: string;
  timestamp: Date;
}

export interface SocketData {
  projectId?: string;
  sandboxId?: string;
  userId?: string;
}

export interface ProjectContext {
  id: string;
  name: string;
  sandboxId?: string;
  sandboxStatus?: string;
}

export type SandboxStatus = "NEED_SETUP" | "READY" | "EXPIRED" | "ERROR";

export interface SandboxSyncRequest {
  projectId: string;
}

export interface SandboxRestoreRequest {
  projectId: string;
}

export interface SandboxStatusResponse {
  success: boolean;
  sandboxId: string;
  sandboxUrl: string;
  status: "READY" | "EXPIRED" | "ERROR" | "NEED_SETUP";
  message: string;
  data: {
    expiresAt: string;
    isInitialSync: boolean;
    restoredFromVersion?: number;
    savedVersion?: number;
  };
}

export interface SandboxSyncResponse {
  success: boolean;
  sandboxId: string;
  sandboxUrl: string;
  status: "READY" | "ERROR";
  message: string;
  data: {
    isInitialSync: boolean;
    savedVersion: number;
    s3Path: string;
  };
}

export interface SandboxRestoreResponse {
  success: boolean;
  sandboxId: string;
  sandboxUrl: string;
  status: "READY" | "ERROR";
  message: string;
  data: {
    isInitialSync: boolean;
    restoredFromVersion: number;
    s3Path: string;
  };
}
