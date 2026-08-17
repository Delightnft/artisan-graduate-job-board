const About = () => {
  return (
    <div className="min-h-[calc(100vh-72px)] bg-gray-50">

      {/* Hero Section */}
      <section className="bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">

          <h1 className="text-4xl md:text-5xl font-bold">
            About Job Board
          </h1>

          <p className="mt-5 max-w-3xl mx-auto text-lg text-blue-100 leading-relaxed">
            A platform built to make finding jobs and connecting with
            employers simpler, faster, and more accessible.
          </p>

        </div>
      </section>

      {/* Purpose */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10">

          <h2 className="text-3xl font-bold text-gray-900">
            Our Purpose
          </h2>

          <p className="mt-5 text-gray-600 leading-8">
            Job Board is designed to bridge the gap between people
            looking for employment and organizations looking for
            qualified candidates.
          </p>

          <p className="mt-4 text-gray-600 leading-8">
            The platform provides a centralized place where employers
            can publish job opportunities, manage their listings,
            review applications, and make decisions about candidates.
            At the same time, job seekers can discover available
            opportunities, search for suitable positions, submit
            applications, and track their application status.
          </p>

          <p className="mt-4 text-gray-600 leading-8">
            By bringing both sides of the recruitment process together,
            Job Board aims to reduce the difficulty of searching for
            opportunities and simplify the process of connecting
            employers with potential employees.
          </p>

        </div>

        {/* How It Works */}
        <div className="mt-10">

          <h2 className="text-3xl font-bold text-gray-900 text-center">
            How Job Board Works
          </h2>

          <p className="mt-3 text-center text-gray-500">
            A simple process for both job seekers and employers.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-10">

            {/* Job Seekers */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">

              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600 mb-5">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-4.35-4.35m2.35-5.65a8 8 0 11-16 0 8 8 0 0116 0z"
                  />
                </svg>
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                For Job Seekers
              </h3>

              <div className="mt-6 space-y-5">

                <div>
                  <h4 className="font-semibold text-gray-900">
                    1. Create an Account
                  </h4>

                  <p className="mt-1 text-sm text-gray-600 leading-6">
                    Register as a job seeker and create your account.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    2. Search for Jobs
                  </h4>

                  <p className="mt-1 text-sm text-gray-600 leading-6">
                    Browse available jobs and search by job title,
                    company, or location.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    3. Apply
                  </h4>

                  <p className="mt-1 text-sm text-gray-600 leading-6">
                    Submit an application and provide a cover letter
                    when required.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    4. Track Applications
                  </h4>

                  <p className="mt-1 text-sm text-gray-600 leading-6">
                    Monitor your applications and see whether they are
                    pending, accepted, or rejected.
                  </p>
                </div>

              </div>

            </div>

            {/* Employers */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">

              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-100 text-green-600 mb-5">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h6m-6 4h6m-6 4h6"
                  />
                </svg>
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                For Employers
              </h3>

              <div className="mt-6 space-y-5">

                <div>
                  <h4 className="font-semibold text-gray-900">
                    1. Create an Employer Account
                  </h4>

                  <p className="mt-1 text-sm text-gray-600 leading-6">
                    Register as an employer and access employer
                    features.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    2. Post Jobs
                  </h4>

                  <p className="mt-1 text-sm text-gray-600 leading-6">
                    Publish job opportunities with relevant details
                    such as title, company, and location.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    3. Review Applicants
                  </h4>

                  <p className="mt-1 text-sm text-gray-600 leading-6">
                    View candidates who have applied for your posted
                    jobs and review their applications.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900">
                    4. Manage Applications
                  </h4>

                  <p className="mt-1 text-sm text-gray-600 leading-6">
                    Update application statuses by accepting or
                    rejecting candidates.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Platform Features */}
        <div className="mt-16">

          <h2 className="text-3xl font-bold text-gray-900 text-center">
            Platform Features
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-gray-900">
                Job Search
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-6">
                Search and discover available employment
                opportunities.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-gray-900">
                Job Management
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-6">
                Employers can create, edit, and manage their job
                listings.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-gray-900">
                Online Applications
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-6">
                Job seekers can apply directly to available
                positions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-gray-900">
                Application Tracking
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-6">
                Applicants can monitor the status of their
                applications.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-gray-900">
                Applicant Management
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-6">
                Employers can review candidates and manage their
                applications.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-gray-900">
                Secure Authentication
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-6">
                User accounts are protected through authenticated
                access and role-based permissions.
              </p>
            </div>

          </div>

        </div>

        {/* Closing */}
        <div className="mt-16 bg-blue-50 border border-blue-100 rounded-2xl p-8 text-center">

          <h2 className="text-2xl font-bold text-gray-900">
            Connecting Opportunities With Talent
          </h2>

          <p className="mt-3 max-w-2xl mx-auto text-gray-600 leading-7">
            Whether you are searching for your next opportunity or
            looking for the right candidate, Job Board provides a
            straightforward place to begin the recruitment journey.
          </p>

        </div>

      </section>
    </div>
  );
};

export default About;