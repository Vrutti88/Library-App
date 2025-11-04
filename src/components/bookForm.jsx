import React, { useState } from "react";

function Book({addBook}){
    const [book, setBook]=useState("")
    function handleSubmit(e){
        e.preventDefault();
        if(!book.trim()) return;
        addBook(book);
        setBook("");
    }
    return(
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter you Task" value={book} onChange={(e)=>setBook(e.target.value)} />
            <button type="submit">Add</button>
        </form>
    )
}

export default Book;