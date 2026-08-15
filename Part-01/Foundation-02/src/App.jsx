import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


const name = 'Mansi';

const Shows = [
  {
    id: 1,
    title: "DSA",
    time: "10:00 AM",
    hall: "Hall A"
  },
  {
    id: 2,
    title: "React",
    time: "12:00 PM",
    hall: "Hall B"
  },
  {
    id: 3,
    title: "Development",
    time: "1:00 PM",
    hall: "Hall A"
  },
  {
    id: 4,
    title: "Mobile-Dev",
    time: "4:00 PM",
    hall: "Hall B"
  },
  
]

function App() {

  return (
    <>
      <div className='body'> 
        <h1> Hello {name} from chaiCode! </h1>
        {/* Can't return 2 html tags, hence bind it in a single html tag */}
        <h2> These are the shows of the Day </h2>
        <section className='grid'>
          {Shows.map((show) => (
            <article className='gridChild'>
              <p className='Hall'> {show.hall} </p>
              <h3> {show.title} </h3>
              <p className='time'> {show.time} </p>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}

export default App;
