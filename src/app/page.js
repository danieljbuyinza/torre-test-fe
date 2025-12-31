"use client";

import { useEffect, useState } from "react";

export default function Home() {
	const [person, setPerson] = useState(null);
	const [strengths, setStrengths] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchData = async () => {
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

		fetchData();
	}, []);

	return (
		<>
			<div className="m-8">
				<header className="mb-10">Hello, {person?.name}!</header>

				<main>
					<section className="flex justify-between">
						<section>
							<h2 className="mb-2 text-lg text-teal-500">
								Your Strengths ({strengths.length})
							</h2>
							<hr className="text-teal-500" />
							<ul className="space-y-2 mt-5">
								{strengths.map((strength, index) => (
									<li key={index}>
										{index + 1}. {strength.name} ({strength.proficiency})
									</li>
								))}
							</ul>
						</section>
						<section>
							<h2 className="text-lg">Jobs</h2>
							<hr />
							<p>Available</p>
						</section>
					</section>
				</main>
			</div>
		</>
	);
}
