import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddSchool from "./pages/AddSchool";
import ShowSchools from "./pages/ShowSchools";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="bg-blue-600 text-white p-4 flex justify-between">
          <h1 className="text-xl font-bold">School Directory</h1>
          <div className="flex gap-4">
            <Link to="/" className="hover:underline">Show Schools</Link>
            <Link to="/add" className="hover:underline">Add School</Link>
          </div>
        </nav>

        {/* Routes */}
        <div className="p-6">
          <Routes>
            <Route path="/" element={<ShowSchools />} />
            <Route path="/add" element={<AddSchool />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
