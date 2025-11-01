import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';



function Blog() {

    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [hasmore, setHasmore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [showScrollTop, setShowScrollTop] = useState(false);
    const LIMIT = 5;

    const fetchPosts = async (pagenumber) => {
        setLoading(true);
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
                params: {
                    _limit: LIMIT,
                    _page: pagenumber
                }
            });

            if (response.data.length > 0) {
                setPosts(prev => [...prev, ...response.data]);
                setHasmore(true);

            } else {
                setHasmore(false);
            }
        } catch (error) {
            console.error("Eror loading", error);
        }
        setLoading(false);
    }

    useEffect(() => {
        fetchPosts(page);
    }, [page]);

    const handleLoadmore = () => {
        setPage(prev => prev + 1);
    }


    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 500) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };



    console.log(posts);


    return (
        <div className=' dark:bg-zinc-800 dark:text-white'>
            <section className='container mx-auto py-20'>

                <h2 className='text-3xl font-bold'>Blog</h2>

                {posts.map(post => (
                    <div className='border border-[#CCCCCC] rounded-xl p-10 mt-10  dark:bg-zinc-600 dark:text-white' key={post.id}>
                        <h3 className='text-4xl font-bold'>{post.title}</h3>
                        <p className='my-5'>{post.body}</p>
                        <Link className='text-[#61DAFB]' to={`/blog/post/${post.id}`}>Read more</Link>
                    </div>
                ))}

                {loading && <p className='mt-5'>Loading...</p>}

                {!loading && hasmore && (
                    <div className='text-center mt-10 '>
                        <button onClick={handleLoadmore} className='px-6 py-2 bg-sky-300 rounded-full cursor-pointer dark:bg-zinc-600 dark:text-white'>Laod more</button>
                    </div>

                )}

                {!hasmore && !loading && (
                    <p className='mt-10 text-center text-gray-500'>No more post to load.</p>
                )}

                {showScrollTop && (
                    <button className='px-6 py-2 bg-blue-500 rounded-full cursor-pointer fixed bottom-10 right-10 dark:bg-zinc-600 dark:text-white' onClick={scrollToTop}>Back to top</button>
                )}
            </section>
        </div>
    )
}

export default Blog