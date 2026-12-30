import "bootstrap/dist/css/bootstrap.min.css";

function Help() {
  return (
    <div className="container-fluid bg-light p-5">

      <div
        className="container-fluid rounded-4 text-white text-center p-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('/your-image.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "350px"
        }}
      >

        <div className="py-4">

          <h1 className="fw-bold display-5">
            We're here to help you.
          </h1>

          <p className="mt-3">
            We're here to help you achieve your goals, overcome challenges and
            <br />
            make every step smoother along the way.
          </p>

          <button className="btn btn-primary rounded-pill px-4 py-3 mt-3">
            Book an Appointment →
          </button>

        </div>

      </div>

    </div>
  );
}

export default Help;