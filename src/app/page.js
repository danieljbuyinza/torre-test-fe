"use client";

import { useEffect, useState } from "react";

export default function Home() {
	const [job, setJob] = useState(null);
	const [person, setPerson] = useState(null);
	const [strengths, setStrengths] = useState([]);
	const [matches, setMatches] = useState(0);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchGenome = async () => {
			try {
				const response = await fetch("http://localhost:4000/genome"); // Your Node endpoint
				if (!response.ok) {
					throw new Error("Failed to fetch");
				}
				const result = await response.json();
				const person = result.person;
				const strengths = result.strengths;

				setPerson(person);
				setStrengths(strengths);
			} catch (err) {
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		fetchGenome();
	}, []);

	useEffect(() => {
		const fetchJob = async () => {
			try {
				const response = await fetch(
					"https://torre.ai/api/suite/opportunities/KWN9n3or"
				); // Your Node endpoint
				if (!response.ok) {
					throw new Error("Failed to fetch");
				}
				const result = await response.json();
				const job = result;
				console.log("Job data:", result);

				setJob(job);
			} catch (err) {
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		fetchJob();
	}, []);

	useEffect(() => {
		const filteredStrengths =
			job?.strengths?.filter((strength) =>
				strengths?.some((s) => s.name === strength.name)
			) || [];

		const strengthCount = filteredStrengths.length;
		setMatches(strengthCount);
	});

	return (
		<>
			<div className="m-8">
				<header className="mb-10">Hello, {person?.name}!</header>

				<main>
					<section className="flex justify-between">
						<section>
							<h2 className="mb-2 text-lg text-teal-500">
								Your Strengths: {strengths?.length}
							</h2>
							<hr className="text-teal-500" />
							<ul className="space-y-2 mt-5">
								{strengths?.map((strength, index) => (
									<li key={index}>
										{index + 1}. {strength.name} ({strength.proficiency})
									</li>
								))}
							</ul>
						</section>
						<section>
							<h2 className="mb-2 text-lg text-teal-500">
								Selected job: {job?.objective}
							</h2>
							<hr className="text-teal-500" />
							<p className="mt-5">{job?.tagline}</p>
							<ul className="space-y-2 my-5">
								{job?.strengths.map((strength, index) => (
									<li key={index}>
										{index + 1}. {strength.name}
									</li>
								))}
							</ul>

							<section>
								<p className="mb-5">
									<span className=" text-teal-500">{matches}</span> of your
									strengths match the{" "}
									<span className=" text-teal-500">
										{job?.strengths.length}
									</span>{" "}
									required skills for this job.
								</p>
								<p className="text-3xl text-teal-500">
									You're a {(matches / job?.strengths.length) * 100}% match for
									it!
								</p>
							</section>
						</section>
					</section>
				</main>
			</div>
		</>
	);
}
