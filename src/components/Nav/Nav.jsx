import { Link } from 'react-router-dom';

const Nav = () => {
  return (
    <div>
      <nav className="flex space-x-4 text-sm text-gray-600 bg-blue-800 p-4 text-yellow-100 rounded-md">
     <Link to="/" className="hover:text-gray-900">Home</Link>
        <Link to="/login" className="hover:text-gray-900">Login</Link>
                <Link to="/employee" className="hover:text-gray-900">Employee Policy</Link>
                        <Link to="/HR" className="hover:text-gray-900">HR Policy</Link>

      </nav>
    </div>
  );
}

export default Nav;