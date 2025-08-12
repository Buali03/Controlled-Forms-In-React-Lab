import { useState } from "react";

const Bookshelf = () => {
  const [books, setBooks] = useState([
    { title: "Fourth Wing", author: "Rebecca Yarros" },
    { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis" },
  ]);

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
  });

  const handleInputChange = (event) => {
    console.log(event.target.value);
    setNewBook({ ...newBook, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setBooks([...books, newBook]);
    setNewBook({ title: "", author: "" });
  };

  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>

        <form onSubmit={handleSubmit}>
          <label>Book Title:</label>
          <input
            name="title"
            value={newBook.title}
            onChange={handleInputChange}
          />

          <label>Book Author:</label>
          <input
            name="author"
            value={newBook.author}
            onChange={handleInputChange}
          />

          <button type="submit">Submit</button>
        </form>
      </div>
      <div className="bookCardsDiv">
        <h1>Book List:</h1>
        {books.map((element, index) => {
          return (
            <ul key={index}>
              <li>Title: {element.title}</li>
              <li>Author: {element.author}</li>
            </ul>
          );
        })}
      </div>
    </div>
  );
};

export default Bookshelf;
