import { BrowserRouter, Route, Routes } from "react-router";
import Login from "../pages/Login";
import TodoList from "../pages/TodoList";
import TodoDetail from "../pages/TodoDetail";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import TodoCreate from "../pages/TodoCreate";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* 로그인은 단일 페이지 */}
                <Route path="/login" element={<Login />} />

                {/* 나머지는 레이아웃 조합 */}
                <Route element={<ProtectedRoute/>}>
                    <Route element={<MainLayout />}>
                        <Route path="/todos" element={<TodoList />} />
                        <Route path="/todos/:id" element={<TodoDetail />} />
                        <Route path="/todos/create" element={<TodoCreate />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}