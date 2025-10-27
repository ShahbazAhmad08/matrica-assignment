import React, { useEffect, useState } from "react";

const SubmissionsList = () => {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/submissions")
      .then((res) => res.json())
      .then((data) => setSubmissions(data))
      .catch((err) => console.error("Error fetching submissions:", err));
  }, []);

  return (
    <div className="p-8">
      {submissions.length === 0 ? (
        <p className="text-gray-600">No submissions found.</p>
      ) : (
        <>
          <h2 className="text-2xl font-semibold mb-6 text-blue-700">
            All Submissions
          </h2>
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Company</th>
                <th className="p-2 border">PDF</th>
                <th className="p-2 border">Date</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((s) => (
                <tr key={s._id}>
                  <td className="p-2 border">{s.full_name}</td>
                  <td className="p-2 border">{s.email}</td>
                  <td className="p-2 border">{s.company}</td>
                  <td className="p-2 border">
                    <a
                      href={`http://localhost:5000${s.pdfUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline"
                    >
                      View PDF
                    </a>
                  </td>
                  <td className="p-2 border">
                    {new Date(s.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default SubmissionsList;
