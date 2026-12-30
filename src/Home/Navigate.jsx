import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
export default function Navigate() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top fixly-navbar">
      <div className="container-fluid px-4 px-lg-5">
        <a className="navbar-brand fw-bold" href="/">
          Fixly
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#fixlyNavigation"
          aria-controls="fixlyNavigation"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="fixlyNavigation">
          <div className="navbar-nav mx-lg-auto gap-lg-3">
            <a className="nav-link" href="/">Home</a>
            <a className="nav-link" href="/about">About us</a>
            <a className="nav-link" href="/services">Services</a> 
            <a className="nav-link" href="/blog">Blog</a>
            <a className="nav-link" href="/pages">Pages</a>
          </div>
          <a className="btn btn-primary rounded-pill fixly-talk mt-3 mt-lg-0" href="/contact">
            Log in
          </a>
        </div>
      </div>
    </nav>
  );
}