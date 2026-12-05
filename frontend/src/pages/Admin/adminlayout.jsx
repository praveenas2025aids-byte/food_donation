
import { Outlet, Link } from "react-router-dom";

function Admin() {
    return (
        <div>
            <h1>Admin Panel</h1>

            <nav>
                <Link to="dashboard">Dashboard</Link>
                <Link to="addfood">Add Food</Link>
                <Link to="managefood">Manage Food</Link>
                <Link to="requests">Manage Requests</Link>
            </nav>

           <Outlet />
            
        </div>
    );
}

export default Admin;
