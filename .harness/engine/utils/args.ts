import { parseArgs } from 'util';

import vendors from '@harness/ai-adapters';

import { InvalidArgError } from './errors';
import paths from './paths';

const HARNESS_ACTION_NAMES = paths.actions();
const PARSER_DEPENDENCIES_MAP: Record<string, string[]> = {
    StepName: ['RunFolder', 'RunManifestFromFolder'],
};

const { positionals } = parseArgs({ allowPositionals: true });
const actionName = positionals[0];
if (!HARNESS_ACTION_NAMES.includes(actionName)) throw new InvalidArgError(`Action name "${actionName}" is not supported`);

const scriptArgs = positionals.slice(1);

export default {
    read: {
        actionName: (): string => actionName,

        stdin: async (): Promise<string> => {
            if(process.stdin.isTTY) throw new InvalidStdinModeError('Stdin TTY mode is not allowed');

            const chunks: Buffer[] = [];
            for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk));
            return Buffer.concat(chunks).toString('utf-8');
        },

        scriptArgs: <P extends readonly Args.ParserFn[]>(...parsers: P): Args.ParsedArgs<P> => {
            const args = Array.from({ length: parsers.length }, (_, index) => scriptArgs[index]);
            console.log(args);
            return parsers.reduce((parsedArgs: unknown[], parser, index) => {
                const varargs: string[] = [];
                PARSER_DEPENDENCIES_MAP[parser.name]?.forEach(dependency => {
                    const dependencyIndex = parsers.findIndex(p => p.name === dependency);
                    if (dependencyIndex !== -1) varargs.push(args[dependencyIndex].trim());
                });

                return [...parsedArgs, parser(args[index], ...varargs)];
            }, []) as Args.ParsedArgs<P>;

            //const parserMap = parsers.map((parser, index) => ({ [parser.name]: parser(args[index]) }));

            //return parsers.map((parser, index) => parser(args[index])) as Args.ParsedArgs<P>;
        },
    },
    parser: {
        AI: {
            Adapter: (val) => {
                if (!val || val.trim() === '') throw new InvalidArgError('Arg is somehow empty');
                if (!vendors[val as AI.Vendor]) throw new InvalidArgError(`Value "${val}" is not a supported AI vendor`);
                return vendors[val as AI.Vendor];
            },
        },

        Number: (val) => {
            const num = Number(val);
            if (!val || val.trim() === '' || Number.isNaN(num))
                throw new InvalidArgError(`Value "${val}" is not a valid number`);
            return num;
        },

        Optional: {
            String: (val) => {
                if (val === undefined) return undefined;
                return String(val);
            },
        },

        RunFolder: (val?: string): string => {
            if (!val || val.trim() === '') throw new InvalidArgError('Arg is somehow empty');
            if (!files.exists.runManifest(val)) throw new InvalidArgError(`Arg "${val}" is not a valid run folder`);
            return val;
        },

        RunManifestFromFolder: (val?: string): RunManifest.Data => {
            if (!val || val.trim() === '') throw new InvalidArgError('Arg is somehow empty');
            if (!files.exists.runManifest(val)) throw new InvalidArgError(`Arg "${val}" is not a valid run folder`);
            return files.read.runManifest(val);
        },

        StepName: (val, runFolder): string => {
            if (!val || val.trim() === '') throw new InvalidArgError('Arg is somehow empty');
            if (!runFolder || runFolder.trim() === '') throw new InvalidArgError('Run folder name is empty');
            if (!files.exists.step(runFolder, val)) throw new InvalidArgError(`Arg "${val}" is not a step from run "${runFolder}"`);
            return val;
        },

        String: (val) => {
            if (!val || val.trim() === '') throw new InvalidArgError('Arg is somehow empty');
            return val.trim();
        },
    },
} satisfies Args.Module;