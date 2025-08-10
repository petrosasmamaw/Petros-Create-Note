import { useParams } from 'react-router-dom';
import useFetch from './useFetch';
import { useHistory } from 'react-router-dom';

const BlogDetails = () => {
  const { id } = useParams();
  const {data: blog, error, isLoading} = useFetch(`https://68972041250b078c20410a01.mockapi.io/notes/database/users/${id}` );
  const history = useHistory();
  
  const handleClick = () => {
    fetch(`https://68972041250b078c20410a01.mockapi.io/notes/database/users/${id}`, {
      method: 'DELETE'
    })
    .then(() => {
      console.log('Blog deleted');
      history.push('/');
    })
    .catch(err => {
      console.error('Error deleting blog:', err);
    });
  };

  return (
    <div className="blog-details">
        {isLoading && <div>Loading...</div>}
        {error && <div>{error}</div>}
        {blog && (
            <article>
            <h2>{blog.title}</h2>
            <p>Written by {blog.author}</p>
            <div>{blog.body}</div>
            <button onClick={handleClick}>Delete</button>
            </article>
        )}
    </div>
  );
}

export default BlogDetails;