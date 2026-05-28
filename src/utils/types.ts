export type ServiceResponse<T = void> = Promise<{
    message: string;
    status: number;
    data?: T;
}>;

export type ServiceWithProps<TReturn, TInput> = (input: TInput) => ServiceResponse<TReturn>;
