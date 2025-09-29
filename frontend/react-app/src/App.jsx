// src/App.jsx

/*
import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [borrows, setBorrows] = useState([]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [editBookId, setEditBookId] = useState(null);

  const [studentName, setStudentName] = useState("");
  const [editStudentId, setEditStudentId] = useState(null);

  const [studentId, setStudentId] = useState("");
  const [bookId, setBookId] = useState("");

  // Fetch data
  useEffect(() => {
    fetchBooks();
    fetchStudents();
    fetchBorrows();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/books/");
    setBooks(res.data);
  };

  const fetchStudents = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/students/");
    setStudents(res.data);
  };

  const fetchBorrows = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/borrowrecords/");
    setBorrows(res.data);
  };

  // Books CRUD
  const saveBook = async (e) => {
    e.preventDefault();
    if (editBookId) {
      await axios.put(`http://127.0.0.1:8000/api/books/${editBookId}/`, { title, author });
      setEditBookId(null);
    } else {
      await axios.post("http://127.0.0.1:8000/api/books/", { title, author });
    }
    setTitle("");
    setAuthor("");
    fetchBooks();
  };

  const editBook = (book) => {
    setTitle(book.title);
    setAuthor(book.author);
    setEditBookId(book.id);
  };

  const deleteBook = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/books/${id}/`);
    fetchBooks();
  };

  // Students CRUD
  const saveStudent = async (e) => {
    e.preventDefault();
    if (editStudentId) {
      await axios.put(`http://127.0.0.1:8000/api/students/${editStudentId}/`, { name: studentName });
      setEditStudentId(null);
    } else {
      await axios.post("http://127.0.0.1:8000/api/students/", { name: studentName });
    }
    setStudentName("");
    fetchStudents();
  };

  const editStudent = (student) => {
    setStudentName(student.name);
    setEditStudentId(student.id);
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/students/${id}/`);
    fetchStudents();
  };

  // Borrow / Issue Book
  const borrowBook = async (e) => {
    e.preventDefault();
    await axios.post("http://127.0.0.1:8000/api/borrowrecords/", {
      student: studentId,
      book: bookId,
    });
    setStudentId("");
    setBookId("");
    fetchBorrows();
    fetchBooks(); // update available copies
  };

  // Return Book
  const handleReturn = async (borrowId) => {
    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    try {
      await axios.post(
        `http://127.0.0.1:8000/api/borrowrecords/${borrowId}/return_book/`,
        { return_date: today }
      );
      fetchBorrows();
      fetchBooks();
    } catch (error) {
      alert(error.response?.data?.message || "Error returning book");
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">📚 Library Management System</h1>

      
      <div className="card mb-4 shadow">
        <div className="card-header bg-primary text-white">Books</div>
        <div className="card-body">
          <form className="row g-3" onSubmit={saveBook}>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Book Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-success w-100">
                {editBookId ? "Update" : "Add"}
              </button>
            </div>
          </form>

          <ul className="list-group mt-3">
            {books.map((b) => (
              <li
                key={b.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <span>
                  {b.title} - <em>{b.author}</em> (Available: {b.available_copies})
                </span>
                <div>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => editBook(b)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteBook(b.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      
      <div className="card mb-4 shadow">
        <div className="card-header bg-info text-white">Students</div>
        <div className="card-body">
          <form className="row g-3" onSubmit={saveStudent}>
            <div className="col-md-10">
              <input
                type="text"
                className="form-control"
                placeholder="Student Name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                required
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-dark w-100">
                {editStudentId ? "Update" : "Add"}
              </button>
            </div>
          </form>

          <ul className="list-group mt-3">
            {students.map((s) => (
              <li
                key={s.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {s.name}
                <div>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => editStudent(s)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteStudent(s.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      
      <div className="card mb-4 shadow">
        <div className="card-header bg-warning">Borrow / Return Books</div>
        <div className="card-body">
          <form className="row g-3" onSubmit={borrowBook}>
            <div className="col-md-5">
              <select
                className="form-select"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                required
              >
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="col-md-5">
              <select
                className="form-select"
                value={bookId}
                onChange={(e) => setBookId(e.target.value)}
                required
              >
                <option value="">Select Book</option>
                {books.map((b) => (
                  <option key={b.id} value={b.id}>{b.title}</option>
                ))}
              </select>
            </div>

            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">Issue</button>
            </div>
          </form>

          <h5 className="mt-4">Borrow Records</h5>
          <ul className="list-group">
            {borrows.map((br) => (
              <li key={br.id} className="list-group-item d-flex justify-content-between align-items-center">
                Student {br.student} borrowed Book {br.book} {br.return_date ? `(Returned: ${br.return_date})` : "(Not Returned)"}
                {!br.return_date && (
                  <button
                    className="btn btn-sm btn-success ms-2"
                    onClick={() => handleReturn(br.id)}
                  >
                    Return
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;




// src/App.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [borrowRecords, setBorrowRecords] = useState([]);

  const [bookTitle, setBookTitle] = useState("");
  const [bookAuthor, setBookAuthor] = useState("");
  const [editBookId, setEditBookId] = useState(null);

  const [studentName, setStudentName] = useState("");
  const [editStudentId, setEditStudentId] = useState(null);

  const [selectedBookId, setSelectedBookId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");

  useEffect(() => {
    fetchBooks();
    fetchStudents();
    fetchBorrowRecords();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/books/");
    setBooks(res.data);
  };

  const fetchStudents = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/students/");
    setStudents(res.data);
  };

  const fetchBorrowRecords = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/borrowrecords/");
    setBorrowRecords(res.data);
  };

  // Book CRUD
  const saveBook = async (e) => {
    e.preventDefault();
    if (editBookId) {
      await axios.put(`http://127.0.0.1:8000/api/books/${editBookId}/`, { title: bookTitle, author: bookAuthor });
      setEditBookId(null);
    } else {
      await axios.post("http://127.0.0.1:8000/api/books/", { title: bookTitle, author: bookAuthor });
    }
    setBookTitle("");
    setBookAuthor("");
    fetchBooks();
  };

  const editBook = (book) => {
    setBookTitle(book.title);
    setBookAuthor(book.author);
    setEditBookId(book.id);
  };

  const deleteBook = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/books/${id}/`);
    fetchBooks();
  };

  // Student CRUD
  const saveStudent = async (e) => {
    e.preventDefault();
    if (editStudentId) {
      await axios.put(`http://127.0.0.1:8000/api/students/${editStudentId}/`, { name: studentName });
      setEditStudentId(null);
    } else {
      await axios.post("http://127.0.0.1:8000/api/students/", { name: studentName });
    }
    setStudentName("");
    fetchStudents();
  };

  const editStudent = (student) => {
    setStudentName(student.name);
    setEditStudentId(student.id);
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/students/${id}/`);
    fetchStudents();
  };

  // Issue book (BorrowRecords)
  const issueBook = async (e) => {
    e.preventDefault();
    if (!selectedBookId || !selectedStudentId) return;
    await axios.post("http://127.0.0.1:8000/api/borrowrecords/", {
      student: selectedStudentId,
      book: selectedBookId,
    });
    setSelectedBookId("");
    setSelectedStudentId("");
    fetchBorrowRecords();
    fetchBooks();
  };

  // Return book
  const returnBook = async (borrowId) => {
    const today = new Date().toISOString().split("T")[0];
    await axios.post(
      `http://127.0.0.1:8000/api/borrowrecords/${borrowId}/return_book/`,
      { return_date: today }
    );
    fetchBorrowRecords();
    fetchBooks();
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">📚 Library Management System</h1>

      
      <div className="card mb-4 shadow">
        <div className="card-header bg-primary text-white">Books</div>
        <div className="card-body">
          <form className="row g-3" onSubmit={saveBook}>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Book Title"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                required
              />
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Author"
                value={bookAuthor}
                onChange={(e) => setBookAuthor(e.target.value)}
                required
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-success w-100">
                {editBookId ? "Update" : "Add"}
              </button>
            </div>
          </form>

          <ul className="list-group mt-3">
            {books.map((b) => (
              <li key={b.id} className="list-group-item d-flex justify-content-between align-items-center">
                {b.title} - <em>{b.author}</em> (Available: {b.available_copies})
                <div>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => editBook(b)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteBook(b.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      
      <div className="card mb-4 shadow">
        <div className="card-header bg-info text-white">Students</div>
        <div className="card-body">
          <form className="row g-3" onSubmit={saveStudent}>
            <div className="col-md-10">
              <input
                type="text"
                className="form-control"
                placeholder="Student Name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                required
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-dark w-100">
                {editStudentId ? "Update" : "Add"}
              </button>
            </div>
          </form>

          <ul className="list-group mt-3">
            {students.map((s) => (
              <li key={s.id} className="list-group-item d-flex justify-content-between align-items-center">
                {s.name}
                <div>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => editStudent(s)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteStudent(s.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      
      <div className="card mb-4 shadow">
        <div className="card-header bg-warning">Borrow Records</div>
        <div className="card-body">
          <form className="row g-3" onSubmit={issueBook}>
            <div className="col-md-5">
              <select
                className="form-select"
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                required
              >
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="col-md-5">
              <select
                className="form-select"
                value={selectedBookId}
                onChange={(e) => setSelectedBookId(e.target.value)}
                required
              >
                <option value="">Select Book</option>
                {books.map((b) => (
                  <option key={b.id} value={b.id}>{b.title}</option>
                ))}
              </select>
            </div>

            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">Issue</button>
            </div>
          </form>

          <ul className="list-group mt-4">
            {borrowRecords.map((br) => (
              <li key={br.id} className="list-group-item d-flex justify-content-between align-items-center">
                Student {br.student} borrowed Book {br.book} {br.return_date ? `(Returned: ${br.return_date})` : "(Not Returned)"}
                {!br.return_date && (
                  <button className="btn btn-sm btn-success ms-2" onClick={() => returnBook(br.id)}>Return</button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;






import React, { useState, useEffect } from "react";
import axios from "axios";
import "./style.css";

axios.defaults.baseURL = "http://127.0.0.1:8000/api";

function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [borrowRequests, setBorrowRequests] = useState([]);
  const [borrowRecords, setBorrowRecords] = useState([]);

  const [selectedBook, setSelectedBook] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");

  // ------------------ Login ------------------
  const handleLogin = async () => {
    try {
      const res = await axios.post("/api-token-auth/", { username, password });
      axios.defaults.headers.common["Authorization"] = `Token ${res.data.token}`;
      setUser({ username, is_staff: res.data.is_staff });
      fetchAllData();
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  // ------------------ Fetch Data ------------------
  const fetchAllData = async () => {
    const [b, s, br, rr] = await Promise.all([
      axios.get("/books/"),
      axios.get("/students/"),
      axios.get("/borrowrecords/"),
      axios.get("/borrowrequests/"),
    ]);
    setBooks(b.data);
    setStudents(s.data);
    setBorrowRecords(br.data);
    setBorrowRequests(rr.data);
  };

  useEffect(() => {
    if (user) fetchAllData();
  }, [user]);

  // ------------------ Borrow Request ------------------
  const handleBorrowRequest = async (e) => {
    e.preventDefault();
    if (!selectedBook || !selectedStudent) return;
    await axios.post("/borrowrequests/", {
      student: selectedStudent,
      book: selectedBook,
    });
    fetchAllData();
    setSelectedBook("");
    setSelectedStudent("");
    alert("Borrow request sent to admin!");
  };

  // ------------------ Approve Request (Admin) ------------------
  const handleApprove = async (id) => {
    await axios.post(`/borrowrequests/${id}/approve/`);
    fetchAllData();
    alert("Request approved!");
  };

  // ------------------ Return Book ------------------
  const handleReturn = async (id) => {
    const return_date = prompt("Enter return date (YYYY-MM-DD):");
    if (!return_date) return;
    await axios.post(`/borrowrecords/${id}/return_book/`, { return_date });
    fetchAllData();
    alert("Book returned!");
  };

  // ------------------ UI ------------------
  if (!user) {
    return (
      <div className="login-form">
        <h2>Login</h2>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Library Management</h1>
      <p>
        Logged in as: <b>{user.username}</b>{" "}
        {user.is_staff && <span>(Admin)</span>}
      </p>

      
      <h2>Books</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Total</th>
            <th>Available</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.total_copies}</td>
              <td>{b.available_copies}</td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <h2>Students</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      
      {!user.is_staff && (
        <div>
          <h2>Request Borrow</h2>
          <form onSubmit={handleBorrowRequest}>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              required
            >
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            <select
              value={selectedBook}
              onChange={(e) => setSelectedBook(e.target.value)}
              required
            >
              <option value="">Select Book</option>
              {books.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} ({b.available_copies})
                </option>
              ))}
            </select>

            <button type="submit">Request Borrow</button>
          </form>
        </div>
      )}

      
      {user.is_staff && (
        <div>
          <h2>Borrow Requests</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Book</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {borrowRequests.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.student}</td>
                  <td>{r.book}</td>
                  <td>
                    {r.approved ? (
                      <span className="alert alert-success">Approved</span>
                    ) : (
                      <span className="alert alert-error">Pending</span>
                    )}
                  </td>
                  <td>
                    {!r.approved && (
                      <button className="admin" onClick={() => handleApprove(r.id)}>
                        Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      
      <h2>Borrowed Books</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Book</th>
            <th>Borrow Date</th>
            <th>Return Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {borrowRecords.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.student}</td>
              <td>{r.book}</td>
              <td>{r.borrow_date}</td>
              <td>
                {r.return_date ? (
                  <span className="alert alert-success">Returned</span>
                ) : (
                  <span className="alert alert-error">Not Returned</span>
                )}
              </td>
              <td>
                {!r.return_date && (
                  <button onClick={() => handleReturn(r.id)}>Return</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;





import React, { useState, useEffect } from "react";
import axios from "axios";
import "./style.css";

function App() {
  const [user, setUser] = useState(null); // store logged-in user
  const [token, setToken] = useState(""); // auth token
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);
  const [borrowRecords, setBorrowRecords] = useState([]);

  const [newStudentName, setNewStudentName] = useState("");
  const [newBookTitle, setNewBookTitle] = useState("");
  const [borrowStudentId, setBorrowStudentId] = useState("");
  const [borrowBookId, setBorrowBookId] = useState("");

  const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
    headers: { Authorization: `Token ${token}` },
  });

  // Login function
  const login = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api-token-auth/", {
        username,
        password,
      });
      setToken(res.data.token);

      // fetch user info to check is_staff
      const userRes = await api.get("students/"); // just test call
      setUser({ username, is_staff: true }); // assume superuser = admin
      fetchData();
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  // Fetch all data
  const fetchData = async () => {
    try {
      const [stuRes, bookRes, borrowRes] = await Promise.all([
        api.get("students/"),
        api.get("books/"),
        api.get("borrowrecords/"),
      ]);
      setStudents(stuRes.data);
      setBooks(bookRes.data);
      setBorrowRecords(borrowRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Add new student
  const addStudent = async (e) => {
    e.preventDefault();
    await api.post("students/", { name: newStudentName });
    setNewStudentName("");
    fetchData();
  };

  // Add new book
  const addBook = async (e) => {
    e.preventDefault();
    await api.post("books/", { title: newBookTitle, total_copies: 5, available_copies: 5 });
    setNewBookTitle("");
    fetchData();
  };

  // Borrow a book
  const borrowBook = async (e) => {
    e.preventDefault();
    if (!user.is_staff) {
      alert("Only admin can allow borrow");
      return;
    }
    await api.post("borrowrecords/", {
      student: borrowStudentId,
      book: borrowBookId,
    });
    setBorrowStudentId("");
    setBorrowBookId("");
    fetchData();
  };

  // Return a book
  const returnBook = async (id) => {
    await api.post(`borrowrecords/${id}/return_book/`, { return_date: new Date().toISOString() });
    fetchData();
  };

  if (!token) {
    // Login page
    return (
      <div className="login-container">
        <h2>Library Login</h2>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Welcome, {user.username} {user.is_staff && "(Admin)"}</h1>

      <section>
        <h2>Students</h2>
        <form onSubmit={addStudent}>
          <input
            placeholder="New Student Name"
            value={newStudentName}
            onChange={(e) => setNewStudentName(e.target.value)}
          />
          <button>Add Student</button>
        </form>
        <ul>
          {students.map((s) => (
            <li key={s.id}>{s.name}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Books</h2>
        <form onSubmit={addBook}>
          <input
            placeholder="New Book Title"
            value={newBookTitle}
            onChange={(e) => setNewBookTitle(e.target.value)}
          />
          <button>Add Book</button>
        </form>
        <ul>
          {books.map((b) => (
            <li key={b.id}>
              {b.title} ({b.available_copies}/{b.total_copies})
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Borrow & Return</h2>
        <form onSubmit={borrowBook}>
          <select
            value={borrowStudentId}
            onChange={(e) => setBorrowStudentId(e.target.value)}
            required
          >
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <select
            value={borrowBookId}
            onChange={(e) => setBorrowBookId(e.target.value)}
            required
          >
            <option value="">Select Book</option>
            {books.map((b) => (
              <option key={b.id} value={b.id}>{b.title}</option>
            ))}
          </select>
          <button>Borrow</button>
        </form>

        <ul>
          {borrowRecords.map((br) => (
            <li key={br.id}>
              {br.student_name} borrowed {br.book_title} 
              {br.return_date ? " (Returned)" : 
                <button onClick={() => returnBook(br.id)}>Return</button>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;




import React, { useState, useEffect } from "react";
import axios from "axios";
import "./style.css";

function App() {
  const [user, setUser] = useState(null); // logged-in user
  const [token, setToken] = useState(""); // auth token
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);
  const [borrowRecords, setBorrowRecords] = useState([]);

  const [newStudentName, setNewStudentName] = useState("");
  const [newBookTitle, setNewBookTitle] = useState("");
  const [borrowStudentId, setBorrowStudentId] = useState("");
  const [borrowBookId, setBorrowBookId] = useState("");

  const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
    headers: { Authorization: `Token ${token}` },
  });

  // Login
  const login = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api-token-auth/", {
        username,
        password,
      });
      setToken(res.data.token);

      // temporarily assume admin if superuser
      setUser({ username, is_staff: true });
      fetchData(res.data.token);
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  // Fetch data from backend
  const fetchData = async (authToken) => {
    try {
      const headers = { Authorization: `Token ${authToken || token}` };
      const [stuRes, bookRes, borrowRes] = await Promise.all([
        axios.get("http://127.0.0.1:8000/api/students/", { headers }),
        axios.get("http://127.0.0.1:8000/api/books/", { headers }),
        axios.get("http://127.0.0.1:8000/api/borrowrecords/", { headers }),
      ]);
      setStudents(stuRes.data);
      setBooks(bookRes.data);
      setBorrowRecords(borrowRes.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // Add new student
  const addStudent = async (e) => {
    e.preventDefault();
    if (!newStudentName) return;
    await api.post("students/", { name: newStudentName });
    setNewStudentName("");
    fetchData();
  };

  // Add new book
  const addBook = async (e) => {
    e.preventDefault();
    if (!newBookTitle) return;
    await api.post("books/", {
      title: newBookTitle,
      total_copies: 5,
      available_copies: 5,
    });
    setNewBookTitle("");
    fetchData();
  };

  // Borrow a book (admin only)
  const borrowBook = async (e) => {
    e.preventDefault();
    if (!user?.is_staff) {
      alert("Only admin can allow borrow");
      return;
    }
    await api.post("borrowrecords/", {
      student: borrowStudentId,
      book: borrowBookId,
    });
    setBorrowStudentId("");
    setBorrowBookId("");
    fetchData();
  };

  // Return a book
  const returnBook = async (id) => {
    await api.post(`borrowrecords/${id}/return_book/`, {
      return_date: new Date().toISOString(),
    });
    fetchData();
  };

  // ----- LOGIN PAGE -----
  if (!token || !user) {
    return (
      <div className="login-container">
        <h2>Library Login</h2>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  // ----- DASHBOARD -----
  return (
    <div className="container">
      <h1>
        Welcome, {user?.username} {user?.is_staff && "(Admin)"}
      </h1>

      
      <section>
        <h2>Students</h2>
        <form onSubmit={addStudent}>
          <input
            placeholder="New Student Name"
            value={newStudentName}
            onChange={(e) => setNewStudentName(e.target.value)}
          />
          <button>Add Student</button>
        </form>
        <ul>
          {students.length > 0
            ? students.map((s) => <li key={s.id}>{s.name}</li>)
            : <li>No students yet</li>}
        </ul>
      </section>

      
      <section>
        <h2>Books</h2>
        <form onSubmit={addBook}>
          <input
            placeholder="New Book Title"
            value={newBookTitle}
            onChange={(e) => setNewBookTitle(e.target.value)}
          />
          <button>Add Book</button>
        </form>
        <ul>
          {books.length > 0
            ? books.map((b) => (
                <li key={b.id}>
                  {b.title} ({b.available_copies}/{b.total_copies})
                </li>
              ))
            : <li>No books yet</li>}
        </ul>
      </section>

      
      <section>
        <h2>Borrow & Return</h2>
        <form onSubmit={borrowBook}>
          <select
            value={borrowStudentId}
            onChange={(e) => setBorrowStudentId(e.target.value)}
            required
          >
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <select
            value={borrowBookId}
            onChange={(e) => setBorrowBookId(e.target.value)}
            required
          >
            <option value="">Select Book</option>
            {books.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title}
              </option>
            ))}
          </select>
          <button>Borrow</button>
        </form>

        <ul>
          {borrowRecords.length > 0
            ? borrowRecords.map((br) => (
                <li key={br.id}>
                  {br.student_name} borrowed {br.book_title}{" "}
                  {br.return_date ? (
                    "(Returned)"
                  ) : (
                    <button onClick={() => returnBook(br.id)}>Return</button>
                  )}
                </li>
              ))
            : <li>No borrow records yet</li>}
        </ul>
      </section>
    </div>
  );
}

export default App;







import React, { useState, useEffect } from "react";
import axios from "axios";
import "./style.css";

function App() {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);
  const [borrowRecords, setBorrowRecords] = useState([]);

  const [newStudent, setNewStudent] = useState("");
  const [newBook, setNewBook] = useState("");
  const [borrowStudentId, setBorrowStudentId] = useState("");
  const [borrowBookId, setBorrowBookId] = useState("");

  const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
    headers: { Authorization: `Token ${token}` },
  });

  // Login function
  const login = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api-token-auth/", {
        username,
        password,
      });
      setToken(res.data.token);
      // temporarily assume admin if superuser
      setUser({ username, is_staff: true });
      fetchData(res.data.token);
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  // Fetch data from backend
  const fetchData = async (authToken) => {
    try {
      const headers = { Authorization: `Token ${authToken || token}` };
      const [stuRes, bookRes, borrowRes] = await Promise.all([
        axios.get("http://127.0.0.1:8000/api/students/", { headers }),
        axios.get("http://127.0.0.1:8000/api/books/", { headers }),
        axios.get("http://127.0.0.1:8000/api/borrowrecords/", { headers }),
      ]);
      setStudents(stuRes.data);
      setBooks(bookRes.data);
      setBorrowRecords(borrowRes.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // Add Student
  const addStudent = async (e) => {
    e.preventDefault();
    if (!newStudent) return;
    await api.post("students/", { name: newStudent });
    setNewStudent("");
    fetchData();
  };

  // Add Book
  const addBook = async (e) => {
    e.preventDefault();
    if (!newBook) return;
    await api.post("books/", {
      title: newBook,
      total_copies: 5,
      available_copies: 5,
    });
    setNewBook("");
    fetchData();
  };

  // Borrow Book (Admin only)
  const borrowBook = async (e) => {
    e.preventDefault();
    if (!user?.is_staff) {
      alert("Only admin can allow borrow");
      return;
    }
    await api.post("borrowrecords/", {
      student_id: borrowStudentId,
      book_id: borrowBookId,
    });
    setBorrowStudentId("");
    setBorrowBookId("");
    fetchData();
  };

  // Return Book
  const returnBook = async (id) => {
    await api.post(`borrowrecords/${id}/return_book/`, {
      return_date: new Date().toISOString(),
    });
    fetchData();
  };

  // ----- LOGIN PAGE -----
  if (!token || !user) {
    return (
      <div className="login-container">
        <h2>Library Login</h2>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  // ----- DASHBOARD -----
  return (
    <div className="container">
      <h1>
        Welcome, {user?.username} {user?.is_staff && "(Admin)"}
      </h1>

      
      {user?.is_staff && (
        <>
          <div className="card">
            <h2>Students</h2>
            <form onSubmit={addStudent}>
              <input
                placeholder="New Student Name"
                value={newStudent}
                onChange={(e) => setNewStudent(e.target.value)}
              />
              <button>Add Student</button>
            </form>
            <ul>
              {students.length > 0
                ? students.map((s) => <li key={s.id}>{s.name}</li>)
                : <li>No students yet</li>}
            </ul>
          </div>

          <div className="card">
            <h2>Books</h2>
            <form onSubmit={addBook}>
              <input
                placeholder="New Book Title"
                value={newBook}
                onChange={(e) => setNewBook(e.target.value)}
              />
              <button>Add Book</button>
            </form>
            <ul>
              {books.length > 0
                ? books.map((b) => (
                    <li key={b.id}>
                      {b.title} ({b.available_copies}/{b.total_copies})
                    </li>
                  ))
                : <li>No books yet</li>}
            </ul>
          </div>

          <div className="card">
            <h2>Borrow & Return</h2>
            <form onSubmit={borrowBook}>
              <select
                value={borrowStudentId}
                onChange={(e) => setBorrowStudentId(e.target.value)}
                required
              >
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <select
                value={borrowBookId}
                onChange={(e) => setBorrowBookId(e.target.value)}
                required
              >
                <option value="">Select Book</option>
                {books.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title}
                  </option>
                ))}
              </select>
              <button>Borrow</button>
            </form>

            <ul>
              {borrowRecords.length > 0
                ? borrowRecords.map((br) => (
                    <li key={br.id}>
                      {br.student?.name} borrowed "{br.book?.title}"{" "}
                      {br.return_date ? (
                        `(Returned on ${new Date(br.return_date).toLocaleDateString()})`
                      ) : (
                        <button onClick={() => returnBook(br.id)}>Return</button>
                      )}
                    </li>
                  ))
                : <li>No borrow records yet</li>}
            </ul>
          </div>
        </>
      )}

      
      {!user?.is_staff && (
        <>
          <div className="card">
            <h2>Books</h2>
            <ul>
              {books.length > 0
                ? books.map((b) => (
                    <li key={b.id}>
                      {b.title} ({b.available_copies}/{b.total_copies})
                    </li>
                  ))
                : <li>No books yet</li>}
            </ul>
          </div>

          <div className="card">
            <h2>Your Borrowed Books</h2>
            <ul>
              {borrowRecords.length > 0
                ? borrowRecords
                    .filter((br) => br.student?.name === user.username)
                    .map((br) => (
                      <li key={br.id}>
                        "{br.book?.title}"{" "}
                        {br.return_date
                          ? `(Returned on ${new Date(br.return_date).toLocaleDateString()})`
                          : "(Not returned)"}
                      </li>
                    ))
                : <li>No borrow records yet</li>}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default App;





import React, { useState, useEffect } from "react";
import axios from "axios";
import "./style.css";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);
  const [borrows, setBorrows] = useState([]);
  const [borrowRequests, setBorrowRequests] = useState([]);

  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentEmail, setNewStudentEmail] = useState("");
  const [newBookTitle, setNewBookTitle] = useState("");
  const [newBookCopies, setNewBookCopies] = useState(1);

  const [borrowStudentId, setBorrowStudentId] = useState("");
  const [borrowBookId, setBorrowBookId] = useState("");

  const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
    headers: token ? { Authorization: `Token ${token}` } : {},
  });

  // ---------- LOGIN ----------
  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api-token-auth/", {
        username,
        password,
      });
      setToken(res.data.token);
      localStorage.setItem("token", res.data.token);

      // Fetch user info to check admin
      const userRes = await axios.get("http://127.0.0.1:8000/api/users/me/", {
        headers: { Authorization: `Token ${res.data.token}` },
      });
      setIsAdmin(userRes.data.is_staff);
      fetchAll();
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  // ---------- FETCH DATA ----------
  const fetchStudents = async () => setStudents((await api.get("students/")).data);
  const fetchBooks = async () => setBooks((await api.get("books/")).data);
  const fetchBorrows = async () => setBorrows((await api.get("borrow/")).data);
  const fetchBorrowRequests = async () => setBorrowRequests((await api.get("borrowrequests/")).data);

  const fetchAll = () => {
    fetchStudents();
    fetchBooks();
    fetchBorrows();
    fetchBorrowRequests();
  };

  useEffect(() => {
    if (token) fetchAll();
  }, [token]);

  // ---------- ADMIN FUNCTIONS ----------
  const addStudent = async (e) => {
    e.preventDefault();
    await api.post("students/", { name: newStudentName, email: newStudentEmail });
    setNewStudentName(""); setNewStudentEmail(""); fetchStudents();
  };

  const addBook = async (e) => {
    e.preventDefault();
    await api.post("books/", { title: newBookTitle, total_copies: newBookCopies, available_copies: newBookCopies });
    setNewBookTitle(""); setNewBookCopies(1); fetchBooks();
  };

  const borrowBook = async (e) => {
    e.preventDefault();
    await api.post("borrow/", { student_id: borrowStudentId, book_id: borrowBookId });
    setBorrowStudentId(""); setBorrowBookId(""); fetchBorrows(); fetchBooks();
  };

  const returnBook = async (borrowId) => {
    await api.post(`borrow/${borrowId}/return_book/`, { return_date: new Date().toISOString().slice(0,10) });
    fetchBorrows(); fetchBooks();
  };

  const approveRequest = async (requestId) => {
    try {
      await api.post(`borrowrequests/${requestId}/approve/`);
      fetchBorrowRequests(); fetchBorrows(); fetchBooks();
    } catch(err) {
      alert(err.response?.data?.message || "Cannot approve");
    }
  };

  // ---------- USER FUNCTIONS ----------
  const createBorrowRequest = async (e) => {
    e.preventDefault();
    if(!borrowBookId) return;
    await api.post("borrowrequests/", { book: borrowBookId });
    setBorrowBookId(""); fetchBorrowRequests();
  };

  // ---------- LOGOUT ----------
  const logout = () => {
    setToken(""); setIsAdmin(false);
    localStorage.removeItem("token");
    setStudents([]); setBooks([]); setBorrows([]); setBorrowRequests([]);
  };

  // ---------- UI ----------
  if(!token){
    return (
      <div className="container">
        <h2>Login</h2>
        <form onSubmit={login}>
          <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} required />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Welcome Library {isAdmin ? "Admin" : "User"}</h1>
      <button onClick={logout} style={{float:"right"}}>Logout</button>

      {isAdmin ? (
        <>
          
          <div className="card">
            <h2>Students</h2>
            <form onSubmit={addStudent}>
              <input placeholder="Name" value={newStudentName} onChange={e=>setNewStudentName(e.target.value)} required />
              <input placeholder="Email" value={newStudentEmail} onChange={e=>setNewStudentEmail(e.target.value)} required />
              <button type="submit">Add Student</button>
            </form>
            <ul>{students.map(s=><li key={s.id}>{s.name} ({s.email})</li>)}</ul>
          </div>

          
          <div className="card">
            <h2>Books</h2>
            <form onSubmit={addBook}>
              <input placeholder="Title" value={newBookTitle} onChange={e=>setNewBookTitle(e.target.value)} required />
              <input type="number" placeholder="Copies" value={newBookCopies} onChange={e=>setNewBookCopies(Number(e.target.value))} required min={1} />
              <button type="submit">Add Book</button>
            </form>
            <ul>{books.map(b=><li key={b.id}>{b.title} ({b.available_copies}/{b.total_copies})</li>)}</ul>
          </div>

          
          <div className="card">
            <h2>Borrow & Return</h2>
            <form onSubmit={borrowBook}>
              <select value={borrowStudentId} onChange={e=>setBorrowStudentId(e.target.value)} required>
                <option value="">Select Student</option>
                {students.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              <select value={borrowBookId} onChange={e=>setBorrowBookId(e.target.value)} required>
                <option value="">Select Book</option>
                {books.map(b=><option key={b.id} value={b.id}>{b.title} ({b.available_copies})</option>)}
              </select>
              <button type="submit">Borrow</button>
            </form>
            <ul>
              {borrows.map(br=>(
                <li key={br.id}>
                  {br.student.name} borrowed {br.book.title} - {br.return_date ? "Returned" : "Borrowed"}
                  {!br.return_date && <button onClick={()=>returnBook(br.id)}>Return</button>}
                </li>
              ))}
            </ul>
          </div>

          
          <div className="card">
            <h2>Borrow Requests</h2>
            <ul>
              {borrowRequests.map(br=>(
                <li key={br.id}>
                  {br.student.name} requested {br.book.title} - {br.approved ? "Approved" : "Pending"}
                  {!br.approved && <button onClick={()=>approveRequest(br.id)}>Approve</button>}
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <>
          
          <div className="card">
            <h2>Borrow Request</h2>
            <form onSubmit={createBorrowRequest}>
              <select value={borrowBookId} onChange={e=>setBorrowBookId(e.target.value)} required>
                <option value="">Select Book</option>
                {books.map(b=><option key={b.id} value={b.id}>{b.title} ({b.available_copies})</option>)}
              </select>
              <button type="submit">Request Borrow</button>
            </form>
            <ul>
              {borrowRequests.map(br => (
                <li key={br.id}>
                  {br.book.title} - {br.approved ? "Approved" : "Pending"}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

*/




