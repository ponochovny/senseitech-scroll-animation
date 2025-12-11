import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

document.addEventListener('DOMContentLoaded', () => {
	gsap.registerPlugin(ScrollTrigger)

	const lenis = new Lenis()
	lenis.on('scroll', ScrollTrigger.update)
	gsap.ticker.add((time) => {
		lenis.raf(time * 1000)
	})
	gsap.ticker.lagSmoothing(0)

	const spotlightImgFinalPos = [
		[-140, -140],
		[40, -130],
		[-160, 40],
		[20, 30],
	]

	const spotlightImages = document.querySelectorAll('.spotlight-img')

	ScrollTrigger.create({
		trigger: '.spotlight',
		start: 'top top',
		end: `+${window.innerHeight * 6}px`,
		pin: true,
		pinSpacing: true,
		scrub: 1,
		onUpdate: (self) => {
			const progress = self.progress

			const initialRotations = [5, -3, 3.5, -1]
			const phaseOneStartOffsets = [0, 0.1, 0.2, 0.3]

			spotlightImages.forEach((img, index) => {
				const initialRotation = initialRotations[index]
				const phase1Start = phaseOneStartOffsets[index]
				const phase1End = Math.min(
					phase1Start + (0.45 - phase1Start) * 0.9,
					0.45
				)

				let x = -50
				let y, rotation

				if (progress < phase1Start) {
					y = 200
					rotation = initialRotation
				} else if (progress <= 0.45) {
					let phase1Progress

					if (progress >= phase1End) {
						phase1Progress = 1
					} else {
						const linearProgress =
							(progress - phase1Start) / (phase1End - phase1Start)
						phase1Progress = 1 - Math.pow(1 - linearProgress, 3)
					}

					y = 200 - phase1Progress * 250
					rotation = initialRotation
				} else {
					y = -50
					rotation = initialRotation
				}

				gsap.set(img, {
					transform: `translate(${x}%, ${y}%) rotate(${rotation}deg)`,
				})
			})
		},
	})
})
