import './App.css';
import axios from 'axios';
import { useRef, useState, useEffect } from 'react';

function Dictionary() {
    let userInput = useRef(0);
    let [resultArray, updateResultArray] = useState([]);



    useEffect(function() {
        axios.get("https://api.dictionaryapi.dev/api/v2/entries/en/hello").then(data => {
            updateResultArray(resultArray = [data.data]);
        }).catch(err => {
            console.error(err);
        });
    }, []);

    const SearchWord = function() {
        console.log(userInput.current.value);

        axios.get("https://api.dictionaryapi.dev/api/v2/entries/en/" + userInput.current.value).then(data => {
            updateResultArray(resultArray = [data.data]);
        }).catch(err => {
            console.error(err);
        });
    }
    
    return (
        <>
            {resultArray.length === 0 ? <p>Loading.....</p> :
                <main>
                    <h2>Welcome to dictionary, Search some simple words</h2>
                    <input ref={userInput} id="input" style={{ height: "30px", padding: "10px" }} type="text" placeholder='Search Any Word' />
                    <button onClick={SearchWord}>Search</button>

                    <div>
                        <p>Result of the word</p>
                        <h2>The Word Searched is "{resultArray[0][0].word}"</h2>

                        {resultArray[0][0].meanings.map((data, index) => {
                            return <p key={index}> {data.definitions[0].definition} </p>
                        })}

                    </div>
                </main>
            }
        </>
    )
}

export default Dictionary;