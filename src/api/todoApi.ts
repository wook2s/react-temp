import type { Todo } from "../types/todo";
import { jsonApiClient } from "./jsonApiClient"

export const getTodos = async(limit: number = 10): Promise<Todo[]> => {
    const response = await jsonApiClient.get("/todos", {params : {_limit : limit}});
    return response.data;
}

export const getTodo = async(id: string): Promise<Todo> => {
    const response = await jsonApiClient.get(`/todos/${id}`);
    return response.data;
}

export const makeTodo = async(todo: Omit<Todo, "id">): Promise<Todo>  => {
    const response = await jsonApiClient.post('/todos', todo);
    return response.data;
}