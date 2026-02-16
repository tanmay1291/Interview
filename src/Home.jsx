import React, { useEffect, useState } from 'react'


const Home = () => {
    const [blogs, setBlogs] = useState([]);

    const fetchData = async () => {
        try {
            const response = await fetch('https://dummyjson.com/posts');
            const data = await response.json();
            // console.log(data);
            setBlogs(data);
        }
        catch (error) {
            console.error('Error fetching data:', error);
        }
    }
  

  useEffect(() => {
    fetchData();
  }, []);
  
    return (
    <div>
      <h1>Home</h1>
      {blogs && blogs.posts && blogs.posts.map((blog) => (
        <div key={blog.id}>
          <h2>{blog.title}</h2>    
          <p>{blog.body}</p>
        </div>
      ))}
    </div>
    

  )
}

export default Home