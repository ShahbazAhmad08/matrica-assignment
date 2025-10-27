import { Link } from "react-router-dom";

export const Navbar = () => (
  <nav className="bg-white shadow-md p-4 flex justify-between items-center">
    <h1 className="text-xl font-bold text-blue-600">Matrica Internship</h1>
    <div className="space-x-4">
      <Link to="/" className="hover:text-blue-600 font-medium">
        Home
      </Link>
      <Link to="/form" className="hover:text-blue-600 font-medium">
        Form
      </Link>
      <Link to="/submissions" className="hover:text-blue-600 font-medium">
        Submissions
      </Link>
    </div>
  </nav>
);
