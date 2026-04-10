import React from "react";

function CaseStudies() {
    return(
        <section className="case">

            <h2>Case Studies</h2>
            <p className="subtitle">
                Solving user & business problems
            </p>
            {/* CARD 1 */}
            <div className="case-row">
                <div className="case-text">
                    <h3>Work Name Here</h3>
                    <p>My Portfolio</p>
                    <button>View case study</button>
                </div>
                <img src="https://via.placeholder.com/300" alt="work" />
            </div>
            {/* CARD 2 */}
            <div className="case-row reverse">
                <img src="https://via.placeholder.com/300" alt="work" />
                <div className="case-text">
                    <h3>Work Name Here</h3>
                    <p>HTML, CSS </p>
                    <button>View case study</button>

                </div>
            </div>
        </section>
    );
}

export default CaseStudies;

