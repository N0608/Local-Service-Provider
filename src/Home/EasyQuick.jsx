const steps = [
  {
    title: "Register For Work",
    description: "Client intake and information gathering. Creating a new project file or ticket.",
    icon: "register",
  },
  {
    title: "Inspect & Analyze",
    description: "Reviewing provided materials or data. Conducting site visits or inspections.",
    icon: "inspect",
  },
  {
    title: "Work Processing",
    description: "Performing the tasks outlined in the analysis. Creating deliverables or products.",
    icon: "work",
  },
  {
    title: "Handover Clients",
    description: "Presenting the deliverables or results. Providing documentation or reports.",
    icon: "gift",
  },
];

const icons = {
  register: (
    <>
      <rect x="5" y="4" width="14" height="18" rx="2" />
      <rect x="9" y="2" width="6" height="4" rx="1" />
      <path d="M8 12h8M8 16h6" />
    </>
  ),
  inspect: (
    <>
      <circle cx="10" cy="10" r="6" />
      <path d="m14.5 14.5 6 6M7 10h6M10 7v6" />
    </>
  ),
  work: (
    <>
      <path d="m9 3 1 3h4l1-3 4 2-1 3 2 3 3 1-1 4-3-1-3 2-1 4h-5l-1-4-3-2-3 1-1-4 3-1 2-3-1-3z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  gift: (
    <>
      <rect x="3" y="9" width="18" height="4" rx="1" />
      <path d="M5 13v8h14v-8M12 9v12" />
      <path d="M12 9C4 9 5 2 9 4c2 1 3 5 3 5Zm0 0c8 0 7-7 3-5-2 1-3 5-3 5Z" />
    </>
  ),
};

function StepIcon({ name }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function QuickSteps() {
  return (
    <section
      className="px-3 px-md-5 py-5"
      style={{
        // backgroundColor: "#eeeeee",
        "--bs-primary-rgb": "70, 13, 255",
      }}
    >
      <div className="text-center mb-5">
        <span className="badge text-primary bg-white border border-primary border-opacity-50 rounded-pill px-3 py-2 fw-normal">
          Quality Handyman Solution
        </span>

        <h2 className="display-6 fw-bold mt-2 mb-0">
          Easy Quick Following Steps
        </h2>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
        {steps.map((step, index) => (
          <div className="col" key={step.title}>
            <article className="h-100 bg-white border border-secondary border-opacity-25 rounded-4 px-3 py-4">
              <div
                className={`d-inline-flex align-items-center justify-content-center rounded-circle p-2 mb-3 ${
                  index === 0
                    ? "bg-primary text-white"
                    : "bg-primary bg-opacity-10 text-primary"
                }`}
              >
                <StepIcon name={step.icon} />
              </div>

              <h3 className="h5 fw-bold">{step.title}</h3>

              <p className="small text-secondary mb-0">
                {step.description}
              </p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}