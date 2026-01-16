import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({post}) => {
    const {id,title,body} = post ;
    const poststyle = {
        border: '2px solid green',
        margin: '10px',
        padding: '10px',
        borderRadius: '12px'
    }

    let navigate = useNavigate();

    const handleNagivateBtn = () => {
        navigate(`/posts/${id}`)

    }
    return (
        <div style={poststyle}>
            <h2>{title}</h2>
            <p>{body}</p>
            {/* <Link to={`/posts/${id}`}>
            <button>Post Details</button></Link> */}
            <button  onClick={handleNagivateBtn}>Details of: {id}</button>
        </div>
    );
};

export default Post;