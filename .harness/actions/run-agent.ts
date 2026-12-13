import { execFileSync } from 'child_process';

import frontmatter from '@harness/frontmatter';

const [runManifest, adapterName] = args.read.scriptArgs(args.parser.RunManifestFromFolder, args.parser.String);
const adapter = args.parser.AI.Adapter(adapterName);

const prompt = await args.read.stdin();

const data = frontmatter.read(prompt);

const adapterSettings = data.adapters?.find(adapter => ['default', adapterName].includes(adapter.name));

if (!adapterSettings) throw new MissingCompatibleAdapterConfigurationError(`Prompt file does not support adapter "${adapterName}"`);

const command = adapter.getCommand(adapterSettings.effort ?? '', adapterSettings.model ?? '', ['.']);

// TODO pass prompt through run data preprocessing to prepare for execution

const response = execFileSync(
    command.vendorBinary,
    command.args.concat(frontmatter.strip(prompt)),
    { encoding: 'utf-8', stdio: ['ignore','pipe','pipe'] },
);
console.log(response);