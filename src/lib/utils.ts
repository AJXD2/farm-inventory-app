import { cubicOut } from 'svelte/easing';

export function cardTransition(node: Element, { delay = 0 }: { delay?: number }) {
	return {
		duration: 400,
		delay,
		easing: cubicOut,
		css: (t: number) => {
			const eased = cubicOut(t);
			return `
					opacity: ${eased};
					transform: translateY(${(1 - eased) * 20}px) scale(${0.9 + eased * 0.1});
				`;
		}
	};
}
