"use client"

import { motion } from "framer-motion"

export function HeroVideo() {
	return (
		<section className="relative h-screen w-full overflow-hidden bg-black">
			{/* Background video */}
			<video
				src="https://www.w3schools.com/html/mov_bbb.mp4"
				className="absolute inset-0 h-full w-full object-cover"
				autoPlay
				muted
				loop
				playsInline
				poster="/placeholder.jpg"
			/>

			{/* Dark overlay for readability */}
			<div className="absolute inset-0 bg-black/40" />

			{/* Content Overlay */}
			<div className="relative z-10 flex h-full items-center justify-center">
				<div className="text-center px-4 max-w-4xl mx-auto">
					<motion.h1
						initial={{ opacity: 0, y: 50 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 0.3 }}
						className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
					>
						Experience the
						<span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
							Future
						</span>
					</motion.h1>

					<motion.p
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 0.6 }}
						className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto"
					>
						Immerse yourself in cutting-edge technology with stunning video visuals that set the tone instantly.
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, delay: 0.9 }}
						className="flex flex-col sm:flex-row gap-4 justify-center"
					>
						<button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl">
							Get Started
						</button>
						<button className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-slate-900 font-semibold rounded-lg transition-all duration-300">
							Learn More
						</button>
					</motion.div>
				</div>
			</div>
		</section>
	)
}


