import { useState } from "react";
import Labour from '../src/assets/Carpenter.webp';
import Plumber from '../src/assets/PlumberHome.jpeg'
const aboutContent = {
  mission: {
    paragraph:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. We provide reliable painting and handyman services with quality workmanship.",
    points: ["Guaranteed Quality", "Skilled Professionals"],
  },
  vision: {
    paragraph:
      "Our vision is to make every home and workspace safer, more comfortable, and beautifully maintained through dependable service.",
    points: ["Customer-focused Service", "Better Homes for Everyone"],
  },
};

export default function About() {
  const [activeTab, setActiveTab] = useState("mission");
  const content = aboutContent[activeTab];

  return (
    <section className="container my-4">
      <div className="row align-items-center g-4 rounded-4 bg-white p-3 p-md-5 shadow-sm">
        <div className="col-12 col-lg-6">
          <div className="ratio ratio-4x3 position-relative">
            <img
              src={Plumber}
              alt="Worker providing home services"
              className="position-absolute top-0 start-0 h-75 w-75 rounded-3 object-fit-cover"
            />
            <img
              src={Labour}
              alt="Professional plumber at work"
              className="position-absolute top-50 start-50 h-75 w-50 translate-middle-y rounded-3 object-fit-cover"
            />
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <span className="btn btn-primary rounded-pill   border-primary bg-white px-3 py-2 fw-normal text-primary">
            About Our Company
          </span>

          <h2 className="my-3 fw-semibold">
            Delivering Exceptional Painting Services, Always
          </h2>

          <div className="d-flex w-100 rounded-pill border border-primary p-1">
            <button
              type="button"
              className={`btn w-50 rounded-pill ${activeTab === "mission" ? "btn-primary" : "btn-light"
                }`}
              onClick={() => setActiveTab("mission")}
              aria-pressed={activeTab === "mission"}
            >
              Our Mission
            </button>

            <button
              type="button"
              className={`btn w-50 rounded-pill ${activeTab === "vision" ? "btn-primary" : "btn-light"
                }`}
              onClick={() => setActiveTab("vision")}
              aria-pressed={activeTab === "vision"}
            >
              Our Vision
            </button>
          </div>

          <p className="mt-3 text-secondary">{content.paragraph}</p>

          <ul className="list-unstyled mb-0">
            {content.points.map((point) => (
              <li className="mb-2" key={point}>
                <span className="me-2 text-primary">●</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}