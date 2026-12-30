import Labour from "./assets/Labours-Home.avif";
import Plumber from "./assets/PlumberHome.jpeg";

const partners = [
  { icon: "✺", name: "Logoipsum", color: "text-warning" },
  { icon: "◆", name: "Logoipsum", color: "text-danger" },
  { icon: "◉", name: "Logoipsum", color: "text-primary" },
  { icon: "✿", name: "Logoipsum", color: "text-info" },
  { icon: "ϟ", name: "Logoipsum", color: "text-danger" },
];

export default function Sustainable() {
  return (
    <main className="bg-light">
      <section className="container-fluid px-3 px-md-4 py-3">
        <div className="position-relative d-flex align-items-center overflow-hidden rounded-4 py-5">
          <img
            src={Labour}
            alt="Handyman inspecting a project"
            className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
          />

          <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" />

          <div className="container position-relative py-5">
            <div className="row align-items-center">
              <div className="col-12 col-lg-7 text-white py-15">
                <h1 className="display-4 fw-bold lh-1 mb-3">
                  Sustainable{" "}
                  <img
                    src={Plumber}
                    alt=""
                    width="125"
                    height="44"
                    className="rounded-pill object-fit-cover align-middle"
                  />
                  <br />
                  Handyman Solution
                </h1>

                <p className="col-lg-10 mb-4">
                  Our expert electricians tackle every project with innovation
                  and expertise. From simple repairs to complex installations,
                  we’re the trusted partner you need.
                </p>

                <a href="/contact" className="btn btn-primary rounded-pill px-4 py-3">
                  Book an Appointment <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid bg-white py-4">
        <div className="container">
          <div className="d-flex align-items-center gap-3 mb-4 text-secondary">
            <hr className="flex-grow-1 opacity-25" />
            <span className="text-center text-nowrap">
              Trusted by 4,000+ companies
            </span>
            <hr className="flex-grow-1 opacity-25" />
          </div>

          <div className="row row-cols-2 row-cols-sm-3 row-cols-lg-5 align-items-center justify-content-center g-4">
            {partners.map((partner) => (
              <div className="col" key={`${partner.name}-${partner.icon}`}>
                <div className="d-flex align-items-center justify-content-center gap-2 fw-bold">
                  <span className={`fs-3 ${partner.color}`} aria-hidden="true">
                    {partner.icon}
                  </span>
                  <span>{partner.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}