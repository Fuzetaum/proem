import Adapter from './Adapter';

export class GrokBuild extends Adapter {
    readonly command: AI.Adapter.Command = {
        base: 'agent -p',
        effort: { flag: '', values: ['low', 'medium', 'high', 'xhigh'] },
        model: { flag: 'model', values: [] },
        workingDirectoryFlag: 'workspace',
    };

    protected override getEffort(_: string): string[] { return []; }

    protected override getWorkingDirectories(paths: string[]) {
        const trimmedFlag = this.command.workingDirectoryFlag.trim();
        if (trimmedFlag.length === 0) return [];

        if (!paths[0]) return [];
        const trimmedPath = paths[0].trim();
        if (trimmedPath.length === 0) return [];

        return [`--${trimmedFlag}`, `"${trimmedPath}"`];
    };
}

export default GrokBuild;