import React, { useState } from "react";

export default function Accordion() {
  const [btnText, setBtnText] = useState("Enable Dark Mode");

  const [wrapperStyle, setWrapperStyle] = useState({
    backgroundColor: "#e6e4e4ff",
  });

  const [myStyle, setMyStyle] = useState({
    color: "black",
    backgroundColor: "white",
  });

  const [btnStyle, setBtnStyle] = useState({
    color: "white",
    backgroundColor: "black",
    border: "2px solid black",
  });

  const toggletheme = () => {
    if (myStyle.color === "black") {
      setMyStyle({
        color: "white",
        backgroundColor: "black",
      });
      setWrapperStyle({
        backgroundColor: "#363535ff",
      });
      setBtnStyle({
        backgroundColor: "gray",
        border: "2px solid gray",
      });
      setBtnText("Enable Light Mode");
    } else {
      setMyStyle({
        color: "black",
        backgroundColor: "white",
      });
      setBtnStyle({
        backgroundColor: "black",
        border: "2px solid black",
      });
      setWrapperStyle({
        backgroundColor: "#e6e4e4ff",
      });
      setBtnText("Enable Dark Mode");
    }
  };

  return (
    <>
      <div className="container mt-5 p-5" style={wrapperStyle}>
        <div className="accordion accordion-flush" id="accordionExample">
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingOne">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
                aria-expanded="false"
                aria-controls="collapseOne"
                style={myStyle}
              >
                Q1. What is Web Development?
              </button>
            </h2>

            <div
              id="collapseOne"
              className="accordion-collapse collapse"
              aria-labelledby="headingOne"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body" style={myStyle}>
                A: Web development refers to the process of designing, building,
                and maintaining websites or web applications. It typically
                includes front-end development, back-end development, and
                database management to deliver a complete digital solution.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="headingTwo">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseTwo"
                aria-expanded="false"
                aria-controls="collapseTwo"
                style={myStyle}
              >
                Q2. What is the role of HTML, CSS, and JavaScript?
              </button>
            </h2>
            <div
              id="collapseTwo"
              className="accordion-collapse collapse"
              aria-labelledby="headingTwo"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body" style={myStyle}>
                A: HTML structures the content, CSS handles layout and visual
                presentation, and JavaScript enables interactivity and dynamic
                behavior. Together, they form the core foundation of modern
                front-end development.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="headingThree">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseThree"
                aria-expanded="false"
                aria-controls="collapseThree"
                style={myStyle}
              >
                Q3. What is responsive web design?
              </button>
            </h2>

            <div
              id="collapseThree"
              className="accordion-collapse collapse"
              aria-labelledby="headingThree"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body" style={myStyle}>
                A: Responsive web design ensures that a website adapts
                seamlessly to different screen sizes and devices. This is
                achieved using flexible layouts, media queries, and responsive
                frameworks like Bootstrap.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="headingFour">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseFour"
                aria-expanded="false"
                aria-controls="collapseFour"
                style={myStyle}
              >
                Q4. Why are frameworks like Bootstrap used?
              </button>
            </h2>
            <div
              id="collapseFour"
              className="accordion-collapse collapse"
              aria-labelledby="headingFour"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body" style={myStyle}>
                A: Frameworks like Bootstrap accelerate development by providing
                pre-built components, consistent styling, and cross-browser
                compatibility. They improve productivity while maintaining UI
                consistency and scalability.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container mt-3">
        <button
          className="btn btn-success"
          onClick={toggletheme}
          style={btnStyle}
        >
          {btnText}
        </button>
      </div>
    </>
  );
}
