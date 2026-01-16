import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';

const UserDetails = () => {
    const users = useLoaderData();
    const {website,username} = users ;
    let params = useParams();
    let navigate = useNavigate();
    console.log()
    return (
        <div>
            
            <h2>userName: <small>{username}</small></h2>
            <p>website: <strong>{website}</strong> </p>
            <button onClick={()=> navigate(-1)}>Go Back</button>
        </div>
    );
};

export default UserDetails;