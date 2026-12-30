import { useEffect, useState } from "react";
import { getTestimonials } from "../ApiStore.js";

export default function Testimonials() {
  const [reviews, setReviews] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTestimonials()
      .then((response) => setReviews(response.data))
      .catch(() => setError("Reviews load aagala."))
      .finally(() => setLoading(false));
  }, []);

  function previousReview() {
    setIndex((current) => (current - 1 + reviews.length) % reviews.length);
  }

  function nextReview() {
    setIndex((current) => (current + 1) % reviews.length);
  }

  if (loading) {
    return <p className="text-center py-5">Loading reviews...</p>;
  }

  if (error) {
    return <p className="text-center text-danger py-5">{error}</p>;
  }

  if (reviews.length === 0) {
    return <p className="text-center py-5">Reviews available illa.</p>;
  }

  const review = reviews[index];

  return (
    <section
      className="container-fluid bg-light px-3 px-md-5 py-5"
      style={{ "--bs-primary-rgb": "70, 13, 255" }}
    >
      <div className="row align-items-center justify-content-between g-3 mb-4">
        <div className="col-12 col-lg-6">
          <h2 className="fw-bold">
            <span className="d-table bg-white rounded-3 px-3">
              What Our Client Say
            </span>
            <span className="d-table bg-white rounded-3 px-3">
              About Us
            </span>
          </h2>
        </div>

        <p className="col-12 col-lg-5 small text-secondary mb-0">
          We pride ourselves on being your trusted local plumbing experts.
          Our mission is to provide reliable services for your home or business.
        </p>
      </div>

      <div className="bg-white rounded-4 p-4 p-md-5">
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-4 col-lg-3">
            <img
              src={review.Image}
              alt={review.Name}
              className="img-fluid w-100 rounded-4 border-start border-primary border-4"
            />
          </div>

          <div className="col-12 col-md-8 col-lg-9">
            <div className="display-1 text-primary opacity-25 lh-1">“</div>

            <h3 className="h4 fw-bold">Proof In Every Word!</h3>

            <p className="text-primary fs-4 mb-3">
              {"★".repeat(Number(review.Rating) || 5)}
            </p>

            <p className="text-secondary mb-5">{review.Quote}</p>

            <div className="d-flex justify-content-between align-items-center gap-3">
              <div>
                <h4 className="h5 fw-bold mb-1">{review.Name}</h4>
                <p className="small text-secondary mb-0">{review.Role}</p>
              </div>

              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn bg-primary text-white rounded-circle"
                  onClick={previousReview}
                  aria-label="Previous review"
                >
                  ←
                </button>

                <button
                  type="button"
                  className="btn bg-primary text-white rounded-circle"
                  onClick={nextReview}
                  aria-label="Next review"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}