import {
    accessSync,
    existsSync,
    globSync,
    readFileSync,
    writeFileSync,
} from 'fs';
import path from 'path';

import { PATH_FOLDER_HARNESS, PATH_FOLDER_RUNS } from './paths.ts';

const FILE_NAMES = {
    runManifest: 'manifest.json',
    stepManifest: 'manifest.json',
};

export default {
    exists: {
        runManifest: (runFolderName: string) => existsSync(path.resolve(PATH_FOLDER_RUNS, runFolderName, FILE_NAMES.runManifest)),
    },

    read: {
        actionPath: (name: string) => {
            const matches = globSync(`**/${name}.ts`, { cwd: PATH_FOLDER_HARNESS, exclude: ['utils'] });
            return matches.length === 1 ? path.resolve(PATH_FOLDER_HARNESS, matches[0]) : undefined;
        },

        runManifest: (runFolderName: string) => JSON.parse(
            readFileSync(path.resolve(PATH_FOLDER_RUNS, runFolderName, FILE_NAMES.runManifest), 'utf-8')
        ) as RunManifest,

        runManifestTemplate: () => JSON.parse(
            readFileSync(path.resolve(PATH_FOLDER_HARNESS, 'run-manifest', 'template-manifest.json'), 'utf-8')
        ) as RunManifest,

        step: (runFolderName: string, stepName: string) => JSON.parse(
            readFileSync(path.resolve(PATH_FOLDER_RUNS, runFolderName, stepName, FILE_NAMES.stepManifest), 'utf-8')
        ) as RunManifestStep,

        stepTemplate: () => JSON.parse(
            readFileSync(path.resolve(PATH_FOLDER_HARNESS, 'run-manifest', 'template-step.json'), 'utf-8')
        ) as RunManifestStep,
    },

    write: {
        runManifest: (runFolderName: string, newContent: RunManifest) =>
            writeFileSync(path.resolve(PATH_FOLDER_RUNS, runFolderName, FILE_NAMES.runManifest), JSON.stringify(newContent, null, 2)),
    },
};