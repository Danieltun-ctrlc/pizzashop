import React from "react";
import ReactDOM from  "react-dom/client"

function Header() {
    return (
        <h1>Daniel's pizza shop</h1>
    )
}



function Pizza(props) {
    return (
        <>
        <h2>leepl</h2>
        <img src= {props.path}></img>
        <p>{props.de}</p>
        </>
    )
}

function App() {
    return (
        <>
        <Header />
        <Pizza path="/pizzas/focaccia.jpg" de="nice"/>
        
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />)