import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../api/todoApi";
import type { Todo } from "../types/todo";
import { Link } from "react-router";

export default function TodoList() {

    const { data = [], isError } = useQuery<Todo[]>({
        queryFn: () => getTodos(10),
        queryKey: ['todos'], // 캐싱
        staleTime: 1000 * 60
    });

    if (isError) return <div>Error!</div>;

    return (
        <div>
            {data.map((todo) => (
                <div key={todo.id}>
                    <Link to={`/todos/${todo.id}`}>{todo.title}</Link>
                    <br />
                </div>
            ))}
        </div>
    );
}