import { AgentInputItem, run, Trace, withTrace } from "@openai/agents";
import { createInterface } from "node:readline/promises";
import { mcpServer, rootAgent } from "./root_agent.js";

async function Ask(question: string): Promise<string> {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const answer = await rl.question(question);
  rl.close();
  return answer;
}

async function main() {
  await mcpServer.connect();
  await withTrace("Chat app", async (trace: Trace) => {
    let inputItems: AgentInputItem[] = [
      {
        role: "user",
        content:
          "Introduce yourself and what are your capabilities? also provide sample example for each capability.",
      },
    ];
    const result = await run(rootAgent, inputItems);
    // Streaming example
    // const result = await run(rootAgent, inputItems, { stream: true });
    // result
    //   .toTextStream({ compatibleWithNodeStreams: true })
    //   .pipe(process.stdout);
    // await result.completed;

    console.log(`[${rootAgent.name}] ${result.finalOutput}`);
    inputItems = result.history;

    while (true) {
      const more = await Ask("type 'no' to exit > ");
      if (more.toLowerCase() == "no") {
        console.log("Exiting the addition assistant. Goodbye!");
        break;
      }
      inputItems.push({
        role: "user",
        content: more,
      });
      const nextResult = await run(rootAgent, inputItems);
      // Streaming example
      //   const nextResult = await run(rootAgent, inputItems, { stream: true });

      //   for await (const event of nextResult) {
      //     // these are the raw events from the model
      //     if (event.type === "raw_model_stream_event") {
      //       console.log(`${event.type} %o`, event.data);
      //     }
      //     // agent updated events
      //     if (event.type === "agent_updated_stream_event") {
      //       console.log(`${event.type} %s`, event.agent.name);
      //     }
      //     // Agent SDK specific events
      //     if (event.type === "run_item_stream_event") {
      //       console.log(`${event.type} %o`, event.item);
      //     }
      //   }

      console.log(`[${rootAgent.name}] ${nextResult.finalOutput}`);
      inputItems = nextResult.history;
    }
  });
  await mcpServer.close();
}

main().catch((error) => {
  console.error("Error in main:", error);
  process.exit(1);
});
