import { useNavigate } from "react-router";
import { useAuthStore } from "../stores/authStore";

export default function Login() {
    const navigate = useNavigate();
    const login = useAuthStore(state => state.login);
    const handleLogin = () => {
        login("temp-token");
        navigate("/todos", {replace : true});
    }

    return (
        <button onClick={handleLogin}>로그인</button>
    );
}