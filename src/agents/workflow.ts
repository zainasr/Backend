import { ChatOpenAI } from "@langchain/openai";
import {
  StateGraph,
  MessagesAnnotation,
  Annotation,
} from "@langchain/langgraph";
import {
  HumanMessage,
  AIMessage,
  SystemMessage,
} from "@langchain/core/messages";

const agent_state = Annotation.Root({
  ...MessagesAnnotation.spec, // Spread in the messages state
  user_query: Annotation<string>,
  agent_response: Annotation<string>,
});

const llm = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0.7,
  openAIApiKey: process.env.OPENAI_API_KEY,
});

// System prompt for the AI assistant
const SYSTEM_PROMPT = `You are an AI coding assistant helping with a Next.js project. 
Your role is to:
- Help users understand their code
- Suggest improvements and best practices
- Answer questions about Next.js, React, and web development
- Provide clear, actionable advice
- Keep responses concise and helpful

Always be friendly, professional, and focus on practical solutions.`;

// Main workflow node that processes the user message
const processMessage = async (state: typeof agent_state.State) => {
  try {
    // Get the last user message
    const lastMessage = state.messages[state.messages.length - 1];

    if (lastMessage instanceof HumanMessage) {
      const conversationMessages = [
        new SystemMessage(SYSTEM_PROMPT),
        ...state.messages,
      ];
      const response = await llm.invoke(conversationMessages);
      return {
        messages: [response],
        agent_response: response.content,
      };
    }

    return {
      messages: [],
      agent_response: "Sorry, I encountered an error. Please try again.",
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
  .addNode("process", processMessage)
  .addEdge("__start__", "process")
  .addEdge("process", "__end__")
  .compile();
