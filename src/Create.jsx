import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
const Create = () => {

    const[title, setTitle] = useState('');
    const[body, setBody] = useState('');    
    const[author, setAuthor] = useState('');
    const[isPending, setIsPending] = useState(false);
    const history = useHistory();
  return (
    <div className="create">
      <h2>Add a New Note</h2>
      <form onSubmit={(e) => {
        e.preventDefault();
        const blog = { title, body, author };
        setIsPending(true);

        fetch('https://68972041250b078c20410a01.mockapi.io/notes/database/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(blog)
        })
        .then(res => res.json())
        .then(data => {
          console.log('Blog added:', data);
          setIsPending(false);
          history.push('/'); // Redirect to home after adding
        })
        .catch(err => {
          console.error('Error adding blog:', err);
        });
      }}>

        <label>Blog Title:</label>
        <input 
        type="text" required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        />

        <label>Blog Body:</label>
        <textarea  required
        value={body}
        onChange={(e) => setBody(e.target.value)}
        ></textarea>

        <label>Blog Author:</label>
        <input 
        type="text" required
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        />

       {isPending && <button disabled>Adding Note...</button>}
       {!isPending && <button>Add Note</button>}
      </form>
    </div>
  );
}

export default Create;