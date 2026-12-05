import {useState, useEffect} from 'react'
import { Container, PostCard } from '../components'
import appwriteService from "../appwrite/config";

function AllPosts() {
    const [posts, setPosts] = useState([])
    const [loadError, setLoadError] = useState(false)

    useEffect(() => {
        let isMounted = true

        appwriteService.getPosts([]).then((result) => {
            if (!isMounted) return

            if (result) {
                setPosts(result.rows)
            } else {
                setLoadError(true)
            }
        })

        return () => {
            isMounted = false
        }
    }, [])

    if (loadError) {
        return (
            <div className='w-full py-8 text-center'>
                <Container>
                    <h1 className='text-2xl font-bold'>Unable to load posts.</h1>
                </Container>
            </div>
        )
    }

  return (
    <div className='w-full py-8'>
        <Container>
            <div className='flex flex-wrap'>
                {posts.map((post) => (
                    <div key={post.$id} className='p-2 w-1/4'>
                        <PostCard {...post} />
                    </div>
                ))}
            </div>
            </Container>
    </div>
  )
}

export default AllPosts