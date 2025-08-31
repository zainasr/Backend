LangGraph has a built-in persistence layer, implemented through checkpointers. When you compile graph with a checkpointer, the checkpointer saves a checkpoint of the graph state at every super-step. Those checkpoints are saved to a thread, which can be accessed after graph execution. Because threads allow access to graph's state after execution, several powerful capabilities including human-in-the-loop, memory, time travel, and fault-tolerance are all possible. See this how-to guide for an end-to-end example of how to add and use checkpointers with your graph. Below, we'll discuss each of these concepts in more detail.


Threads¶
A thread is a unique ID or thread identifier assigned to each checkpoint saved by a checkpointer. When invoking graph with a checkpointer, you must specify a thread_id as part of the configurable portion of the config:


{"configurable": {"thread_id": "1"}}


Checkpoint is a snapshot of the graph state saved at each super-step and is represented by StateSnapshot object with the following key properties:

config: Config associated with this checkpoint.
metadata: Metadata associated with this checkpoint.
values: Values of the state channels at this point in time.
next A tuple of the node names to execute next in the graph.
tasks: A tuple of PregelTask objects that contain information about next tasks to be executed. If the step was previously attempted, it will include error information. If a graph was interrupted dynamically from within a node, tasks will contain additional data associated with interrupts.


example : 
import { StateGraph, START, END, MemorySaver, Annotation } from "@langchain/langgraph";

const GraphAnnotation = Annotation.Root({
  foo: Annotation<string>
  bar: Annotation<string[]>({
    reducer: (a, b) => [...a, ...b],
    default: () => [],
  })
});

function nodeA(state: typeof GraphAnnotation.State) {
  return { foo: "a", bar: ["a"] };
}

function nodeB(state: typeof GraphAnnotation.State) {
  return { foo: "b", bar: ["b"] };
}

const workflow = new StateGraph(GraphAnnotation);
  .addNode("nodeA", nodeA)
  .addNode("nodeB", nodeB)
  .addEdge(START, "nodeA")
  .addEdge("nodeA", "nodeB")
  .addEdge("nodeB", END);

const checkpointer = new MemorySaver();
const graph = workflow.compile({ checkpointer });

const config = { configurable: { thread_id: "1" } };
await graph.invoke({ foo: "" }, config);

explanantion :
fter we run the graph, we expect to see exactly 4 checkpoints:

empty checkpoint with START as the next node to be executed
checkpoint with the user input {foo: '', bar: []} and nodeA as the next node to be executed
checkpoint with the outputs of nodeA {foo: 'a', bar: ['a']} and nodeB as the next node to be executed
checkpoint with the outputs of nodeB {foo: 'b', bar: ['a', 'b']} and no next nodes to be executed
Note that we bar channel values contain outputs from both nodes as we have a reducer for bar channel.


Get state¶
When interacting with the saved graph state, you must specify a thread identifier. You can view the latest state of the graph by calling await graph.getState(config). This will return a StateSnapshot object that corresponds to the latest checkpoint associated with the thread ID provided in the config or a checkpoint associated with a checkpoint ID for the thread, if provided.


// Get the latest state snapshot
const config = { configurable: { thread_id: "1" } };
const state = await graph.getState(config);

// Get a state snapshot for a specific checkpoint_id
const configWithCheckpoint = { configurable: { thread_id: "1", checkpoint_id: "1ef663ba-28fe-6528-8002-5a559208592c" } };
const stateWithCheckpoint = await graph.getState(configWithCheckpoint);


{
  values: { foo: 'b', bar: ['a', 'b'] },
  next: [],
  config: { configurable: { thread_id: '1', checkpoint_ns: '', checkpoint_id: '1ef663ba-28fe-6528-8002-5a559208592c' } },
  metadata: { source: 'loop', writes: { nodeB: { foo: 'b', bar: ['b'] } }, step: 2 },
  created_at: '2024-08-29T19:19:38.821749+00:00',
  parent_config: { configurable: { thread_id: '1', checkpoint_ns: '', checkpoint_id: '1ef663ba-28f9-6ec4-8001-31981c2c39f8' } },
  tasks: []
}

ou can get the full history of the graph execution for a given thread by calling await graph.getStateHistory(config). This will return a list of StateSnapshot objects associated with the thread ID provided in the config. Importantly, the checkpoints will be ordered chronologically with the most recent checkpoint / StateSnapshot being the first in the list.

