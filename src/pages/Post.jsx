import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'

function Post() {

    const [post, setPost] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        async function fetchpost() {
            try {

                const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
                setPost(response.data);

            } catch (error) {
                console.error("Error Post:", error);
            }
        }

        fetchpost();
    }, []);
    return (
        <div className='dark:bg-zinc-800 dark:text-white h-full'>
            {post ? (
                <div className='container mx-auto  py-10'>
                    <Link to='/blog'  className='bg-[#CCCCCC] px-5 py-2 rounded-full inline-block my-5 dark:bg-zinc-500 dark:text-white'>Go back</Link>
                    <h2 className='text-3xl font-bold'>{post.title}</h2>
                    <p className='text-xl my-3'>{post.body}</p>
                </div>
           
            ): (
               <p>Loading post...</p>
            )}
        </div>
    )
}

export default Post