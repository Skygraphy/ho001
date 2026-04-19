<script lang="ts">
	import ModelCard from '$lib/components/shop/ModelCard.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>PrintForge – Premium 3D-Druckmodelle auf Maß</title>
</svelte:head>

<!-- Hero Section -->
<section class="relative min-h-[90vh] flex items-center overflow-hidden">
	<div class="absolute inset-0 bg-gradient-to-br from-base-100 via-base-200 to-base-100">
		<div class="absolute inset-0 opacity-30" style="background-image: radial-gradient(circle at 20% 50%, #6366f1 0%, transparent 50%), radial-gradient(circle at 80% 20%, #f59e0b 0%, transparent 50%), radial-gradient(circle at 60% 80%, #10b981 0%, transparent 40%)"></div>
		<div class="absolute inset-0 opacity-5" style="background-image: linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px); background-size: 50px 50px"></div>
	</div>

	<div class="container-max section-pad relative z-10">
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
			<div class="animate-fade-in">
				<div class="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
					<div class="w-2 h-2 rounded-full bg-primary animate-pulse-slow"></div>
					<span class="text-primary text-sm font-medium">Premium 3D-Druck · Made in Germany</span>
				</div>

				<h1 class="font-display font-bold text-5xl lg:text-7xl leading-tight mb-6">
					Modelle in<br/>
					<span class="gradient-text">Ihren Maßen</span><br/>
					gedruckt.
				</h1>

				<p class="text-base-content/70 text-xl leading-relaxed mb-8 max-w-lg">
					Hochwertige 3D-Druckmodelle, konfigurierbar in Größe, Farbe und Menge. Perfekt für Unternehmen, Events und individuelle Projekte.
				</p>

				<div class="flex flex-col sm:flex-row gap-4">
					<a href="/shop" class="btn btn-primary btn-lg font-bold gap-2">
						<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
						</svg>
						Modelle entdecken
					</a>
					<a href="#how-it-works" class="btn btn-ghost btn-lg">Wie es funktioniert →</a>
				</div>

				<div class="flex gap-8 mt-12">
					<div>
						<p class="font-display font-bold text-3xl text-primary">500+</p>
						<p class="text-sm text-base-content/50">Bestellungen</p>
					</div>
					<div class="w-px bg-white/10"></div>
					<div>
						<p class="font-display font-bold text-3xl text-secondary">48h</p>
						<p class="text-sm text-base-content/50">Lieferzeit</p>
					</div>
					<div class="w-px bg-white/10"></div>
					<div>
						<p class="font-display font-bold text-3xl text-accent">4.9★</p>
						<p class="text-sm text-base-content/50">Bewertung</p>
					</div>
				</div>
			</div>

			<div class="hidden lg:flex items-center justify-center animate-fade-in">
				<div class="relative w-96 h-96">
					<div class="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse-slow"></div>
					<div class="glass-card p-8 relative z-10 transform hover:rotate-3 transition-transform duration-500">
						<div class="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center mb-4">
							<svg class="w-32 h-32 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="0.5">
								<path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
							</svg>
						</div>
						<div class="text-center">
							<p class="font-display font-bold text-lg">Premieres Modell</p>
							<p class="text-base-content/50 text-sm mt-1">100 Stk. · 42mm · Gold</p>
							<p class="text-primary font-bold text-xl mt-2">ab 24,90 €</p>
						</div>
					</div>
					<div class="absolute -top-4 -right-4 glass-card px-3 py-2 text-xs font-semibold text-success border-success/20">✓ Hohe Qualität</div>
					<div class="absolute -bottom-4 -left-4 glass-card px-3 py-2 text-xs font-semibold text-secondary border-secondary/20">🚀 Schneller Versand</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Features -->
