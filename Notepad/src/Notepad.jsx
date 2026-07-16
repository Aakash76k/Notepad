import React, { useState } from "react";

const Notepad = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  const [noteList, setNoteList] = useState([]);

  const [edit, setEdit] = useState(false);
  const [editId, setEditId] = useState("");
  const [edittitle, setEditTitle] = useState("");
  const [editcontent, setEditContent] = useState("");
  const [editimage, setEditImage] = useState("");


  

  const handleAddNote = (e) => {
    e.preventDefault();

    if (title.trim() === "" || image.trim() === "" || content.trim() === "") {
      alert("Please fill in both title, image and content.");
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
    setImage("");
    setContent("");
  };

    const handleDelete = (id) => {
        setNoteList(
            noteList.filter((note)=> note.id !== id)
        )
    
    
  };

  const handleEdit = (id) => {
    setEdit(true);

    const updatedNote = noteList.find((item)=> item.id === id)
    setEditId(updatedNote.id);
    setEditTitle(updatedNote.title);
    setEditContent(updatedNote.content);
    setEditImage(updatedNote.image);

  };

  const handleUpdate = (e) =>{
    e.preventDefault();
    if(edit){
      const details = noteList.map((prev) => 
      prev.id === editId
      ? {image: editimage, title: edittitle, content: editcontent}
      :prev,

      );
      setNoteList(details);
      setEdit(false);
      setEditId("");
      
      setEditImage("");
      setEditContent("");
      setEditTitle("");

    }
  };


  return (
    <div className="notepad">
      <form onSubmit={edit ? handleUpdate : handleAddNote}>
        <input 
          type="text"
          placeholder="Title"
          value={edit ? edittitle : title}
          onChange={edit ? (e) => setEditTitle(e.target.value):(e) => setTitle(e.target.value)}
        />
         <input 
          type="text"
          placeholder="Image"
          value={edit ? editimage: image}
          onChange={edit ? (e) => setEditImage(e.target.value) : (e) => setImage(e.target.value)}
        />
        <textarea
          placeholder="Content"
          value={edit ? editcontent: content}
          onChange={edit ? (e) => setEditContent(e.target.value) :(e) => setContent(e.target.value)}
        />
        <button type="submit">{edit ? "Update Note" : "add Note"}</button>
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
              <button onClick={() => handleEdit(note.id)}>Edit</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notepad;