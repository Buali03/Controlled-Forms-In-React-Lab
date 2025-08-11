import { useState } from "react";

const [books, setBooks] = useState([
  { title: "Fourth Wing", author: "Rebecca Yarros" },
  { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis" },
]);

const [newBook, setNewBook] = useState({});

const handleInputChange = (event) => {
  setNewBook({ ...newBook, [event.target.name]: event.target.value });
};

const Bookshelf = () => {
  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        <label>Book Title:</label>
        <input onChange={handleInputChange} />
      </div>
      <div className="bookCardsDiv">{/* Book cards will display here */}</div>
    </div>
  );
};

export default Bookshelf;
