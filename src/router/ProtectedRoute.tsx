import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../stores/authStore";

export default function ProtectedRoute() {
    const isLogin = useAuthStore(state => state.isLogin);
    if(!isLogin) {
        return <Navigate to="/login" replace/>
    }
    return <Outlet/>
}