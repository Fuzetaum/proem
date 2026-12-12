declare namespace AI {
    type Vendor = 'antigravity' | 'claude' | 'cursor';

    namespace Adapter {
        interface Command {
            base: string;
            effort?: Effort;
            model?: Model;
            workingDirectoryFlag: string;
        }

        interface Description {
            command: Command;
            getCommand(effort: string, model: string, workingDirectories: string[]): string;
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