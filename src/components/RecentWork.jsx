import React from "react";

function RecentWork() {
    return (
        <section className="recent">

            <h2>Recent Work</h2>
            <p className="subtitle">
            Some of my latest projects
            </p>

            <div className="work-grid">

            {/* card 1 */}
            <div className="work-card">
                <img src="https://via.placeholder.com/300" alt="project" />
                <h3>Project Name</h3>
                <button>Know more</button>
            </div>

            {/* card2 */}
            <div className="work-card">
                <img src="https://via.placeholder.com/300" alt="project" />
                <h3>Project Name</h3>
                <button>Know more</button>
            </div>
            </div>
        </section>
    );
}

export default RecentWork;