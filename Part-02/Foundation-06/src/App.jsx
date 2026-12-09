import { useState } from 'react'
import './App.css'
import ManualForm from './ManualForm'
import HookForm from './HookForm'

function App() {
  const [tab, setTab] = useState('manual')

  return (
    <>
      <div> 
        <h1> Getting started with React </h1>
        <div className="form">
          <h1>Job Application</h1>
        </div>
        <div className="Button">
          <button onClick={() => setTab('manual')}> Manual form</button>
          <span> </span>
          <button onClick={() => setTab('ReactHook')}> React hook form </button>
        </div>
        {tab  === 'manual' ? <ManualForm /> : <HookForm />}
      </div>
    </>
  )
}

export default App
