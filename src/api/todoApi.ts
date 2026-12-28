import { jsonApiClient } from "./jsonApiClient"

export const getTodos = async() => {
    const response = await jsonApiClient.get("/todos");
    return response.data;
}