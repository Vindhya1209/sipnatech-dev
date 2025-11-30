import React from "react";

const ChairmanAtDesk: React.FC = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* 🖼️ Image Section */}
        <div className="w-full md:w-1/3 flex justify-center">
          <img
            src="/images/chairman.jpg" // 👉 replace with actual image path
            alt="Chairman"
            className="rounded-2xl shadow-xl w-72 h-72 object-cover border-4 border-blue-200 dark:border-blue-800"
          />
        </div>

        {/* 📝 Content Section */}
        <div className="w-full md:w-2/3 text-gray-700 dark:text-gray-300">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 dark:text-blue-400 mb-4">
            Chairman’s Message
          </h2>

          <p className="text-lg leading-relaxed mb-6">
            At <span className="font-semibold text-blue-700 dark:text-blue-400">Sipnatech IT Trainings and Solutions</span>, 
            our journey is driven by a deep commitment to innovation, skill development, 
            and real-world learning. We aim to bridge the gap between academic education 
            and industry expectations by empowering students with hands-on experience 
            and emerging technologies.
          </p>

          <p className="text-lg leading-relaxed mb-6">
            As the Chairman, I take immense pride in guiding a team that constantly 
            works towards transforming aspiring learners into industry-ready professionals. 
            At Sipnatech, we believe that knowledge is most impactful when combined with 
            creativity, consistency, and practical application.
          </p>

          <p className="text-lg italic text-gray-600 dark:text-gray-400 mb-8">
            “Empowering learners, driving innovation, and creating global tech leaders — 
            this is the vision that defines Sipnatech.”
          </p>

          {/* 🧑‍💼 Chairman Info */}
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-blue-700 dark:text-blue-400">
              Mr. G. Kishore
            </h3>
            <p className="text-md text-gray-600 dark:text-gray-400">
              Chairman & Digital Marketing Manager
            </p>
            <p className="text-sm text-gray-500">
              Sipnatech IT Trainings & Solutions, Vijayawada
            </p>
          </div>

          {/* 🎓 Qualifications */}
          <div className="mt-8">
            <h4 className="text-2xl font-semibold text-blue-700 dark:text-blue-400 mb-3">
              Qualification
            </h4>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              🎓 Master of Computer Science — JRNRVU, Rajasthan (2002–2004)
            </p>
          </div>

          {/* 💼 Experience */}
          <div className="mt-8">
            <h4 className="text-2xl font-semibold text-blue-700 dark:text-blue-400 mb-3">
              Professional Experience
            </h4>
            <ul className="list-disc ml-6 space-y-2 text-lg">
              <li>
                <span className="font-semibold">Digital Marketing Manager</span> — 
                Sipnatech IT Trainings & Solutions (2018 – Present)
              </li>
              <li>
                <span className="font-semibold">Business Partner</span> — 
                ExcelR / 360 DigiTMG (2018 – 2021)
              </li>
              <li>
                <span className="font-semibold">Network Administrator</span> — 
                Future Point Technologies, Hyderabad (2015 – 2017)
              </li>
              <li>
                <span className="font-semibold">Senior Technical Support Executive</span> — 
                Ernst & Young Pvt. Ltd. (2012 – 2015)
              </li>
              <li>
                <span className="font-semibold">Lotus Domino Administrator</span> — 
                IBM India, Capgemini & Vyapthi Technologies (2005 – 2012)
              </li>
            </ul>
          </div>

          {/* 🌐 Contact */}
          <div className="mt-10 text-sm text-gray-600 dark:text-gray-400">
            <p>
              📞 <strong>+91 9849578475</strong> | ✉️{" "}
              <a
                href="mailto:Kishore.lotuss@gmail.com"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Kishore.lotuss@gmail.com
              </a>
            </p>
            <p>🌍 Vijayawada, Andhra Pradesh</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChairmanAtDesk;
