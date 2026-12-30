import { useEffect, useState } from "react";
import { getBlogs } from "../ApiStore.js";

export default function BlogSection() {
    const [blogs, setBlogs] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        getBlogs()
            .then((response) => setBlogs(response.data))
            .catch(() => setError("Blogs load aagala."));
    }, []);

    return (
        <section
            className="container-fluid bg-light px-3 px-md-5 py-5"
            style={{ "--bs-primary-rgb": "70, 13, 255" }}
        >
            <div className="d-flex align-items-center justify-content-between gap-3 mb-4">
                <h2 className="fw-bold mb-0">
                    <span className="d-table bg-white rounded-3 px-3">Read Our</span>
                    <span className="d-table bg-white rounded-3 px-3">
                        Latest Blog &amp; Article
                    </span>
                </h2>

                <button
                    type="button"
                    className="btn bg-primary text-white rounded-pill"
                >
                    View All Blog
                </button>
            </div>

            {error && <p className="text-danger">{error}</p>}

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                {blogs.slice(0, 3).map((blog) => (
                    <div className="col" key={blog.id}>
                        <article className="card h-100 position-relative overflow-visible border border-secondary border-opacity-25 rounded-4">
                            <div className="ratio ratio-4x3 rounded-top-4 overflow-hidden">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-100 h-100 object-fit-cover"
                                />
                            </div>

                            <div className="card-body pe-5 pb-5">
                                <p className="small text-secondary mb-2">
                                    {blog.category} · {blog.readTime} · {blog.date}
                                </p>

                                <h3 className="h5 fw-bold">{blog.title}</h3>
                                <p className="small text-secondary mb-0">{blog.description}</p>
                            </div>

                            <div
                                className="position-absolute bg-light p-2"
                                style={{
                                    right: "-8px",
                                    bottom: "-8px",
                                    borderTopLeftRadius: "24px",
                                    zIndex: 1,
                                }}
                            >
                                <button
                                    type="button"
                                    className="btn bg-primary text-white rounded-circle"
                                    style={{ width: "40px", height: "40px" }}
                                    aria-label={`Open ${blog.title}`}
                                >
                                    ↗
                                </button>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
}