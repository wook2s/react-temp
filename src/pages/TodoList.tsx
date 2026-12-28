import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../api/todoApi";
import type { Todo } from "../types/todo";

export default function TodoList() {

    const { data = [], isError } = useQuery<Todo[]>({
        queryFn: () => getTodos(10),
        queryKey: ['todos'] // 캐싱
    });

    if (isError) return <div>Error!</div>;

    return (
        <div>
            {data.map((todo) => (
                <div key={todo.id}>
                    {todo.title}
                </div>
            ))}
        </div>
    );
}