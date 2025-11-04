import React from "react";

function List({ books }) {
    return (
        <div>
            {books.length === 0 ? (
                <p>No Books Added</p>
            ) : (
                books.map((book, index) => (
                    <div key={index}>
                        {book}
                    </div>
                ))
            )}
        </div>
    );
}

export default List;
