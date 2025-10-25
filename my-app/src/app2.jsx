import React from "react";
import Book from "./components/book"; 

function App() {
  
  const books = [
    {
      title: "טווח אפס",  
      author: "יונה ספיר",          
      likes: 120,                       
      onshelf: true,  
      index: 1
    },
    {
      title: "הנורמלי האחרון ",
      author: "רותי קפלר ",
      likes: 45,
      onshelf: false,
      index: 2
    },
    {
      title: "שעת השין",
      author: "עטרה חפץ ",
      likes: 200,
      onshelf: true,
      index: 3
    }
  ];

  return (
    <div>
      <h1>חנות ספרים</h1>
      {}
      <Book {...books[0]} />
      <Book {...books[1]} />
      <Book {...books[2]} />
    </div>
  );
}

export default App;
