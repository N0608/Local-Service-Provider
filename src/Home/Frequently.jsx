import React, { useState } from "react";

export default function FAQ() {

    const [active, setActive] = useState(0);

    const questions = [
        {
            question: "How Often Should I Have My Plumbing Inspected?",
            answer: "We recommend regular plumbing inspections to prevent leaks, blockages and other plumbing problems."
        },
        {
            question: "How Do I Choose The Right Masonry Contractor?",
            answer: "Choose an experienced contractor with good reviews and reliable service."
        },
        {
            question: "What Are Some Signs That Masonry Work Needs Repair?",
            answer: "Cracks, water leakage and damaged walls are common signs that masonry work needs repair."
        },
        {
            question: "What Should I Do If My Toilet Is Constantly Running?",
            answer: "Check the toilet flushing system and contact a professional plumber if the problem continues."
        },
        {
            question: "Do You Offer Eco-Friendly Or Sustainable Options For Your Services?",
            answer: "Yes, we provide environmentally friendly materials and sustainable service options."
        }
    ];

    return (

        <section className="container-fluid py-5 px-lg-5 bg-light">

            {/* Heading */}

            <div className="row align-items-center mb-5">

                <div className="col-md-6">
                    <h1 className="fw-bold display-6">
                        Frequently Asked<br />
                        Questions
                    </h1>
                </div>

                <div className="col-md-6">
                    <p className="text-secondary ms-md-auto"
                       style={{ maxWidth: "370px", fontSize: "14px" }}>

                        We pride ourselves on being your trusted local plumbing
                        experts. With 20 years of experience serving your city,
                        our mission is to provide high quality, reliable plumbing
                        services that you can depend on.

                    </p>
                </div>

            </div>

            {/* Main Content */}

            <div className="row g-4">

                {/* Left Image */}

                <div className="col-lg-5 col-md-5">

                    <img
                        src={"src/assets/P"}
                        alt="Plumbing service"
                        className="img-fluid rounded-4 w-100"
                        style={{
                            height: "470px",
                            objectFit: "cover"
                        }}
                    />

                </div>

                {/* Right FAQ */}

                <div className="col-lg-7 col-md-7">

                    <div className="d-flex flex-column gap-3">

                        {questions.map((item, index) => (

                            <div
                                key={index}
                                className={`p-3 rounded-4 ${
                                    active === index
                                    ? "text-white"
                                    : "bg-white text-dark"
                                }`}
                                style={{
                                    background: active === index
                                        ? "#5100f5"
                                        : "white",
                                    cursor: "pointer"
                                }}
                            >

                                {/* Question */}

                                <div
                                    className="d-flex justify-content-between align-items-center"
                                    onClick={() =>
                                        setActive(active === index ? -1 : index)
                                    }
                                >

                                    <h6 className="fw-bold mb-0">
                                        {item.question}
                                    </h6>

                                    <span
                                        className="border rounded-2 px-2 py-0"
                                        style={{
                                            fontSize: "20px"
                                        }}
                                    >
                                        {active === index ? "−" : "+"}
                                    </span>

                                </div>

                                {/* Answer */}

                                {active === index && (

                                    <p className="mt-3 mb-0"
                                       style={{
                                           fontSize: "14px",
                                           lineHeight: "1.7"
                                       }}>

                                        {item.answer}

                                    </p>

                                )}

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </section>

    );
}