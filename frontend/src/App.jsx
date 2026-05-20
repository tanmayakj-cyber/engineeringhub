import { Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";

function HomePage() {

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex flex-col justify-center items-center px-6">

      <h1 className="text-5xl md:text-7xl font-extrabold text-center mb-6">
        Engineering Resource
        <br />
        Management System
      </h1>

      <p className="text-lg md:text-2xl text-gray-300 text-center max-w-3xl mb-10">
        Upload, manage, and access engineering notes,
        PDFs, assignments, and study materials easily.
      </p>

      <div className="flex gap-6 flex-wrap justify-center">

        <Link
          to="/dashboard"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold transition"
        >
          Explore Resources
        </Link>

        <Link
          to="/upload"
          className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl text-lg font-semibold transition"
        >
          Upload Notes
        </Link>

      </div>

    </div>
  );
}

function App() {

  const token = localStorage.getItem("token");

  const handleLogout = () => {

    localStorage.removeItem("token");

    alert("Logged Out");

    window.location.href = "/login";
  };

  return (

    <div className="bg-gray-900 min-h-screen text-white">

      <nav className="bg-black shadow-lg p-5 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-blue-400">
          ERMS
        </h1>

        <div className="flex gap-6 items-center">

          <Link
            to="/"
            className="hover:text-blue-400"
          >
            Home
          </Link>

          <Link
            to="/dashboard"
            className="hover:text-blue-400"
          >
            Dashboard
          </Link>

          {
            !token && (

              <>
                <Link
                  to="/login"
                  className="hover:text-blue-400"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="hover:text-blue-400"
                >
                  Register
                </Link>
              </>
            )
          }

          <Link
            to="/upload"
            className="hover:text-blue-400"
          >
            Upload
          </Link>

          {
            token && (

              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            )
          }

        </div>

      </nav>

      <Routes>

        <Route path="/" element={<HomePage />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/upload"
          element={<Upload />}
        />

      </Routes>

    </div>
  );
}

export default App;