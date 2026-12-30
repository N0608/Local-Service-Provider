import "bootstrap/dist/css/bootstrap.min.css";

function Footer() {
  return (
    <div className="container-fluid p-3 p-md-4">

      <footer
        className="bg-black text-white rounded-4 p-4 p-md-5"
      >

        <div className="row g-4">

          {/* Company Details */}
          <div className="col-12 col-md-6 col-lg-3">

            <h3 className="fw-bold mb-4">
              <i className="bi bi-arrow-repeat me-2"></i>
              Fixly
            </h3>

            <p className="small">
              Lorem ipsum dolor sit amet
              <br />
              consectetur adipisicing elit
              <br />
              ipsum dolor sit amet.
            </p>

            <h6 className="fw-bold mt-4">
              Social Links
            </h6>

            <div className="d-flex gap-2 mt-3">

              <i className="bi bi-facebook bg-white text-primary rounded-circle p-2"></i>

              <i className="bi bi-twitter-x bg-white text-primary rounded-circle p-2"></i>

              <i className="bi bi-linkedin bg-white text-primary rounded-circle p-2"></i>

              <i className="bi bi-youtube bg-white text-primary rounded-circle p-2"></i>

            </div>

          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-3 col-lg-2">

            <h6 className="fw-bold mb-3">Quick Link</h6>

            <ul className="list-unstyled small">

              <li className="mb-2">Home</li>
              <li className="mb-2">About us</li>
              <li className="mb-2">Services</li>
              <li className="mb-2">Contact Us</li>
              <li className="mb-2">FAQS</li>

            </ul>

          </div>

          {/* Services */}
          <div className="col-6 col-md-3 col-lg-2">

            <h6 className="fw-bold mb-3">Service</h6>

            <ul className="list-unstyled small">

              <li className="mb-2">Drip Detectives</li>
              <li className="mb-2">Leak Stop Specialists</li>
              <li className="mb-2">Pipe Dream Team</li>
              <li className="mb-2">Clear Flow</li>
              <li className="mb-2">Plumbing Service</li>

            </ul>

          </div>

          {/* Opening Time */}
          <div className="col-12 col-md-6 col-lg-3">

            <h6 className="fw-bold mb-3">Opening Time</h6>

            <p className="small">
              <i className="bi bi-clock-fill text-primary me-2"></i>
              Mon-Fri: 9:30am - 21:00pm
            </p>

            <p className="small">
              <i className="bi bi-clock-fill text-primary me-2"></i>
              Sat: 10:00am - 15:00pm
            </p>

            <p className="small">
              <i className="bi bi-clock-fill text-primary me-2"></i>
              On Public Holidays: Closed
            </p>

          </div>

          {/* Contact Us */}
          <div className="col-12 col-md-6 col-lg-2">

            <h6 className="fw-bold mb-3">Contact Us</h6>

            <p className="small">
              <i className="bi bi-telephone-fill text-primary me-2"></i>
              925-645-3762
            </p>

            <p className="small">
              <i className="bi bi-envelope-fill text-primary me-2"></i>
              fixly@gmail.com
            </p>

            <p className="small">
              <i className="bi bi-geo-alt-fill text-primary me-2"></i>
              4096 Modesto
              <br />
              CA 95350, USA
            </p>

          </div>

        </div>

        {/* Bottom Footer */}
        <hr className="border-secondary mt-5" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">

          <p className="small mb-0">
            © 2026 Design and Developed by Themefisher
          </p>

          <div className="d-flex gap-3 small">

            <span>Privacy Policy</span>

            <span>Terms of Service</span>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default Footer;