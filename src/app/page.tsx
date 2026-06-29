export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      {/* Header */}
      <header className="bg-gray-900 text-white px-6 py-8 rounded-lg mb-8">
        <h1 className="text-3xl font-bold mb-1">Griffin Starr</h1>
        <p className="text-gray-300 mb-3">
          Business Analytics & Information Systems Student
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-200">
          <a href="mailto:griffin.starr18@gmail.com" className="hover:underline">
            griffin.starr18@gmail.com
          </a>
          <a href="tel:+17039397704" className="hover:underline">
            703-939-7704
          </a>
          <span>Fernandina Beach, FL 32034</span>
        </div>
      </header>

      {/* Summary */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide mb-2">
          Summary
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Highly motivated employee with a desire to take on new challenges.
          Strong work ethic, adaptability, and exceptional interpersonal
          skills. Adept at working effectively unsupervised and quickly
          mastering new skills.
        </p>
      </section>

      {/* Skills */}
      <section className="border-t border-gray-200 pt-6 mt-6">
        <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide mb-4">
          Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {[
            "Project Management",
            "Microsoft Excel",
            "Advanced MS Office Suite Knowledge",
            "Data Entry",
            "Data Evaluation",
            "Problem-Solving Abilities",
            "Courteous Demeanor",
            "Adaptive Team Player",
            "Detail Orientation and Accuracy",
            "Customer Service-Oriented",
          ].map((skill) => (
            <span
              key={skill}
              className="bg-gray-100 text-gray-800 text-sm font-medium px-3 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-gray-200 pt-6 mt-6">
        <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide mb-4">
          Experience
        </h2>

        <div className="mb-6">
          <div className="flex justify-between items-baseline flex-wrap">
            <h3 className="text-lg font-semibold text-gray-900">
              Data Entry Clerk — Seven Starr Group
            </h3>
            <span className="text-sm text-gray-500">06/2021 – 09/2021</span>
          </div>
          <p className="text-sm text-gray-500 mb-1">Gainesville, VA</p>
          <ul className="list-disc list-inside text-gray-700 mt-1 space-y-1">
            <li>
              Input client information into spreadsheets and company
              database to provide leaders with quick access to essential
              client data.
            </li>
            <li>
              Identified and corrected data entry errors to prevent
              duplication across systems.
            </li>
            <li>
              Stored hard copies of data in organized files to optimize
              retrieval.
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-baseline flex-wrap">
            <h3 className="text-lg font-semibold text-gray-900">
              Tunnel Loader Lead — Top Shine Car Wash
            </h3>
            <span className="text-sm text-gray-500">11/2019 – 02/2021</span>
          </div>
          <p className="text-sm text-gray-500 mb-1">Gainesville, VA</p>
          <ul className="list-disc list-inside text-gray-700 mt-1 space-y-1">
            <li>
              Cleaned wheels, tires, hub caps, and wheel covers to protect
              wheels and wheel components from deterioration.
            </li>
            <li>
              Inspected vehicles prior to selected service to identify
              broken, missing, or defective external parts.
            </li>
            <li>
              Monitored operation of cleaning machines and stopped machines
              or notified supervisors when malfunctions occurred.
            </li>
            <li>
              Swept, shoveled, or vacuumed debris or salvageable scrap into
              containers and removed them from work areas.
            </li>
          </ul>
        </div>
      </section>

      {/* Education and Training */}
      <section className="border-t border-gray-200 pt-6 mt-6">
        <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide mb-4">
          Education and Training
        </h2>

        <div className="mb-4">
          <div className="flex justify-between items-baseline flex-wrap">
            <h3 className="text-lg font-semibold text-gray-900">
              University of South Florida
            </h3>
            <span className="text-sm text-gray-500">Tampa, FL</span>
          </div>
          <p className="text-gray-600">
            Bachelor of Science in Business Analytics and Information Systems
          </p>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-baseline flex-wrap">
            <h3 className="text-lg font-semibold text-gray-900">
              Patriot High School
            </h3>
            <span className="text-sm text-gray-500">05/2022</span>
          </div>
          <p className="text-gray-600">High School Diploma — Nokesville, VA</p>
        </div>
      </section>

      {/* Activities and Honors */}
      <section className="border-t border-gray-200 pt-6 mt-6">
        <h2 className="text-xl font-semibold text-gray-900 uppercase tracking-wide mb-4">
          Activities and Honors
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>
            Zeta Beta Tau Fraternity, University of South Florida — member
            since November 2022
          </li>
          <li>
            University of South Florida, National Society of Leadership and
            Success Nominee, Spring Semester 2023
          </li>
          <li>Phi Sigma Theta, National Honor Society Nominee — Spring 2023</li>
          <li>
            The National Society of Collegiate Scholars Nominee — Spring 2023
          </li>
          <li>
            National Honor Society High School Member — 2021/2022 School Year
          </li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 pt-6 mt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Griffin Starr
      </footer>
    </main>
  );
}