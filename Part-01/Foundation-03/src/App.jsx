import './App.css'


function Shell({title, children}){
  return(
    <section>
      <p> Reusable Shell </p>
      <h2> {title} </h2>
      {children}
    </section>
  )
}

function Avatar(){

}



function App() {

  return (
    <>
      <div>
        <h1> Hello, This is Mansi!</h1>
      </div>
    </>
  )
}

export default App
