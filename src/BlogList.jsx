import { Link } from "react-router-dom";

const BlogList = ({ blogs}) => {

   
  return (
    <div>
    <div className="blog-list-header">
      <h2>Note Lists</h2>
    </div>
    <div className="blog-list">
      {blogs.map((blog) => (
        <div className="blog-preview" key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>
              <h2>{blog.title}</h2>
              <p>Written by {blog.author}</p>
            </Link>
        </div>
      ))}
    </div></div>
  );
}

export default BlogList;
