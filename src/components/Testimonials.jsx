import React from "react";
function Testimonials() {
    return(
        <section className="testimonials">
            <h2>Testimonials</h2>
            <p className="subtitle"> What our clients say</p>
            <div className="test-grid">
                {/* CARD 1 */}
                <div className="test-card"></div>
                <p>"Lorem35"</p>
                <h4>Client Name</h4>
            </div>
            <div className="test-card">
            <p>"Amazon work and get experience."</p>
            <h4>Client Name</h4>
            </div>
            {/* card 3 */}
            <div className="test-card">
                <p>"Highly recommended!"</p>
                <h4>Client Name</h4>
            </div>
            <div className="test-card">
                <p>"Very professional service."</p>
                <h4>Client Name</h4>
            </div>
        </section>
    );
}

export default Testimonials;