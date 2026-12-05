
import { Outlet, Link } from "react-router-dom";

function Customer() {
    return (
        <div>
            <h1>Customer Panel</h1>

            <nav>
                <Link to="dashboard">Dashboard</Link>
                <Link to="availablefood">Available Food</Link>
                <Link to="myrequests">My Requests</Link>
                <Link to="profile">Profile</Link>
            </nav>
            <Outlet />
            
        </div>
    );
}

export default Customer;
