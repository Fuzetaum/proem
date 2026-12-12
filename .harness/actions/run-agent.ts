import { execFileSync } from 'child_process';

import frontmatter from '@harness/frontmatter';

const [runFolder, adapterName] = args.read.scriptArgs(args.parse.runFolder, String);
const adapter = args.parse.ai.adapter(adapterName);

const prompt = await args.read.stdin();

const data = frontmatter.read(prompt);

const adapterSettings = data.adapters?.find(adapter => ['default', adapterName].includes(adapter.name));

if (!adapterSettings) throw new MissingCompatibleAdapterConfigurationError(`Prompt file does not support adapter "${adapterName}"`);

const command = adapter.getCommand(adapterSettings.effort ?? '', adapterSettings.model ?? '', ['.']);
const commandBase = command.split(' ')[0];
const commandArgs = command.split(' ').slice(1).concat(frontmatter.strip(prompt));

const response = execFileSync(commandBase, commandArgs, { encoding: 'utf-8', stdio: ['ignore','pipe','pipe'] });
console.log(response);