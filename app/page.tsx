"use client";

import { useEffect, useState } from "react";

type Student = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  city: string;
};

const API_URL = "http://127.0.0.1:8000/api/students";

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile: "",
    city: "",
  });

  const [editingId, setEditingId] = useState<number | null>(null);

  // Get all students
  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL);
      const result = await response.json();

      setStudents(result.data || []);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update student
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error(result);
        alert("Something went wrong. Check the form values.");
        return;
      }

      alert(editingId ? "Student updated!" : "Student added!");

      setForm({
        first_name: "",
        last_name: "",
        email: "",
        mobile: "",
        city: "",
      });

      setEditingId(null);

      fetchStudents();
    } catch (error) {
      console.error("Error saving student:", error);
      alert("Could not connect to Laravel API.");
    }
  };

  // Edit student
  const handleEdit = (student: Student) => {
    setEditingId(student.id);

    setForm({
      first_name: student.first_name,
      last_name: student.last_name,
      email: student.email,
      mobile: student.mobile,
      city: student.city,
    });
  };

  // Delete student
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        alert("Could not delete student.");
        return;
      }

      alert("Student deleted!");

      fetchStudents();
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);

    setForm({
      first_name: "",
      last_name: "",
      email: "",
      mobile: "",
      city: "",
    });
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-center text-4xl font-bold text-gray-800">
          Student CRUD
        </h1>

        {/* Form */}
        <div className="mb-8 rounded-lg bg-white p-6 shadow">
          <h2 className="mb-5 text-2xl font-semibold text-gray-700">
            {editingId ? "Edit Student" : "Add Student"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              value={form.first_name}
              onChange={handleChange}
              required
              className="rounded border p-3"
            />

            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              value={form.last_name}
              onChange={handleChange}
              required
              className="rounded border p-3"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="rounded border p-3"
            />

            <input
              type="text"
              name="mobile"
              placeholder="Mobile"
              value={form.mobile}
              onChange={handleChange}
              required
              className="rounded border p-3"
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              required
              className="rounded border p-3"
            />

            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                {editingId ? "Update Student" : "Add Student"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded bg-gray-500 px-6 py-3 font-semibold text-white hover:bg-gray-600"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Student List */}
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="mb-5 text-2xl font-semibold text-gray-700">
            Students
          </h2>

          {loading ? (
            <p>Loading students...</p>
          ) : students.length === 0 ? (
            <p className="text-gray-500">
              No students found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-200 text-left">
                    <th className="border p-3">ID</th>
                    <th className="border p-3">Name</th>
                    <th className="border p-3">Email</th>
                    <th className="border p-3">Mobile</th>
                    <th className="border p-3">City</th>
                    <th className="border p-3">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td className="border p-3">
                        {student.id}
                      </td>

                      <td className="border p-3">
                        {student.first_name} {student.last_name}
                      </td>

                      <td className="border p-3">
                        {student.email}
                      </td>

                      <td className="border p-3">
                        {student.mobile}
                      </td>

                      <td className="border p-3">
                        {student.city}
                      </td>

                      <td className="border p-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(student)}
                            className="rounded bg-yellow-500 px-3 py-2 text-white hover:bg-yellow-600"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(student.id)
                            }
                            className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}