import React from "react";

function Book(props) {

  const titleStyle = {
    
    fontSize: props.likes > 100 ? "24px" : "16px",
    backgroundColor: props.onshelf ? "lightgreen" : "lightcoral",
    fontWeight: "bold",
    border: "1px solid gray",
    padding: "10px",
    margin: "10px"
  };

 
  

  return (
    <div style={titleStyle}>
       <p>כותרת: {props.title}</p>
      <p>מחבר: {props.author}</p>
      <p>לייקים: {props.likes}</p>
      <p>מספר סידורי{props.index}</p>
    </div>
  );
}

export default Book;
