import React, { use } from 'react';


const User2 = ({userPromise}) => {
    // const user2 = useLoaderData();
    // console.log(user2)
    const user = use(userPromise);
    console.log(user)
    return (
        <div>
            <h2>I am User2</h2>
        </div>
    );
};

export default User2;