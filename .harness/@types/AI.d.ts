declare namespace AI {
    type Vendor = 'antigravity' | 'claude' | 'cursor';

    namespace Adapter {
        interface Command {
            base: string;
            effort: Effort;
            model: Model;
            workingDirectoryFlag: string;
        }

        interface Description {
            command: Command;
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
}