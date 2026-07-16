import React, { useState } from "react";

const Notepad = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  const [noteList, setNoteList] = useState([]);

  const handleAddNote = (e) => {
    e.preventDefault();

    if (title.trim() === "" || content.trim() === "") {
      alert("Please fill in both title and content.");
      return;
    }
    const newNote = {
      id: Date.now(),
      title: title,
      image: image,
      content: content,
    };
    setNoteList([...noteList, newNote]);
    setTitle("");
    setContent("");
  };

    const handleDelete = (id) => {
        setNoteList(
            noteList.filter((note)=> note.id !== id)
        )
    
    
  };


  return (
    <div className="notepad">
      <form onSubmit={handleAddNote}>
        <input 
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
         <input 
          type="text"
          placeholder="Image"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Add Note</button>
      </form>
      <hr />
      <div className="Container">
        {noteList.length === 0 ? (
          <p>No notes to display.</p>
        ) : (
          noteList.map((note) => (
            <div key={note.id} className="note">
                <img src={note.image} alt="" className="image"/>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <button onClick={() => handleDelete(note.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notepad;