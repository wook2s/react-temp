import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { getTodo } from "../api/todoApi";

export default function TodoDetail() {
    const { id } = useParams<{ id: string }>();
    const {data, isLoading, isError} = useQuery({
        queryKey : ['todo', id],
        queryFn : () => getTodo(id!)
    });
    if (isError) return <div>Error!</div>;

    return (
        <>
            <h2>Todo Detail</h2>
            <p>ID : {data?.id ?? ''}</p>
            <p>TITLE : {data?.title ?? ''}</p>
            <p>Completed : {data?.completed ? '완료' : '미완료'}</p>
        </>
    );
}