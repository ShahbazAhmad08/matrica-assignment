import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 text-gray-800 pt-2">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-lg w-full text-center border border-blue-100">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">
          Matrica Internship Portal
        </h1>
        <p className="text-gray-600 mb-8">
          Welcome to the official submission system for your internship
          assignment. You can fill out your details and download your generated
          PDF, or review past submissions.
        </p>

        <div className="flex flex-col gap-4">
          <Link
            to="/form"
            className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            📝 Submit Your Assignment
          </Link>

          <Link
            to="/submissions"
            className="bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            📂 View All Submissions
          </Link>
        </div>
      </div>

      <footer className="mt-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} Matrica Internship System
      </footer>
    </div>
  );
};

export default Home;
