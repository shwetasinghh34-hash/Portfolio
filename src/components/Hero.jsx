import React from "react";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-text">
                <h1>Shweta Singh</h1>
                <p>
                    I am a student a 'Kashi Institute of technology', Varanasi, pursuing my MCA. 
                </p>
                <button className="btn"> Let's get started</button>
            </div>
            <div className="hero-img">
                <img src="profile_pic.png" alt="Profile_pic"></img>
            </div>
        </section>
    );
}

export default Hero;