const config = { configurable: { thread_id: "1" } };
const history = await graph.getStateHistory(config);


[
  {
    values: { foo: 'b', bar: ['a', 'b'] },
    next: [],
    config: { configurable: { thread_id: '1', checkpoint_ns: '', checkpoint_id: '1ef663ba-28fe-6528-8002-5a559208592c' } },
    metadata: { source: 'loop', writes: { nodeB: { foo: 'b', bar: ['b'] } }, step: 2 },
    created_at: '2024-08-29T19:19:38.821749+00:00',
    parent_config: { configurable: { thread_id: '1', checkpoint_ns: '', checkpoint_id: '1ef663ba-28f9-6ec4-8001-31981c2c39f8' } },
    tasks: [],
  },
  {
    values: { foo: 'a', bar: ['a'] },
    next: ['nodeB'],
    config: { configurable: { thread_id: '1', checkpoint_ns: '', checkpoint_id: '1ef663ba-28f9-6ec4-8001-31981c2c39f8' } },
    metadata: { source: 'loop', writes: { nodeA: { foo: 'a', bar: ['a'] } }, step: 1 },
    created_at: '2024-08-29T19:19:38.819946+00:00',
    parent_config: { configurable: { thread_id: '1', checkpoint_ns: '', checkpoint_id: '1ef663ba-28f4-6b4a-8000-ca575a13d36a' } },
    tasks: [{ id: '6fb7314f-f114-5413-a1f3-d37dfe98ff44', name: 'nodeB', error: null, interrupts: [] }],
  },
  // ... (other checkpoints)
]


Replay¶
It's also possible to play-back a prior graph execution. If we invoking a graph with a thread_id and a checkpoint_id, then we will re-play the graph from a checkpoint that corresponds to the checkpoint_id.

thread_id is simply the ID of a thread. This is always required.
checkpoint_id This identifier refers to a specific checkpoint within a thread.
You must pass these when invoking the graph as part of the configurable portion of the config:


// { configurable: { thread_id: "1" } }  // valid config
// { configurable: { thread_id: "1", checkpoint_id: "0c62ca34-ac19-445d-bbb0-5b4984975b2a" } }  // also valid config

const config = { configurable: { thread_id: "1" } };
await graph.invoke(inputs, config);



Update state¶
In addition to re-playing the graph from specific checkpoints, we can also edit the graph state. We do this using graph.updateState(). This method three different arguments:

config¶
The config should contain thread_id specifying which thread to update. When only the thread_id is passed, we update (or fork) the current state. Optionally, if we include checkpoint_id field, then we fork that selected checkpoint.

values¶
These are the values that will be used to update the state. Note that this update is treated exactly as any update from a node is treated. This means that these values will be passed to the reducer functions, if they are defined for some of the channels in the graph state. This means that updateState does NOT automatically overwrite the channel values for every channel, but only for the channels without reducers. Let's walk through an example.

Let's assume you have defined the state of your graph with the following schema (see full example above):


import { Annotation } from "@langchain/langgraph";

const GraphAnnotation = Annotation.Root({
  foo: Annotation<string>
  bar: Annotation<string[]>({
    reducer: (a, b) => [...a, ...b],
    default: () => [],
  })
});
Let's now assume the current state of the graph is


{ foo: "1", bar: ["a"] }
If you update the state as below:


await graph.updateState(config, { foo: "2", bar: ["b"] });
Then the new state of the graph will be:


{ foo: "2", bar: ["a", "b"] }
The foo key (channel) is completely changed (because there is no reducer specified for that channel, so updateState overwrites it). However, there is a reducer specified for the bar key, and so it appends "b" to the state of bar.

As Node¶
The final argument you can optionally specify when calling updateState is the third positional asNode argument. If you provided it, the update will be applied as if it came from node asNode. If asNode is not provided, it will be set to the last node that updated the state, if not ambiguous. The reason this matters is that the next steps to execute depend on the last node to have given an update, so this can be used to control which node executes next. See this



await checkpointer.put(
      config,
      {
        v: 4,
        id: projectId,
        ts: new Date().toISOString(),
        channel_values: {
          messages: [new SystemMessage(SYSTEM_PROMPT)], // ✅ Include system message
        },
        channel_versions: {
          messages: 1,
        },
        versions_seen: {},
      },
      
    );



