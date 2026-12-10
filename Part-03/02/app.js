import React from "https://esm.sh/react@19.2.0";
import { createRoot } from "https://esm.sh/react-dom@19.2.0/client";


//function -> component
//No props -> Dumb components
const Chai = (props) => {
    return React.createElement(
        "div", {},
        React.createElement("h1", null, props.name || "Chai"),
        React.createElement("p", null, props.desc || " Demo component"),

    );
}

const App = () => {
    return React.createElement(
        "div", {
        className: "container"
    },
        [
            React.createElement("h1", null, "Hello, React!"),
            React.createElement(Chai, {
                name: "Masala Chai",
                desc: "A simple react component"
            }),
        ]
    );
};



const container = document.getElementById("root");
const root = createRoot(container);

root.render(React.createElement(App));