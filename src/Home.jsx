import { useState, useEffect } from "react";
 import BlogList from "./BlogList";
 import useFetch from "./useFetch";

const Home = () => {
  const { data: blogs, isPending, error } = useFetch('https://68972041250b078c20410a01.mockapi.io/notes/database/users');

  return (
    <div className="home">
        {error && <div>{error}</div>}   
        {isPending && <div>Loading...</div>}
        {blogs && <BlogList blogs={blogs} />}
    </div>
  );
}

export default Home;
