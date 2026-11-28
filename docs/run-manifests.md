# Run manifests

Agents handoff information to each other through a *run manifest*: a `YAML` file containing all information that allow us to outline a job run's progression step by step. The run manifest centralizes two main different types of information:

1. Run parameters, passed around between agents as needed;
2. Each step executed so far during that run.

The main idea of using such manifests is to allow agents to report all their statuses and progression to files instead of each other, removing the need of reading every single output into context. This greatly reduces token usage from agents (especially when using CLI executables that generate **A LOT** of output) and allow them to do handoffs between themselves more explicitly and less dependent on their own judgement.

**Parameters** are simple key-value pairs, often times calculated once by an agent and relevant to be stored there so other agents in the job can read that same value. **Steps**, on the other hand, define how an agent was created exactly, as well as its execution status and which files it created during its execution and where. For each output file, it also registers a brief summary of that file's relevance.