thread_id            | 9bac6d0b-f4d5-47db-a396-a6ba45916141
checkpoint_ns        | 
checkpoint_id        | 9bac6d0b-f4d5-47db-a396-a6ba45916141
parent_checkpoint_id | 
type                 | 
checkpoint           | {"v": 4, "id": "9bac6d0b-f4d5-47db-a396-a6ba45916141", "ts": "2025-08-31T10:55:23.183Z", "versions_seen": {}, "channel_versions": {}}
metadata             | {"step": -1, "source": "input", "parents": {}}




[ RECORD 1 ]--------+-----------------------------------------------------------
---------------------------------------------------------------------------------
---------------------------------------------------------------------------------
-------------------------------------------------
thread_id            | 9bac6d0b-f4d5-47db-a396-a6ba45916141
checkpoint_ns        | 
checkpoint_id        | 9bac6d0b-f4d5-47db-a396-a6ba45916141
parent_checkpoint_id | 
type                 | 
checkpoint           | {"v": 4, "id": "9bac6d0b-f4d5-47db-a396-a6ba45916141", "ts
": "2025-08-31T10:55:23.183Z", "versions_seen": {}, "channel_versions": {}}
metadata             | {"step": -1, "source": "input", "parents": {}}
-[ RECORD 2 ]--------+-----------------------------------------------------------
---------------------------------------------------------------------------------
---------------------------------------------------------------------------------
-------------------------------------------------
thread_id            | 9bac6d0b-f4d5-47db-a396-a6ba45916141
checkpoint_ns        | 
checkpoint_id        | 1f08659f-fae4-6df0-8000-cc69f2e974cc
parent_checkpoint_id | 9bac6d0b-f4d5-47db-a396-a6ba45916141
type                 | 
checkpoint           | {"v": 4, "id": "1f08659f-fae4-6df0-8000-cc69f2e974cc", "ts
": "2025-08-31T11:02:34.831Z", "versions_seen": {"__input__": {}}, "channel_versi
ons": {"__start__": 1}}
metadata             | {"step": 0, "source": "input", "parents": {}}

[ RECORD 3 ]--------+-----------------------------------------------------------
---------------------------------------------------------------------------------
----------------------------------------------------------------------------------------------------------------------------------
thread_id            | 9bac6d0b-f4d5-47db-a396-a6ba45916141
checkpoint_ns        | 
checkpoint_id        | 1f08659f-fb07-60d0-8001-f463a41a1a57
parent_checkpoint_id | 1f08659f-fae4-6df0-8000-cc69f2e974cc
type                 | 
checkpoint           | {"v": 4, "id": "1f08659f-fb07-60d0-8001-f463a41a1a57", "ts": "2025-08-31T11:02:34.845Z", "versions_seen": {"__input__": {}, "__start__": {"__start__": 1}}, "channel_versions": {"messages": 2, "__start__": 2, "branch:to:p
rocess": 2}}
metadata             | {"step": 1, "source": "loop", "parents": {}}

[ RECORD 4 ]--------+-----------------------------------------------------------
---------------------------------------------------------------------------------
---------------------------------------------------------------------------------
-------------------------------------------------
thread_id            | 9bac6d0b-f4d5-47db-a396-a6ba45916141
checkpoint_ns        | 
checkpoint_id        | 1f0865a0-0a8b-6380-8002-fb8866a08545
parent_checkpoint_id | 1f08659f-fb07-60d0-8001-f463a41a1a57
type                 | 
checkpoint           | {"v": 4, "id": "1f0865a0-0a8b-6380-8002-fb8866a08545", "ts
": "2025-08-31T11:02:36.472Z", "versions_seen": {"process": {"branch:to:process":
 2}, "__input__": {}, "__start__": {"__start__": 1}}, "channel_versions": {"messa
ges": 3, "__start__": 2, "branch:to:process": 3}}
metadata             | {"step": 2, "source": "loop", "parents": {}}



http://localhost:3000/projects/9bac6d0b-f4d5-47db-a396-a6ba45916141/chat




 const initial_checkpoint = {
      v: 4,
      id: threadId,
      ts: new Date().toISOString(),
      channel_values: {
        messages: [new SystemMessage(SYSTEM_PROMPT)],
      },

      channel_versions: {},
      versions_seen: {},
    };
    try {
      await checkpointer.put(
        config,
        initial_checkpoint,
        {
          source: "input",
          step: -1,
          parents: {},
        },
        {}
      );
      return projectId;