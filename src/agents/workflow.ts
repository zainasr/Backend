import { ChatOpenAI } from "@langchain/openai";
import {
  StateGraph,
  MessagesAnnotation,
  Annotation,
} from "@langchain/langgraph";
import { AIMessage } from "@langchain/core/messages";
import { checkpointer } from "../lib/checkpointer";
import { SystemMessage } from "@langchain/core/messages";
import { SYSTEM_PROMPT } from "./prompts.js";

const agent_state = Annotation.Root({
  ...MessagesAnnotation.spec,
});

const llm = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0.7,
  openAIApiKey: process.env.OPENAI_API_KEY,
});

const processQuery = async (state: typeof agent_state.State) => {
  try {
    // Check if this is the first message (no previous AI responses)
    const hasSystemMessage = state.messages.some(
      (msg) => msg.getType() === "system"
    );

    let messagesToSend;

    if (!hasSystemMessage) {
      console.log("in workflow adding system message");
      // First time: add system message
      messagesToSend = [new SystemMessage(SYSTEM_PROMPT), ...state.messages];
    } else {
      // Follow-up: use existing messages (system already there)
      messagesToSend = state.messages;
    }

    const response = await llm.invoke(messagesToSend);
    console.log("ai response ", JSON.stringify(response, null, 2));

    return {
      messages: [response],
    };
  } catch (error) {
    console.error("[Workflow] Error processing message:", error);
    return {
      messages: [
        new AIMessage("Sorry, I encountered an error. Please try again."),
      ],
    };
  }
};

export const workflow = new StateGraph(agent_state)
  .addNode("process", processQuery)
  .addEdge("__start__", "process")
  .addEdge("process", "__end__")
  .compile({ checkpointer });
