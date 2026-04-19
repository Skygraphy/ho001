<svelte:head><title>Versand & Lieferung – PrintForge</title></svelte:head>

<div class="section-pad">
	<div class="container-max max-w-3xl">
		<h1 class="font-display font-bold text-4xl mb-8">Versand & Lieferung</h1>

		<div class="space-y-8">
			<div class="glass-card p-6">
				<h2 class="font-display font-bold text-xl mb-4">Versandoptionen</h2>
				<div class="space-y-4">
					<div class="flex justify-between items-center p-4 bg-base-300/50 rounded-xl">
						<div>
							<p class="font-semibold">Standard-Versand</p>
							<p class="text-sm text-base-content/60">3–5 Werktage · DHL / DPD</p>
						</div>
						<p class="font-bold text-primary">5,90 €</p>
					</div>
					<div class="flex justify-between items-center p-4 bg-base-300/50 rounded-xl">
						<div>
							<p class="font-semibold">Express-Versand</p>
							<p class="text-sm text-base-content/60">1–2 Werktage · DHL Express</p>
						</div>
						<p class="font-bold text-secondary">12,90 €</p>
					</div>
					<div class="flex justify-between items-center p-4 bg-success/10 border border-success/20 rounded-xl">
						<div>
							<p class="font-semibold text-success">Kostenloser Versand</p>
							<p class="text-sm text-base-content/60">Ab einem Bestellwert von 150 €</p>
						</div>
						<p class="font-bold text-success">0,00 €</p>
					</div>
				</div>
			</div>

			<div class="glass-card p-6">
				<h2 class="font-display font-bold text-xl mb-4">Lieferländer</h2>
				<p class="text-base-content/70">Wir liefern in alle EU-Länder sowie in die Schweiz. Für internationale Bestellungen außerhalb der EU kontaktieren Sie uns bitte direkt.</p>
				<div class="flex flex-wrap gap-2 mt-4">
					{#each ['Deutschland', 'Österreich', 'Schweiz', 'Frankreich', 'Niederlande', 'Belgien', 'Luxemburg', 'Italien', 'Spanien'] as country}
						<span class="badge badge-outline">{country}</span>
					{/each}
				</div>
			</div>

			<div class="glass-card p-6">
				<h2 class="font-display font-bold text-xl mb-4">Produktionszeit</h2>
				<p class="text-base-content/70">Alle Modelle werden nach Ihrer Bestellung individuell produziert. Die typische Produktionszeit beträgt 24–48 Stunden. Bei großen Mengen (500+ Stück) kann es 3–5 Werktage dauern.</p>
			</div>

			<div class="glass-card p-6">
				<h2 class="font-display font-bold text-xl mb-4">Sendungsverfolgung</h2>
				<p class="text-base-content/70">Sie erhalten nach dem Versand automatisch eine E-Mail mit Ihrer Tracking-Nummer. Die Sendung können Sie direkt auf der Website des Versanddienstleisters verfolgen.</p>
			</div>
		</div>

		<div class="mt-8 text-center">
			<a href="/shop" class="btn btn-primary">Jetzt bestellen</a>
		</div>
	</div>
</div>
