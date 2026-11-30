import type { default as FilesType } from './.harness/utils/files.ts';
import type { default as PathsType } from './.harness/utils/paths.ts';

declare global {
    var files: typeof FilesType;
    var paths: typeof PathsType;

    interface RunManifest {
        parameters: Record<string, string>;
        steps: Array<RunManifestStep>;
    }

    interface RunManifestStep {
        name: string;
        command: string;
        status: "not started" | "running" | "done" | "error";
        output: Array<RunManifestStepOutput>;
    }

    interface RunManifestStepOutput {
        file: string;
        summary: string;
    }
}

export {};