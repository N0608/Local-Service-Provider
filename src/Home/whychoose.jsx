
import "bootstrap/dist/css/bootstrap.min.css";
const features = [
  {
    title: "Full Range of Electrical Services",
    description: "Reliable electrical installation and repair services.",
  },
  {
    title: "Skilled & Experienced Handyman",
    description: "Professional technicians for all your home repairs.",
  },
  {
    title: "Commitment to Safety And Quality",
    description: "Quality workmanship with safety at every step.",
  },
  {
    title: "Reliable & On-Time Service",
    description: "Get dependable service at your scheduled time.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="py-4 py-md-5 px-3 px-md-5"
      style={{
        "--bs-primary-rgb": "70, 13, 255",
        // backgroundColor: "#eeeeee",
      }}
    >
      <div className="bg-white rounded-4 p-4 p-md-5">
        <div className="row g-4 g-xl-5">

          {/* Left side */}
          <div className="col-12 col-lg-5">
            <span className="badge bg-white text-primary border border-primary border-opacity-50 rounded-pill px-3 py-2 fw-normal">
              Why Choose Us
            </span>

            <h2 className="display-6 fw-bold lh-sm mt-2 mb-3">
              why will you choose our best application
            </h2>

            <p className="text-secondary mb-4">
              Get reliable home services from experienced professionals.
              We focus on quality, safety, and timely repairs.
            </p>

            <a
              href="/contact"
              className="btn bg-primary text-white rounded-pill px-4 py-2"
            >
              Get Started →
            </a>
          </div>

          {/* Right side cards */}
          <div className="col-12 col-lg-7">
            <div className="row row-cols-1 row-cols-sm-2 g-3 g-xl-4">
              {features.map((feature) => (
                <div className="col" key={feature.title}>
                  <div className="card h-100 bg-transparent border border-primary border-opacity-50 rounded-4">
                    <div className="card-body d-flex flex-column p-3 p-xl-4">

                      <h3 className="h5 fw-bold">
                        {feature.title}
                      </h3>

                      <p className="small text-secondary mb-3">
                        {feature.description}
                      </p>

                      <a
                        href="/contact"
                        className="text-primary text-decoration-none fw-semibold small mt-auto"
                      >
                        Get Started →
                      </a>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
