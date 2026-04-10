import React from "react";

function Contact() {
    return (
        <section className="contact">
            <h2>Get in Touch</h2>
            <p className="subtitle">
                Fill the form below
            </p>
            <div className="form">
                <input type="email" placeholder="Enter your email" />
                <input type="text" placeholder="Enter your mobile no." />
                <textarea placeholder="Your message"></textarea>

                <button>Submit</button>


            </div>
        </section>
    );
}

export default Contact;
