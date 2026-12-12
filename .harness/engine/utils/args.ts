import { parseArgs } from 'util';

import vendors from '@harness/ai-adapters';

const { positionals } = parseArgs({ allowPositionals: true });
const actionName = positionals[0];
const scriptArgs = positionals.slice(1);

export default {
    read: {
        actionName<T = string>(): T { return actionName as T; },

        stdin: async (): Promise<string> => {
            if(process.stdin.isTTY) throw new InvalidStdinModeError('Stdin TTY mode is not allowed');

            const chunks: Buffer[] = [];
            for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk));
            return Buffer.concat(chunks).toString('utf-8');
        },

        scriptArgs<T extends readonly Args.ParserFn[]>(...parsers: T): Args.ParsedArgs<T> {
            if (scriptArgs.length !== parsers.length) throw new InvalidArgError('args and parser counts do not match');
            return parsers.map((parser, index) => parser(scriptArgs[index])) as Args.ParsedArgs<T>;
        },
    },
    parse: {
        ai: {
            adapter: (val: string): AI.Adapter.Description => {
                if (!vendors[val as AI.Vendor]) throw new InvalidArgError(`Value "${val}" is not a supported AI vendor`);
                return vendors[val as AI.Vendor];
            },
        },

        number: (val: string): number => {
            const num = Number(val);
            if (val.trim() === '' || Number.isNaN(num))
                throw new InvalidArgError(`Value "${val}" is not a valid number`);
            return num;
        },

        runFolder: (val: string): RunManifest.Data => {
            if (!val || val.trim() === '') throw new InvalidArgError(`Arg is somehow empty`);
            if (!files.exists.runManifest(val)) throw new InvalidArgError(`Arg "${val}" is not a valid run folder`);
            return files.read.runManifest(val);
        },
    },
};