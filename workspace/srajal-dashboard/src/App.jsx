import { useMemo, useState } from 'react'

const sections = [
	{ id: 'about', label: 'About' },
	{ id: 'skills', label: 'Skills' },
	{ id: 'projects', label: 'Projects' },
	{ id: 'activity', label: 'Activity' },
	{ id: 'contact', label: 'Contact' },
]

function SectionHeading({ title, subtitle }) {
	return (
		<div className="flex items-end justify-between mb-4">
			<div>
				<h2 className="text-xl font-semibold tracking-tight">{title}</h2>
				{subtitle && <p className="text-sm text-neutral-400 mt-1">{subtitle}</p>}
			</div>
		</div>
	)
}

function StatCard({ label, value, accent }) {
	return (
		<div className="glass rounded-xl p-4 card-hover">
			<p className="text-neutral-400 text-sm">{label}</p>
			<p className={`mt-2 text-2xl font-semibold ${accent ? 'text-brand-soft' : ''}`}>{value}</p>
		</div>
	)
}

function SkillTag({ name }) {
	return (
		<span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-sm text-neutral-200 card-hover inline-flex items-center gap-1">
			<span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-soft"></span>
			{name}
		</span>
	)
}

function ProjectCard({ title, description, tags, link }) {
	return (
		<a href={link} target="_blank" rel="noreferrer" className="block glass rounded-xl p-4 card-hover">
			<h3 className="font-semibold">{title}</h3>
			<p className="text-sm text-neutral-400 mt-1">{description}</p>
			<div className="flex flex-wrap gap-2 mt-3">
				{tags.map((t) => (
					<SkillTag key={t} name={t} />
				))}
			</div>
		</a>
	)
}

function Header({ active, setActive }) {
	return (
		<header className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/70 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/50">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<div className="h-8 w-8 rounded bg-brand/20 border border-brand/30 grid place-items-center">
						<span className="text-brand-soft font-bold">SV</span>
					</div>
					<div>
						<p className="text-sm text-neutral-400 leading-tight">Welcome back</p>
						<p className="font-semibold leading-tight">Srajal Vishwakarma</p>
					</div>
				</div>
				<nav className="hidden md:flex items-center gap-4">
					{sections.map((s) => (
						<button
							key={s.id}
							onClick={() => setActive(s.id)}
							className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${active === s.id ? 'bg-white/10 text-white' : 'text-neutral-300 hover:text-white hover:bg-white/5'}`}
						>
							{s.label}
						</button>
					))}
				</nav>
			</div>
		</header>
	)
}

function App() {
	const [active, setActive] = useState('about')
	const skillList = useMemo(() => (
		[
			'HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'PHP', 'Tailwind CSS', 'Git', 'REST APIs'
		]
	), [])

	return (
		<div className="min-h-full">
			<Header active={active} setActive={setActive} />
			<main className="relative">
				<div className="absolute inset-0 bg-grid pointer-events-none" aria-hidden="true"></div>
				<div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
					<section className="lg:col-span-2 space-y-6">
						<div className="glass rounded-2xl p-6">
							<div className="flex items-center justify-between gap-4">
								<div>
									<h1 className="text-2xl font-bold">Hi, I’m Srajal Vishwakarma</h1>
									<p className="text-neutral-400 mt-2">Final-year B.Tech CSE @ RGPV, Intern @ ADRS Technology</p>
								</div>
								<a href="mailto:srajalvishwakarma@example.com" className="px-4 py-2 rounded-lg bg-brand text-white font-medium card-hover">
									Contact Me
								</a>
							</div>
							<p className="text-neutral-300 mt-4">
								I build modern web apps with a balance of functionality and clean, responsive UI/UX. I enjoy full‑stack development and exploring Machine Learning, Computer Networks, and Compiler Design.
							</p>
						</div>

						<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
							<StatCard label="Projects" value="10+" accent />
							<StatCard label="Internship" value="ADRS Tech" />
							<StatCard label="Focus" value="Full‑Stack" />
							<StatCard label="Hobby" value="Badminton" />
						</div>

						<div className="space-y-3">
							<SectionHeading title="Highlighted Projects" subtitle="A few things I loved building" />
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<ProjectCard
									title="Service Provider Platform"
									description="A platform connecting users with local service providers with booking and reviews."
									tags={["React.js", "Node.js", "MongoDB"]}
									link="#"
								/>
								<ProjectCard
									title="Online Voting System"
									description="Secure, role‑based voting with real‑time tallying and audit logs."
									tags={["PHP", "MySQL", "Tailwind CSS"]}
									link="#"
								/>
								<ProjectCard
									title="Real Estate Website"
									description="Property listings with advanced filters, maps, and responsive design."
									tags={["React.js", "Express", "MongoDB"]}
									link="#"
								/>
								<ProjectCard
									title="Image Converter Tool"
									description="Convert and optimize images in the browser with a sleek UI."
									tags={["JavaScript", "Canvas", "UI/UX"]}
									link="#"
								/>
							</div>
						</div>
					</section>

					<aside className="space-y-6">
						<div className="glass rounded-2xl p-6">
							<SectionHeading title="Skills" subtitle="Tech I use regularly" />
							<div className="flex flex-wrap gap-2">
								{skillList.map((s) => (
									<SkillTag key={s} name={s} />
								))}
							</div>
						</div>

						<div className="glass rounded-2xl p-6">
							<SectionHeading title="Recent Activity" subtitle="What I’m up to" />
							<ul className="space-y-3">
								{[
									{ t: 'Contributed UI refinements to a portfolio project', d: '2 days ago' },
									{ t: 'Explored ML basics for an upcoming side project', d: '1 week ago' },
									{ t: 'Practiced competitive badminton', d: '2 weeks ago' },
								].map((i, idx) => (
									<li key={idx} className="flex items-start gap-3">
										<span className="mt-1 h-2 w-2 rounded-full bg-brand-soft"></span>
										<div>
											<p className="text-sm">{i.t}</p>
											<p className="text-xs text-neutral-500">{i.d}</p>
										</div>
									</li>
								))}
							</ul>
						</div>

						<div className="glass rounded-2xl p-6">
							<SectionHeading title="Contact" subtitle="Let’s collaborate" />
							<div className="space-y-3 text-sm">
								<p>Email: <a className="text-brand-soft hover:underline" href="mailto:srajalvishwakarma@example.com">srajalvishwakarma@example.com</a></p>
								<p>LinkedIn: <a className="text-brand-soft hover:underline" target="_blank" rel="noreferrer" href="#">linkedin.com/in/srajal</a></p>
								<p>GitHub: <a className="text-brand-soft hover:underline" target="_blank" rel="noreferrer" href="#">github.com/srajal</a></p>
							</div>
						</div>
					</aside>
				</div>
			</main>
		</div>
	)
}

export default App
