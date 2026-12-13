declare namespace Args {
    interface Module {
        read: Record<string, any>;
        parser: Parser.Shape;
    }

    namespace Parser {
        interface Required<T> {
            (val?: string, ...args: string[]): T;
        }

        interface Optional<T> {
            (val?: string, ...args: string[]): T | undefined;
        }

        interface Shape {
            AI: {
                Adapter: Required<AI.Adapter.Description>;
            };
            Number: Required<number>;
            Optional: {
                String: Optional<string>;
            };
            RunFolder: Required<string>;
            RunManifestFromFolder: Required<RunManifest.Data>;
            StepName: Required<string>;
            String: Required<string>;
        }
    }

    type ParserFn<T = unknown> = Parser.Required<T> | Parser.Optional<T>;

    type ParsedArgs<P extends readonly ParserFn<unknown>[]> = {
        -readonly [K in keyof P]: P[K] extends ParserFn<infer T> ? T : never;
    };
}