import { existsSync, readFileSync, writeFileSync } from 'fs';
import path from 'path';

const FILE_NAMES = {
    runManifest: 'manifest.json',
    stepManifest: 'manifest.json',
};

export default {
    exists: {
        runManifest: (runFolderName: string) => existsSync(path.resolve(paths.runs_folder, runFolderName, FILE_NAMES.runManifest)),

        step: (runFolderName: string, stepName: string) => existsSync(path.resolve(paths.runs_folder, runFolderName, stepName, FILE_NAMES.stepManifest)),
    },

    read: {
        file: (fullPath: string) => readFileSync(path.resolve(paths.harness_folder, '..', fullPath), 'utf-8'),

        runManifest: (runFolderName: string) => JSON.parse(
            readFileSync(path.resolve(paths.runs_folder, runFolderName, FILE_NAMES.runManifest), 'utf-8')
        ) as RunManifest.Data,

        runManifestTemplate: () => JSON.parse(
            readFileSync(path.resolve(paths.harness_folder, 'run-manifest', 'template-manifest.json'), 'utf-8')
        ) as RunManifest.Data,

        step: (runFolderName: string, stepName: string) => JSON.parse(
            readFileSync(path.resolve(paths.runs_folder, runFolderName, stepName, FILE_NAMES.stepManifest), 'utf-8')
        ) as RunManifest.Step.Data,

        stepTemplate: () => JSON.parse(
            readFileSync(path.resolve(paths.harness_folder, 'run-manifest', 'template-step.json'), 'utf-8')
        ) as RunManifest.Step.Data,
    },

    write: {
        runManifest: (runFolderName: string, newContent: RunManifest.Data) =>
            writeFileSync(path.resolve(paths.runs_folder, runFolderName, FILE_NAMES.runManifest), JSON.stringify(newContent, null, 2)),
    },
};