import React, { useState, useEffect } from "react";
import axios from "axios";
import "./style.css";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState("");
  const [isStaff, setIsStaff] = useState(false);

  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);
  const [borrowRequests, setBorrowRequests] = useState([]);
  const [borrowRecords, setBorrowRecords] = useState([]);

  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentEmail, setNewStudentEmail] = useState("");
  const [newBookTitle, setNewBookTitle] = useState("");
  const [newBookAuthor, setNewBookAuthor] = useState("");

  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedBook, setSelectedBook] = useState("");

  const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
    headers: { Authorization: `Token ${token}` },
  });

  useEffect(() => {
    if (token) {
      fetchData();
    }
  }, [token]);

  const fetchData = async () => {
    try {
      const sRes = await api.get("students/");
      const bRes = await api.get("books/");
      const brRes = await api.get("borrowrecords/");
      const reqRes = await api.get("borrowrequests/");
      setStudents(sRes.data);
      setBooks(bRes.data);
      setBorrowRecords(brRes.data);
      setBorrowRequests(reqRes.data);

      // get user info
      const userRes = await axios.get("http://127.0.0.1:8000/admin/", {
        headers: { Authorization: `Token ${token}` },
      });
      // assume admin if token works for admin page
      setIsStaff(true);
      setUsername(loginUsername);
    } catch (err) {
      console.log(err);
    }
  };

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api-token-auth/", {
        username: loginUsername,
        password: loginPassword,
      });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setUsername(loginUsername);

      // check if admin
      const userRes = await axios.get("http://127.0.0.1:8000/admin/", {
        headers: { Authorization: `Token ${res.data.token}` },
      });
      setIsStaff(true);
      fetchData();
    } catch (err) {
      alert("Invalid credentials");
      console.log(err);
    }
  };

  const logout = () => {
    setToken("");
    localStorage.removeItem("token");
    setUsername("");
    setIsStaff(false);
    setStudents([]);
    setBooks([]);
    setBorrowRecords([]);
    setBorrowRequests([]);
  };

  const addStudent = async () => {
    try {
      await api.post("students/", { name: newStudentName, email: newStudentEmail });
      setNewStudentName("");
      setNewStudentEmail("");
      fetchData();
    } catch (err) {
      alert("Error adding student");
    }
  };

  const addBook = async () => {
    try {
      await api.post("books/", {
        title: newBookTitle,
        author: newBookAuthor,
        total_copies: 1,
        available_copies: 1,
      });
      setNewBookTitle("");
      setNewBookAuthor("");
      fetchData();
    } catch (err) {
      alert("Error adding book");
    }
  };

  const borrowBook = async () => {
    if (!selectedStudent || !selectedBook) return alert("Select student and book");
    try {
      await api.post("borrowrecords/", {
        student_id: selectedStudent,
        book_id: selectedBook,
        issue_date: new Date().toISOString().slice(0, 10),
      });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Error borrowing book");
    }
  };

  const returnBook = async (id) => {
    try {
      await api.post(`borrowrecords/${id}/return_book/`, {
        return_date: new Date().toISOString().slice(0, 10),
      });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Error returning book");
    }
  };

  const approveRequest = async (id) => {
    try {
      await api.post(`borrowrequests/${id}/approve/`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Error approving request");
    }
  };

  const createRequest = async () => {
    if (!selectedBook) return alert("Select a book");
    try {
      await api.post("borrowrequests/", { student: students[0].id, book: selectedBook });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Error creating request");
    }
  };

  if (!token) {
    return (
      <div className="container">
        <h2>Login</h2>
        <form onSubmit={login}>
          <input
            placeholder="Username"
            value={loginUsername}
            onChange={(e) => setLoginUsername(e.target.value)}
          />
          <input
            placeholder="Password"
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Welcome, {username} {isStaff ? "(Admin)" : "(User)"}</h2>
      <button onClick={logout}>Logout</button>

      {isStaff && (
        <div className="card">
          <h3>Students</h3>
          <div className="form-inline">
            <input
              placeholder="Name"
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
            />
            <input
              placeholder="Email"
              value={newStudentEmail}
              onChange={(e) => setNewStudentEmail(e.target.value)}
            />
            <button onClick={addStudent}>Add Student</button>
          </div>
          <ul>
            {students.map((s) => (
              <li key={s.id}>{s.name} ({s.email})</li>
            ))}
          </ul>
        </div>
      )}

      {isStaff && (
        <div className="card">
          <h3>Books</h3>
          <div className="form-inline">
            <input
              placeholder="Title"
              value={newBookTitle}
              onChange={(e) => setNewBookTitle(e.target.value)}
            />
            <input
              placeholder="Author"
              value={newBookAuthor}
              onChange={(e) => setNewBookAuthor(e.target.value)}
            />
            <button onClick={addBook}>Add Book</button>
          </div>
          <ul>
            {books.map((b) => (
              <li key={b.id}>
                {b.title} ({b.available_copies}/{b.total_copies})
              </li>
            ))}
          </ul>
        </div>
      )}

      {isStaff && (
        <div className="card">
          <h3>Borrow Requests</h3>
          <ul>
            {borrowRequests.map((r) => (
              <li key={r.id}>
                {r.student} requests {r.book} — {r.approved ? "Approved" : "Pending"}
                {!r.approved && <button onClick={() => approveRequest(r.id)}>Approve</button>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {isStaff && (
        <div className="card">
          <h3>Borrow & Return</h3>
          <div className="form-inline">
            <select onChange={(e) => setSelectedStudent(e.target.value)}>
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <select onChange={(e) => setSelectedBook(e.target.value)}>
              <option value="">Select Book</option>
              {books.map((b) => (
                <option key={b.id} value={b.id}>{b.title}</option>
              ))}
            </select>
            <button onClick={borrowBook}>Borrow</button>
          </div>
          <ul>
            {borrowRecords.map((br) => (
              <li key={br.id}>
                {br.student_name} borrowed {br.book_title} — {br.return_date ? "Returned" : "Borrowed"}
                {!br.return_date && <button onClick={() => returnBook(br.id)}>Return</button>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {!isStaff && (
        <div className="card">
          <h3>Borrow Requests</h3>
          <div className="form-inline">
            <select onChange={(e) => setSelectedBook(e.target.value)}>
              <option value="">Select Book</option>
              {books.map((b) => (
                <option key={b.id} value={b.id}>{b.title}</option>
              ))}
            </select>
            <button onClick={createRequest}>Request Borrow</button>
          </div>
          <ul>
            {borrowRecords.map((br) => (
              <li key={br.id}>
                {br.student_name} borrowed {br.book_title} — {br.return_date ? "Returned" : "Borrowed"}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