<section id="features" class="section-pad bg-base-200/50">
	<div class="container-max">
		<div class="text-center mb-16">
			<h2 class="font-display font-bold text-4xl mb-4">Warum <span class="gradient-text">PrintForge</span>?</h2>
			<p class="text-base-content/60 text-lg max-w-2xl mx-auto">Qualität, die man sieht und fühlt – bei jedem einzelnen Druck.</p>
		</div>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			{#each [
				{ icon: '🎯', title: 'Präzise Konfiguration', desc: 'Wählen Sie exakt Ihre Menge (50–500 Stk.), Größe ab 18mm und Filamentfarbe. Keine Kompromisse.' },
				{ icon: '⚡', title: 'Schnelle Lieferung', desc: 'Express-Druck und Versand innerhalb von 24–48 Stunden. Für eilige Projekte und Events.' },
				{ icon: '🏆', title: 'Premium Filamente', desc: 'Weiß, Gold, Schwarz und individuelle Farben. UV-beständig und langlebig.' },
				{ icon: '🔒', title: 'Sichere Zahlung', desc: 'Stripe-verschlüsselt via Kreditkarte, SEPA, PayPal und mehr. 100% sicher.' },
				{ icon: '📦', title: 'Kostenloser Versand', desc: 'Ab 150 € Bestellwert liefern wir kostenlos in ganz Deutschland.' },
				{ icon: '♻️', title: 'Nachhaltig', desc: 'Umweltfreundliche PLA-Filamente und minimaler Verpackungsmüll.' }
			] as feature}
				<div class="glass-card p-6 hover:border-primary/20 transition-all duration-300 group">
					<div class="text-4xl mb-4">{feature.icon}</div>
					<h3 class="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
					<p class="text-base-content/60 text-sm leading-relaxed">{feature.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- How it works -->
<section id="how-it-works" class="section-pad">
	<div class="container-max">
		<div class="text-center mb-16">
			<h2 class="font-display font-bold text-4xl mb-4">So einfach <span class="gradient-text">geht's</span></h2>
		</div>
		<div class="grid grid-cols-1 md:grid-cols-4 gap-8">
			{#each [
				{ step: '01', title: 'Modell wählen', desc: 'Durchstöbern Sie unsere Kollektion.' },
				{ step: '02', title: 'Konfigurieren', desc: 'Menge, Größe und Farbe einstellen.' },
				{ step: '03', title: 'Bestellen', desc: 'Sicher bezahlen – Kreditkarte, SEPA.' },
				{ step: '04', title: 'Genießen', desc: 'Lieferung in 48h mit Tracking.' }
			] as item}
				<div class="text-center">
					<div class="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/20">
						<span class="font-display font-bold text-2xl text-white">{item.step}</span>
					</div>
					<h3 class="font-display font-bold text-lg mb-2">{item.title}</h3>
					<p class="text-base-content/60 text-sm">{item.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Featured Models -->
{#if data.featured.length > 0}
<section class="section-pad bg-base-200/50">
	<div class="container-max">
		<div class="flex items-end justify-between mb-12">
			<div>
				<h2 class="font-display font-bold text-4xl mb-2">Featured <span class="gradient-text">Modelle</span></h2>
				<p class="text-base-content/60">Unsere beliebtesten Designs</p>
			</div>
			<a href="/shop" class="btn btn-ghost btn-sm">Alle ansehen →</a>
		</div>
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each data.featured as model}
				<ModelCard {model} />
			{/each}
		</div>
	</div>
</section>
{/if}

<!-- Materials -->
<section class="section-pad">
	<div class="container-max">
		<div class="text-center mb-16">
			<h2 class="font-display font-bold text-4xl mb-4">Unsere <span class="gradient-text">Materialien</span></h2>
		</div>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
			{#each [
				{ name: 'Weiß', color: '#ffffff', desc: 'Klassisch, universell, zeitlos. Perfekt für jede Umgebung.', tag: 'Bestseller' },
				{ name: 'Gold (Metallic)', color: 'linear-gradient(135deg, #fbbf24, #f59e0b)', desc: 'Luxuriöser Glanz. Ideal für Auszeichnungen und Premium-Projekte.', tag: 'Premium' },
				{ name: 'Schwarz', color: '#1a1a2e', desc: 'Elegant und professionell. Der Klassiker für Corporate Events.', tag: 'Professionell' }
			] as material}
				<div class="glass-card p-6 text-center hover:border-primary/20 transition-all">
					<div class="w-20 h-20 rounded-full mx-auto mb-4 shadow-lg border border-white/10" style="background: {material.color}"></div>
					<div class="badge badge-outline mb-2">{material.tag}</div>
					<h3 class="font-display font-bold text-lg mb-2">{material.name}</h3>
					<p class="text-base-content/60 text-sm">{material.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- CTA -->
<section class="section-pad">
	<div class="container-max">
		<div class="relative glass-card p-12 text-center overflow-hidden">
			<div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(circle at 30% 50%, #6366f1 0%, transparent 60%), radial-gradient(circle at 70% 50%, #f59e0b 0%, transparent 60%)"></div>
			<div class="relative z-10">
				<h2 class="font-display font-bold text-4xl lg:text-5xl mb-4">Bereit für Ihre<br/><span class="gradient-text">erste Bestellung</span>?</h2>
				<p class="text-base-content/60 text-lg mb-8 max-w-lg mx-auto">Tausende zufriedene Kunden. Jetzt Ihr Modell konfigurieren und in 48h geliefert bekommen.</p>
				<div class="flex flex-col sm:flex-row gap-4 justify-center">
					<a href="/shop" class="btn btn-primary btn-lg font-bold">Jetzt bestellen</a>
					<a href="#contact" class="btn btn-ghost btn-lg">Fragen? Kontakt</a>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Contact -->
<section id="contact" class="section-pad bg-base-200/50">
	<div class="container-max max-w-2xl text-center">
		<h2 class="font-display font-bold text-3xl mb-4">Kontakt</h2>
		<p class="text-base-content/60 mb-8">Fragen zu Ihrer Bestellung oder individuelles Angebot gewünscht?</p>
		<a href="mailto:info@printforge.de" class="btn btn-primary btn-lg gap-2">
			<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
			</svg>
			info@printforge.de
		</a>
	</div>
</section>
