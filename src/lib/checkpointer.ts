import { PostgresSaver } from "@langchain/langgraph-checkpoint-postgres";
import { SystemMessage } from "@langchain/core/messages";
import { SYSTEM_PROMPT } from "../agents/prompts";
import { workflow } from "../agents/workflow";
import { Checkpoint, Messages } from "@langchain/langgraph";
import prisma from "./prisma";

// Use fromConnString method as per official docs
export const checkpointer = PostgresSaver.fromConnString(
  process.env.DATABASE_URL!
);

export async function initializeCheckpointer(): Promise<void> {
  try {
    console.log("🔧 [CHECKPOINTER] Setting up database tables...");
    await checkpointer.setup();
    console.log("✅ [CHECKPOINTER] Database setup completed");
  } catch (error) {
    console.error("❌ [CHECKPOINTER] Setup failed:", error);
    throw error;
  }
}

export async function getOrCreateThread(
  projectId: string
): Promise<{ threadId: string; checkpointId: string }> {
  try {
    console.log(
      `🔍 [CHECKPOINTER] Looking for existing thread for project: ${projectId}`
    );

    // Check if project already has a thread
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { threadId: true, latestCheckpointId: true },
    });

    if (project?.threadId && project?.latestCheckpointId) {
      console.log(
        `✅ [CHECKPOINTER] Found existing thread: ${project.threadId}`
      );

      // Get the latest checkpoint for this thread
      const config = {
        configurable: {
          thread_id: project.threadId,
          checkpoint_id: project.latestCheckpointId,
        },
      };
      const latestCheckpoint = await checkpointer.getTuple(config);

      if (latestCheckpoint) {
        console.log(
          `📊 [CHECKPOINTER] Latest checkpoint: ${latestCheckpoint.checkpoint.id}`
        );

        // Update project with latest checkpoint ID
        await prisma.project.update({
          where: { id: projectId },
          data: { latestCheckpointId: latestCheckpoint.checkpoint.id },
        });

        return {
          threadId: project.threadId,
          checkpointId: latestCheckpoint.checkpoint.id,
        };
      }
    }

    // Create new thread
    console.log(
      `🆕 [CHECKPOINTER] Creating new thread for project: ${projectId}`
    );

    const threadId = projectId;
    const config = { configurable: { thread_id: threadId } };

    const initialCheckpoint = {
      v: 4,
      id: threadId,
      ts: new Date().toISOString(),
      channel_values: {
        messages: [new SystemMessage(SYSTEM_PROMPT)],
      },
      channel_versions: {},
      versions_seen: {},
    };

    await checkpointer.put(
      config,
      initialCheckpoint,
      {
        source: "input",
        step: -1,
        parents: {},
      },
      {}
    );

    // Update project with thread ID and checkpoint ID
    await prisma.project.update({
      where: { id: projectId },
      data: {
        threadId: threadId,
        latestCheckpointId: threadId,
      },
    });

    console.log(
      `✅ [CHECKPOINTER] New thread created: ${threadId} with checkpoint: ${threadId}`
    );

    return {
      threadId: threadId,
      checkpointId: threadId,
    };
  } catch (error) {
    console.error("❌ [CHECKPOINTER] Error in getOrCreateThread:", error);
    throw error;
  }
}

export async function getChatHistory(
  threadId: string,
  checkpointId: string
): Promise<Messages[]> {
  try {
    console.log(
      `📚 [CHECKPOINTER] Getting chat history for thread: ${threadId} & checkpoint: ${checkpointId}`
    );

    const config = {
      configurable: {
        thread_id: threadId,
        ...(checkpointId && { checkpoint_id: checkpointId }),
      },
    };
    console.log("config in getChatHistory", config);

    // Get the specified checkpoint or latest
    const checkpoint = await checkpointer.getTuple(config);
    console.log("checkpoint in getChatHistory", checkpoint);

    if (checkpoint) {
      console.log(`📊 [CHECKPOINTER] Checkpoint found:`);
      console.log(`   - Checkpoint ID: ${checkpoint.checkpoint.id}`);
      console.log(
        `   - Messages count: ${
          (checkpoint.checkpoint.channel_values?.messages as Messages[])
            ?.length || 0
        }`
      );

      const messages = checkpoint.checkpoint.channel_values
        ?.messages as Messages[];
      if (messages && messages.length > 0) {
        console.log(
          `✅ [CHECKPOINTER] Returning ${messages.length} messages from checkpoint`
        );
        return messages;
      }
    }

    console.log("⚠️ [CHECKPOINTER] No messages found");
    return [];
  } catch (error) {
    console.error("❌ [CHECKPOINTER] Error getting chat history:", error);
    return [];
  }
}

export async function updateLatestCheckpoint(
  threadId: string,
  projectId: string,
  checkpointId: string
): Promise<void> {
  try {
    const last = await fetchLatestCheckpointfromDb(threadId);
    console.log(JSON.stringify(last, null, 2));
    await prisma.project.update({
      where: { id: projectId },
      data: { latestCheckpointId: last.checkpoint_id },
    });
    console.log(
      `💾 [CHECKPOINTER] Updated project ${projectId} with latest checkpoint: ${checkpointId}`
    );
  } catch (error) {
    console.error("❌ [CHECKPOINTER] Error updating latest checkpoint:", error);
  }
}

export const fetchLatestCheckpointfromDb = async (threadId: string) => {
  const latestCheckpoint = await prisma.checkpoints.findMany({
    where: {
      thread_id: threadId,
      parent_checkpoint_id: { not: null },
    },
  });
  console.log("all checkpoints", latestCheckpoint);
  return latestCheckpoint[latestCheckpoint.length - 1];
};
