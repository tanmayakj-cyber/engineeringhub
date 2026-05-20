import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetchResources();

  }, []);

  const fetchResources = async () => {

    try {

      const response = await API.get("/resources");

      setResources(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const deleteResource = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await API.delete(
        `/resources/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Resource Deleted");

      fetchResources();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");
    }
  };

  const filteredResources = resources.filter((resource) =>

    resource.title.toLowerCase().includes(search.toLowerCase()) ||

    resource.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <input
        type="text"
        placeholder="Search resources..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-lg text-black mb-6"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {
          filteredResources.map((resource) => (

            <div
              key={resource._id}
              className="bg-gray-800 p-4 rounded-lg shadow-lg"
            >

              <h2 className="text-xl font-bold">
                {resource.title}
              </h2>

              <p className="mt-2">
                Subject: {resource.subject}
              </p>

              <p>
                Semester: {resource.semester}
              </p>

              <p>
                Uploaded By: {resource.uploadedBy}
              </p>

              <div className="flex gap-4 mt-4">

                <a
                  href={`http://localhost:3000/${resource.fileUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400"
                >
                  View File
                </a>

                <button
                  onClick={() => deleteResource(resource._id)}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Dashboard;