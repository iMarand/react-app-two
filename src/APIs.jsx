import './App.css';
import { useRef } from 'react';
import axios from 'axios';

function APIS() {
    let userNames = useRef();
    let userEmail = useRef();

    function SumbitData(event) {
        event.preventDefault();

        const valueUserNames = userNames.current.value;
        const valueUserEmail = userEmail.current.value;

        const payload = {
            userNames: valueUserNames,
            userEmail: valueUserEmail
        };

        axios.post("https://jsonplaceholder.typicode.com/posts", payload).then(console.log).catch(err => {
            console.error(err)
        });
    }

    
    return (
        <>
            <main>
                <h2>WELCOME TO APIS PAGE</h2>
                <p>Page: APIS PAGE</p>

                <form onSubmit={SumbitData} style={{display: "flex", flexDirection: "column"}}>
                    <input type="text" ref={userNames} placeholder='Enter user names' />
                    <input type="text" ref={userEmail} placeholder='Enter email' />

                    <button type="reset">Reset</button>
                    <button type="submit">Submit Form</button>
                </form>
            </main>
        </>
    )
}

export default APIS;