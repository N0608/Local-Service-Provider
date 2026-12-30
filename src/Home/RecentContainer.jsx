import { useState, useEffect } from "react";
import { getWorks } from '../ApiStore.js';

export default function RecentWorks() {
  const [works, setWorks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getWorks()
      .then((response) => setWorks(response.data))
      .catch(() => setError("Works load aagala."));
  }, []);

  return (
    <section
      className="container-fluid px-3 px-md-5 py-5"
      style={{
        backgroundColor: "#080909",
        "--bs-primary-rgb": "70, 13, 255",
      }}
    >
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <h2 className="fw-bold text-white lh-sm mb-0">
          Some Recent Works That
          <br />
          Make Us Really Proud
        </h2>
      </div>

      {error && <p className="text-danger">{error}</p>}

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
        {works.map((work) => (
          <div className="col" key={work.Id}>
            <article className="h-100 border border-secondary border-opacity-50 rounded-4 p-2">
              <div className="ratio ratio-4x3 overflow-hidden rounded-3">
                <img
                  src={work.Image}
                  alt={work.Title}
                  className="w-100 h-100 object-fit-cover"
                />
              </div>

              <div className="p-2">
                <h3 className="h6 fw-bold text-white mt-2">
                  {work.Title}
                </h3>

                <p className="small text-light">
                  {work.Description}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}