export type Lang = 'cs' | 'en';

export const PLANNER_DOWNLOAD = 'https://github.com/zemekoule/virtualtruck-planner/releases/latest';
export const APP_URL = 'https://virtualtruck.online';
export const REPOS = {
	plugin: 'https://github.com/zemekoule/virtualtruck-plugin',
	app: 'https://github.com/zemekoule/virtualtruck-app',
	planner: 'https://github.com/zemekoule/virtualtruck-planner',
};

export const texts = {
	cs: {
		title: 'virtualtruck – virtuální spedice pro ETS2 a ATS',
		description: 'Hobby projekt pro hráče Euro Truck Simulator 2 a American Truck Simulator: zaznamenává jízdy a v ETS2 k tomu výzvy a razítka zemí do pasu.',
		navLabel: 'Části projektu',
		nav: { plugin: 'Plugin', app: 'Aplikace', planner: 'Planner' },
		reposLabel: 'Repozitáře na GitHubu',
		eyebrow: 'Virtuální spedice',
		heading: ['Jezdi a plň', 'výzvy.'],
		intro: 'virtualtruck je hobby projekt pro hráče <strong>Euro Truck Simulator 2</strong> a <strong>American Truck Simulator</strong>. Zaznamenává jízdy v obou hrách a v ETS2 k tomu plníš výzvy, objevuješ hlavní města a zaplňuješ pas razítky zemí.',
		explore: 'Prozkoumat projekt',
		downloadPlanner: 'Stáhnout planner',
		sceneLabel: 'Oranžový kamion virtualtruck na horské silnici',
		plugin: {
			tag: 'macOS · ETS2 + ATS',
			text: 'Telemetrický plugin zaznamenává tvoje jízdy a posílá je do aplikace. U každé zakázky sleduje trasu, rychlost, spotřebu, pokuty, mýto, trajekty i tankování.',
		},
		app: {
			tag: 'Web · ETS2 + ATS',
			text: 'Zakázky a jízdy z obou her na mapě, statistiky a přehled tankování. V ETS2 navíc pas s razítky zemí, výzvy a hlavní města.',
			note: 'Registrace zatím nejsou otevřené pro veřejnost.',
			open: 'Otevřít aplikaci',
		},
		planner: {
			tag: 'macOS · ETS2',
			text: 'Poskládej si autobusovou linku město po městě nebo naplánuj zájezd k památce. Planner vytvoří novou uloženou hru s nabídkou ve výchozím městě.',
			note: 'Verze 0.x · Automatické aktualizace · .dmg',
			download: 'Stáhnout pro macOS',
		},
		footerLabel: 'Open source na GitHubu',
	},
	en: {
		title: 'virtualtruck – a virtual trucking company for ETS2 and ATS',
		description: 'A hobby project for Euro Truck Simulator 2 and American Truck Simulator players: it records your drives, and in ETS2 adds challenges and country stamps in a passport.',
		navLabel: 'Project parts',
		nav: { plugin: 'Plugin', app: 'App', planner: 'Planner' },
		reposLabel: 'Repositories on GitHub',
		eyebrow: 'Virtual trucking company',
		heading: ['Drive and take', 'on challenges.'],
		intro: 'virtualtruck is a hobby project for <strong>Euro Truck Simulator 2</strong> and <strong>American Truck Simulator</strong> players. It records your drives in both games, and in ETS2 you also complete challenges, discover capital cities and fill your passport with country stamps.',
		explore: 'Explore the project',
		downloadPlanner: 'Download the planner',
		sceneLabel: 'An orange virtualtruck lorry on a mountain road',
		plugin: {
			tag: 'macOS · ETS2 + ATS',
			text: 'A telemetry plugin that records your drives and sends them to the app. For every job it tracks the route, speed, fuel consumption, fines, tolls, ferries and refuelling.',
		},
		app: {
			tag: 'Web · ETS2 + ATS',
			text: 'Jobs and drives from both games on the map, statistics and a refuelling overview. In ETS2 also a passport with country stamps, challenges and capital cities.',
			note: 'Registration is not open to the public yet.',
			open: 'Open the app',
		},
		planner: {
			tag: 'macOS · ETS2',
			text: 'Put together your own bus line city by city or plan a trip to a landmark. The planner creates a new save with the offer in the starting city.',
			note: 'Version 0.x · Automatic updates · .dmg',
			download: 'Download for macOS',
		},
		footerLabel: 'Open source on GitHub',
	},
} satisfies Record<Lang, unknown>;
