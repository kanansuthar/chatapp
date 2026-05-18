import React from 'react';

function Home(props) {
    const user=JSON.parse(localStorage.getItem("user"));

    return (
        <div>
            <h1> Home Page!</h1>
            <h2>Welcome{user?.name}</h2>
        </div>
    );
}

export default Home;