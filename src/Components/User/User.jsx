import React, { Suspense, useState } from 'react';
import { Link, Navigate } from 'react-router';
import UserDetails2 from '../UserDetails2/UserDetails2';



const User = ({user}) => {
    const [showInfo,setShowInfo] = useState(false);
    const [isVisited,setVisited] = useState(false);
    const {id,name,email,phone} = user ;

    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());

    const userStyle = {
        border: '2px solid yellow',
        padding: '10px',
        margin: '10px',
        borderRadius: '12px'
    }
    if(isVisited){
       return <Navigate to="/"></Navigate>
    }
    return (
        <div style={userStyle}>
            <p>{name}</p>
            <p>{email}</p>
            <p>{phone}</p>
            <Link to={`/users/${id}`}>User Details</Link>
            <button onClick={()=>setShowInfo(!showInfo)}>{showInfo ? 'Hide Info':'Show Info'}</button>
            {
                showInfo && <Suspense fallback={<span>Loading.........</span>}>
                   <UserDetails2 userPromise={userPromise} ></UserDetails2>
                </Suspense>
            }
            <button onClick={()=>setVisited(true)}>Visited Home</button>
        </div>
    );
};

export default User;