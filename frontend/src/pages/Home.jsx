import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const [books, setBooks] = useState([]);
  
  // States to handle inline editing
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    title: "",
    author: "",
    category: "",
    quantity: "",
  });

  // Fetch all books (READ)
  const fetchBooks = async () => {
    try {
      // FIX: Added "/get" to match your backend router exactly
      const res = await axios.get("http://localhost:5000/api/books/get");
      setBooks(res.data);
    } catch (error) {
      console.log("Error fetching books:", error);
    }
  };

  // Delete a book (DELETE)
  const deleteBook = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      fetchBooks();
    } catch (error) {
      console.log("Error deleting book:", error);
    }
  };

  // Activate Edit Mode for a specific book card
  const startEditing = (book) => {
    setEditingId(book._id);
    setEditFormData({
      title: book.title,
      author: book.author,
      category: book.category,
      quantity: book.quantity,
    });
  };

  // Handle change in input fields during edit
  const handleEditChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value,
    });
  };

  // Cancel editing mode
  const cancelEditing = () => {
    setEditingId(null);
  };

  // Save updated book to Backend (UPDATE)
  const saveBookEdit = async (id) => {
    try {
      // FIX: Added 'await' and changed 'book' to 'editFormData'
      await axios.put(
        `http://localhost:5000/api/books/${id}`,
        editFormData
      );
      setEditingId(null); 
      fetchBooks(); 
    } catch (error) {
      console.log("Error updating book:", error);
    }
  };


  const addbook=async () => {

    const title=prompt("enter tittle")
    const author= prompt("author")
    const category =prompt("category")
    const isbn = prompt("isbn")
    const quantity =prompt("quantity")

    const resposne = await axios.post("http://localhost:5000/api/books/add",{ title,
    author,
    category,
    isbn,
    quantity})

fetchBooks();

  }
  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="home">
      <div className="hero">
        <h1>📚 Book Management System</h1>
        <p>Manage books efficiently with modern library management.</p>
        <button  className="save-btn" onClick={addbook} >Add </button>
      </div>

      <div className="book-container">
        {books.map((book) => (
          <div className="book-card" key={book._id}>
            <div className="book-icon">📖</div>

            {editingId === book._id ? (
              /* --- EDIT MODE CARD --- */
              <div className="edit-form-inputs">
                <input
                  type="text"
                  name="title"
                  value={editFormData.title}
                  onChange={handleEditChange}
                  placeholder="Book Title"
                />
                <input
                  type="text"
                  name="author"
                  value={editFormData.author}
                  onChange={handleEditChange}
                  placeholder="Author"
                />
                <input
                  type="text"
                  name="category"
                  value={editFormData.category}
                  onChange={handleEditChange}
                  placeholder="Category"
                />
                <input
                  type="number"
                  name="quantity"
                  value={editFormData.quantity}
                  onChange={handleEditChange}
                  placeholder="Quantity"
                />

                <div className="btn-group">
                  <button className="save-btn" onClick={() => saveBookEdit(book._id)}>
                    💾 Save
                  </button>
                  <button className="cancel-btn" onClick={cancelEditing}>
                    ❌ Cancel
                  </button>
                </div>
              </div>
            ) : (
              /* --- VIEW MODE CARD --- */
              <>
                <h2>{book.title}</h2>
                <p><strong>Author :</strong> {book.author}</p>
                <p><strong>Category :</strong> {book.category}</p>
                <p><strong>Quantity :</strong> {book.quantity}</p>

                <div className="btn-group">
                  <button className="edit-btn" onClick={() => startEditing(book)}>
                    ✏️ Edit
                  </button>
                  <button className="delete-btn" onClick={() => deleteBook(book._id)}>
                    🗑️ Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;