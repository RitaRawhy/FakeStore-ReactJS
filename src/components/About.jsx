import React from "react";

function About() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">

          <div className="card border-0 shadow">
            <div className="card-body p-4">

              <h2 className="text-center mb-4 text-primary">
                About Fake Store
              </h2>

              <p className="text-center text-muted mb-4">
                A simple React application using Fake Store API
              </p>

              <div className="mb-4">
                <p>
                  This project is built to demonstrate how to fetch and display
                  data from an external API using <strong>React</strong>.
                </p>
              </div>

              <div className="row text-center mb-4">
                <div className="col-md-6 mb-3">
                  <div className="border rounded p-3 h-100">
                    <h6 className="text-primary">Technologies Used</h6>
                    <p className="mb-0">React, JavaScript, Bootstrap</p>
                  </div>
                </div>

                <div className="col-md-6 mb-3">
                  <div className="border rounded p-3 h-100">
                    <h6 className="text-primary">Main Concepts</h6>
                  </div>
                </div>
              </div>

              <ul className="list-group mb-4">
                <li className="list-group-item">
                  Fetch products from Fake Store API
                </li>
                <li className="list-group-item">
                  Display products dynamically
                </li>
                <li className="list-group-item">
                  Styled using Bootstrap classes
                </li>
              </ul>

              <p className="text-center text-muted mb-0">
                This project is created for learning purposes.
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default About;
