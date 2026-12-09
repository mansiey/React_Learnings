import './App.css';
import AvatarCard from "./components/AvatarCard.jsx";

const avatars = [
  {
    id: 1,
    name: "Nova",
    role: "Navigator",
    power: "Routing",
    initials: "NV",
  },
  {
    id: 2,
    name: "Flux",
    role: "State Keeper",
    power: "useState",
    initials: "FX",
  },
  {
    id: 3,
    name: "Memo",
    role: "Optimizer",
    power: "Memoization",
    initials: "MM",
  },
];


function Shell({title, children}){
  return(
    <section>
      <p> Reusable Shell </p>
      <h2> {title} </h2>
      {children}     
    </section>
  )
}
// {children}: Reserved prop value => You can write multiple tags as a child inside this function call now

function App() {

  return (
    <>
      <div>
        <h1>Children in React</h1>
        <Shell title="Tutor" children={"TestChildren"} />
        <h1> Hello, This is Mansi!</h1>
        <section>
          {avatars.map((avatar) => (
            <AvatarCard
            key={avatar.id}
            avatar={avatar}
            level={avatar.id === 1 ? "pro" : undefined}
            />
          ))}
        </section>
      </div>
    </>
  )
}

export default App
