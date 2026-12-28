import { useParams } from "react-router";

export default function TodoDetail() {
    const {id} = useParams<{id: string}>();
    
    return (
        <h1>Todo ID : {id}</h1>
    );
}