import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [book, setBook] = useState(null);
  const [status, setStatus] = useState("idle");
  const [seconds, setSeconds] = useState(10);
  const [startTimer, setStartTimer] = useState(false);

  useEffect(() => {
    if(!startTimer) return;

    const timerId = setInterval(() => {
      setSeconds((current) => Math.max(current-1, 0))
    }, 1000)
    return () => {
      //cleanup
      clearInterval(timerId);
    }   
  }, [startTimer]);

  useEffect(() => {
    const controller = new AbortController();
    
    async function loadPost() {
      try{
        setStatus("loading");
        const response = await fetch('https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/books/39', {signal: controller.abort});
        const data = await response.json();
        setBook(data.data);
        setStatus("success");
      } catch(error){
        if(error.name === "AbortError"){
          console.log("Fetch aborted");
        } else{
          setStatus("error");
        }
      }
    }
    loadPost();

    return () => {
      controller.abort();
    }
  }, []);

  return (
    <>
      <div>
        <h1> useEffect </h1>
        <h1> {seconds} </h1>
        <button onClick={() => setStartTimer(true)}>Start Timer</button>
        <span> </span>
        <button onClick={() => setStartTimer(false)}>Stop Timer</button>
        <div>
          {book && <h1> {book.etag}</h1>}
        </div>
      </div>
    </>
  )
}

export default App
