declare namespace AI {
    interface RunnableCommand {
        vendorBinary: string;
        args: string[];
    }

    type Vendor = 'antigravity' | 'claude' | 'grokBuild';

    namespace Adapter {
        interface Command {
            base: string;
            effort?: Effort;
            model?: Model;
            workingDirectoryFlag: string;
        }

        interface Description {
            command: Command;
            getCommand(effort: string, model: string, workingDirectories: string[]): RunnableCommand;
        }

        interface Effort {
            flag: string;
            values: string[];
        }

        interface Model {
            flag: string;
            values: string[];
        }
    }

    namespace Prompt {
        interface Frontmatter {
            name: string;
            description: string;
            adapters?: Adapter[];
        }

        interface Adapter {
            name: string;
            effort?: string;
            model?: string;
        }
    }
}