import { useState } from "react";

const stats = [
  { number: "150+", title: "Team member" },
  { number: "100+", title: "Winning award" },
  { number: "700+", title: "Complete project" },
  { number: "684+", title: "Client review" },
];

export default function PlumbingSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      className="container-fluid px-3 px-md-5 py-4"
      style={{
        backgroundColor: "#eeeeee",
        "--bs-primary-rgb": "70, 13, 255",
      }}
    >
      {/* Heading and description */}
      <div className="row align-items-start justify-content-between g-3 mb-4">
        <div className="col-12 col-lg-7">
          <h2 className="fw-bold lh-sm mb-0">
            <span className="d-table bg-white rounded-3 px-2">
              Why We're Your
            </span>
            <span className="d-table bg-white rounded-3 px-2">
              Best Choice for Plumbing
            </span>
          </h2>
        </div>

        <div className="col-12 col-lg-4">
          <p className="small text-secondary mb-0">
            We pride ourselves on being your trusted local plumbing
            experts. With 20 years of experience serving your city,
            our mission is to provide high quality, reliable plumbing
            services for your home or business.
          </p>
        </div>
      </div>

      {/* Image and video */}
      <div className="position-relative">
        <div className="ratio ratio-21x9 rounded-4 overflow-hidden">
          {playing ? (
            <video
              src={"src/assets/Plumbing.videi.mp4"}
              className="w-100 h-100"
              controls
              autoPlay
              playsInline
              onEnded={() => setPlaying(false)}
            />
          ) : (
            <div>
              <img
                src={"src/assets/PlumberHome.jpeg"}
                alt="Professional handyman working"
                className="w-100 h-100 object-fit-cover"
              />

              <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" />
            </div>
          )}
        </div>

        {!playing && (
          <div className="position-absolute bottom-0 end-0 bg-white rounded-top-3 p-2 pb-0 pe-0">
            <button
              type="button"
              className="btn bg-primary text-white rounded-circle p-2"
              onClick={() => setPlaying(true)}
              aria-label="Play video"
            >
              ▶
            </button>
          </div>
        )}

        {playing && (
          <button
            type="button"
            className="btn btn-dark position-absolute top-0 end-0 m-2"
            onClick={() => setPlaying(false)}
          >
            Close
          </button>
        )}
      </div>

      {/* Statistics */}
      <div className="bg-white rounded-3 mt-4 px-3 py-3 py-md-4">
        <div className="row row-cols-2 row-cols-md-4 g-0">
          {stats.map((item, index) => (
            <div
              className="col text-center position-relative py-3"
              key={item.title}
            >
              <h3 className="fw-bold mb-1">{item.number}</h3>
              <p className="small text-secondary fw-semibold mb-0">
                {item.title}
              </p>

              {index < stats.length - 1 && (
                <span className="d-none d-md-block position-absolute end-0 top-50 translate-middle-y h-50 border-end" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}