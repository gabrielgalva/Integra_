"use client";

import React from "react";
import Sidebar from "./candidatura";

export default function Candidature() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 bg-gray-50 p-10 text-black">
        <div className="mb-16">
          <h1 className="text-xl font-bold mb-4">Job Description</h1>
          <p className="text-lg max-w-3xl">
            We are searching for a Laravel developer to build web applications
            for our company. In this role, you will design and create projects
            using <br/> Laravel framework and PHP, and assist the team in delivering
            high-quality web applications, services, and tools for our business.
            <br/> To ensure success as a Laravel developer you should be adept at
            utilizing Laravel&apos;s GUI and be able to design a PHP application from
            start
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xl font-semibold mb-2">Responsibilities:</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Discussing project aims with the client and development team.
              </li>
              <li>Designing and building web applications using Laravel.</li>
              <li>
                Troubleshooting issues in the implementation and debug builds.
              </li>
              <li>
                Working with front-end and back-end developers on projects.
              </li>
              <li>Testing functionality for users and the backend.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">
              {" "}
              Laravel Developer Requirements:
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                A degree in programming, computer science, or a related field.
              </li>
              <li>
                Experience working with PHP, performing unit testing, and
                managing APIs such as REST.
              </li>
              <li>
                A solid understanding of application design using Laravel.
              </li>
              <li>Knowledge of database design and querying using SQL.</li>
              <li>
                Proficiency in HTML and JavaScript. Experience developing in Vue
                is considered a plus.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
