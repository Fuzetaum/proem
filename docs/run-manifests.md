# Run manifests

Agents handoff information to each other through a *run manifest*: a `YAML` file containing all information that allow us to outline a job run's progression step by step. The run manifest centralizes two main different types of information:

1. Run parameters, passed around between agents as needed;
2. Each step executed so far during that run.

The main idea of using such manifests is to allow agents to report all their statuses and progression to files instead of each other, removing the need of reading every single output into context. This greatly reduces token usage from agents (especially when using CLI executables that generate **A LOT** of output) and allow them to do handoffs between themselves more explicitly and less dependent on their own judgement.

**Parameters** are simple key-value pairs, often times calculated once by an agent and relevant to be stored there so other agents in the job can read that same value. **Steps**, on the other hand, define how an agent was created exactly, as well as its execution status and which files it created during its execution and where. For each output file, it also registers a brief summary of that file's relevance.

## Information handoff

Run manifests allow agents to handoff information and execution among themselves without using context tokens to inform each other what happened and statuses. Instead, agents can just read from each other's files, extracting only relevant information. With agents writing all their reports and tools output to files, they do not only save up on their own context and keep accuracy to the best possible, agents are also able to help others keep context usage to the lowest possible while still making their own information available to other agents. But it goes further: an agent inspecting a previous execution has access to not only that previous agent's results, but if needed it can dive deeper into every single output from each one of its actions written to its output files. That way, a subsequent agent can not only have a better grasp of what happened if needed, but also trace most of that agent's steps back to identify what happened exactly and how.

Such handoff is made of two differrent steps:

1. The orchestrating agent updates the run manifest to add a new parameter or create/update a subagent's step status. Subagents have read-only access to the run manifest, so they can open it to read any parameter values they need or inspect previous steps statuses and outputs to review what happened there;
2. Subagents create and maintain their own step's manifest, and write all step data in there. Once they finish and report back, the orchestrating agent knows it can go ahead and read from that step manifest to update its data on the run manifest.