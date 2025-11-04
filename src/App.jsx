import React, { useState } from "react";
import Book from "./components/bookForm";
import List from "./components/bookList";

function App() {
  const [books, setBooks] = useState([]);

  function addBook(newBook) {
    setBooks([...books, newBook]);
  }

  return (
    <div>
      <h2>My Book List</h2>
      <Book addBook={addBook} />
      <List books={books} />
    </div>
  );
}

export default App;
