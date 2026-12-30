import { useEffect, useState } from "react";
import { getServices } from "../ApiStore.js";

export default function Services() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);

  useEffect(() => {
    getServices()
      .then((response) => setServices(response.data))
      .catch(() => setError("Services load aagala."));
  }, []);

  const pageCount = Math.ceil(services.length / 3);
  const visibleServices = services.slice(page * 3, page * 3 + 3);

  function changePage(direction) {
    if (pageCount === 0) return;
    setPage((current) => (current + direction + pageCount) % pageCount);
  }

  if (error) return <p className="text-danger">{error}</p>;

  return (
    <section className="container py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h2 className="d-inline-block rounded-3 bg-white p-2 fw-bold">
          Comprehensive
          <br />
          Handyman Services
        </h2>

        <a href="/services" className="btn btn-primary rounded-pill px-3">
          View All Services
        </a>
      </div>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {visibleServices.map((service) => (
          <div className="col" key={service.Id}>
            <div className="h-100">
              <div className="ratio ratio-4x3 overflow-hidden rounded-4">
                <img
                  src={service.Image}
                  alt={service.Title}
                  className="h-100 w-100 object-fit-cover"
                />
              </div>

              <div className="d-flex align-items-center justify-content-between mt-2">
                <h3 className="h6 fw-bold mb-0">{service.Title}</h3>

                <a
                  href={`/services/${service.Id}`}
                  className="btn btn-sm btn-outline-primary rounded-circle"
                  aria-label={`View ${service.Title}`}
                >
                  →
                </a>
              </div>

              <p className="small text-secondary mt-2">
                {service.Description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
        <button
          type="button"
          className="btn btn-outline-primary rounded-circle"
          onClick={() => changePage(-1)}
          disabled={pageCount <= 1}
          aria-label="Previous services"
        >
          ←
        </button>

        {Array.from({ length: pageCount }, (_, index) => (
          <button
            type="button"
            key={index}
            className={`btn btn-sm border-0 p-0 ${
              page === index ? "text-primary" : "text-secondary"
            }`}
            onClick={() => setPage(index)}
            aria-label={`Show service page ${index + 1}`}
          >
            ●
          </button>
        ))}

        <button
          type="button"
          className="btn btn-primary rounded-circle"
          onClick={() => changePage(1)}
          disabled={pageCount <= 1}
          aria-label="Next services"
        >
          →
        </button>
      </div>
    </section>
  );
}