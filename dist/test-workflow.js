import { HumanMessage } from "@langchain/core/messages";
import dotenv from "dotenv";
import { workflow } from "./agents/workflow.js";
// Load environment variables
dotenv.config();
async function testWorkflow() {
    try {
        console.log("🧪 Testing LangGraph Workflow...");
        // Test the workflow
        const result = await workflow.invoke({
            messages: [new HumanMessage("Hello! Can you help me with my Next.js project?")]
        });
        console.log("✅ Workflow Result:", result);
        console.log("📝 AI Response:", result.messages[result.messages.length - 1]?.content);
        console.log("🎉 Workflow test successful!");
    }
    catch (error) {
        console.error("❌ Workflow test failed:", error);
    }
}
testWorkflow();
//# sourceMappingURL=test-workflow.js.map