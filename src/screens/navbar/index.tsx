import { Link } from "react-router-dom";
import '../../global.css';

export default function NavBar() {
    return (
        <nav className="bg-blue-600 text-white p-4 shadow">
            <div className="container mx-auto flex justify-between">
                <div className="space-x-4">
                    <Link to="/" className="font-bold">Users</Link>
                    <Link to="/users/new">Nuevo Usuario</Link>
                </div>
            </div>
        </nav>
    )
}