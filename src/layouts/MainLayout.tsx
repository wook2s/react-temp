import { Link, Outlet } from "react-router";

export default function MainLayout() {
    return (
        <div>
            <header>
                <h2>TodoApp Header</h2>
                <nav>
                    <Link to="/todos">Todo List</Link><br/>
                    <Link to="/todos/create">Make todo</Link><br/>
                    <Link to="/login">Login</Link>
                </nav>
            </header>
            <main style={{marginTop : '20px'}}>
                <Outlet/>
            </main>
        </div>
    );
}