import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';

const PostDetails = () => {
    const post = useLoaderData();
    console.log(post)
    let navigate = useNavigate();
    let params = useParams();
    console.log(params)
    return (
        <div>
            <h1>{params.postId}</h1>
            <h1>{post.title}</h1>
            <button onClick={()=> navigate(-1)}>Go Back</button>
        </div>
    );
};

export default PostDetails;