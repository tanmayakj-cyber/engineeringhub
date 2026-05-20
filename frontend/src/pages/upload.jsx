import { useState } from "react";
import API from "../services/api";

function Upload() {

  const [formData, setFormData] = useState({

    title: "",
    description: "",
    subject: "",
    semester: "",
    uploadedBy: "",
    tags: "",

  });

  const [file, setFile] = useState(null);

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {

    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("subject", formData.subject);
      data.append("semester", formData.semester);
      data.append("uploadedBy", formData.uploadedBy);
      data.append("tags", formData.tags);

      data.append("file", file);

      const token = localStorage.getItem("token");

      const response = await API.post(

        "/resources",

        data,

        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        `Resource Added Successfully\nQuality: ${response.data.quality}`
      );

    } catch (error) {

      console.log(error);

      alert("Upload Failed");
    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-900">

      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-10 rounded-2xl shadow-xl w-[450px]"
      >

        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          Upload Resource
        </h1>

        <input
          type="text"
          name="title"
          placeholder="Title"
          onChange={handleChange}
          className="w-full p-3 rounded-lg mb-4 text-black"
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="w-full p-3 rounded-lg mb-4 text-black"
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          onChange={handleChange}
          className="w-full p-3 rounded-lg mb-4 text-black"
        />

        <input
          type="text"
          name="semester"
          placeholder="Semester"
          onChange={handleChange}
          className="w-full p-3 rounded-lg mb-4 text-black"
        />

        <input
          type="text"
          name="uploadedBy"
          placeholder="Uploaded By"
          onChange={handleChange}
          className="w-full p-3 rounded-lg mb-4 text-black"
        />

        <input
          type="text"
          name="tags"
          placeholder="Tags (comma separated)"
          onChange={handleChange}
          className="w-full p-3 rounded-lg mb-4 text-black"
        />

        <input
          type="file"
          onChange={handleFileChange}
          className="w-full bg-white p-2 rounded-lg mb-6"
        />

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg"
        >
          Upload Resource
        </button>

      </form>

    </div>
  );
}

export default Upload;