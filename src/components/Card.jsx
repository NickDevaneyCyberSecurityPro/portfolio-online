import App from "../App";

export default function Card() {

    return (
        <div className="card-container">
            <img className="img-card" src="https://placehold.jp/3d4070/ffffff/150x150.png" alt="placeholder text replace here." title="This is where my image goes." />
            <h2 className="title-card">I am so and so.</h2>
            <p className="info-card">This is my profile.</p>
            <button className="button-card">View my profile</button>
        </div>
    );
}