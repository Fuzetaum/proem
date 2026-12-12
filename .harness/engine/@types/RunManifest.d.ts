declare namespace RunManifest {
    interface Data {
        parameters: Record<string, string>;
        steps: Array<Step.Data>;
    }

    namespace Step {
        interface Data {
            name: string;
            command: string;
            status: "not started" | "running" | "done" | "error";
            output: Array<Output>;
        }

        interface Output {
            file: string;
            summary: string;
        }
    }
}