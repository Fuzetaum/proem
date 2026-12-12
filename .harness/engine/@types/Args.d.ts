declare namespace Args {
    type ParserFn<T = any> = (val: string) => T;

    type ParsedArgs<T extends readonly ParserFn[]> = {
        -readonly [K in keyof T]: ReturnType<T[K]>;
    };
}