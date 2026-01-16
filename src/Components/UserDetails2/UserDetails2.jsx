import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {
    const users = use(userPromise);
    const {name,website}=users ;
    return (
        <div>
            <h2>{name}</h2>
            <h3>Website: {website}</h3>
        </div>
    );
};

export default UserDetails2;