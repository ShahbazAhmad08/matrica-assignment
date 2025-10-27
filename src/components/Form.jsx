import React, { useState } from "react";
import axios from "axios";
const API_BASE = import.meta.env.VITE_API_URL;
const Form = () => {
  const [formData, setFormData] = useState({
    FullName: "",
    Email: "",
    Mobile: "",
    Company: "",
    Role: "",
    Address: "",
    City: "",
    State: "",
    PinCode: "",
    Date: new Date().toISOString().slice(0, 10),
    Remarks: "",
  });

  const [loading, setLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setPdfUrl(null);

    try {
      const res = await axios.post(`${API_BASE}/api/submissions`, formData);
      if (res.data.success) {
        setMessage("✅ Form submitted successfully!");
        setPdfUrl(res.data.pdf_url);
        setFormData({
          FullName: "",
          Email: "",
          Mobile: "",
          Company: "",
          Role: "",
          Address: "",
          City: "",
          State: "",
          PinCode: "",
          Date: new Date().toISOString().slice(0, 10),
          Remarks: "",
        });
        console.log(res.data, pdfUrl);
      } else {
        setMessage("❌ Something went wrong!");
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  console.log(pdfUrl);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Matrica Internship Submission Form
        </h1>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {Object.keys(formData)
            .filter((key) => key !== "Date" && key !== "Remarks")
            .map((key) => (
              <div key={key} className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">
                  {key.replace(/([A-Z])/g, " $1")}
                </label>
                <input
                  type="text"
                  name={key}
                  value={formData[key]}
                  onChange={handleChange}
                  required
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
              </div>
            ))}

          {/* Date */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-700 mb-1">
              Date of Submission
            </label>
            <input
              type="date"
              name="Date"
              value={formData.Date}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Remarks */}
          <div className="flex flex-col md:col-span-2">
            <label className="text-sm font-semibold text-gray-700 mb-1">
              Remarks / Notes
            </label>
            <textarea
              name="Remarks"
              value={formData.Remarks}
              onChange={handleChange}
              rows="3"
              placeholder="Enter your remarks..."
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 flex flex-col items-center mt-4">
            <button
              type="submit"
              disabled={loading}
              className={`px-6 py-2 text-white rounded-lg shadow-md transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Generating PDF..." : "Submit & Generate PDF"}
            </button>

            {message && (
              <p className="mt-4 text-center font-medium text-gray-700">
                {message}
              </p>
            )}

            {pdfUrl && (
              <a
                href={pdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-blue-600 font-semibold hover:underline"
              >
                📄 Download Generated PDF
              </a>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
