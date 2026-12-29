import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, type SyntheticEvent } from "react";
import { makeTodo } from "../api/todoApi";
import type { Todo } from "../types/todo";
import { useNavigate } from "react-router";

export default function TodoCreate() {
    const [title, setTitle] = useState<string>('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    };

    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation  = useMutation({
        mutationFn : makeTodo,
        onSuccess : (newTodo) => {
            queryClient.setQueryData(
                ['todos'],
                (oldData: Todo[] = []) => [newTodo, ...oldData ]
            )
            navigate('/todos');
        }
    })
    // const mutation  = useMutation({
    //     mutationFn : makeTodo,
    //     onSuccess : () => {
    //         queryClient.invalidateQueries({
    //             queryKey : ['todos']
    //         })
    //     }
    // })
    const handleSubmit = () => {
        mutation.mutate({
            userId : 1,
            title : title,
            completed : false
        })
    }

    return (
        <>
            <h2>Todo 생성</h2>
            <input 
                type="text" 
                placeholder="할일입력" 
                onChange={(e) => handleChange(e)}
                value={title}/>

            <p>입력 값 : {title}</p>
            <button onClick={handleSubmit}>등록</button>
        </>
    );
}