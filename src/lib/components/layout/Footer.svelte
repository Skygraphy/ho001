<footer class="bg-base-200 border-t border-white/5 mt-20">
	<div class="container-max section-pad py-12">
		<div class="grid grid-cols-1 md:grid-cols-4 gap-8">
			<!-- Brand -->
			<div class="md:col-span-2">
				<div class="flex items-center gap-2 mb-4">
					<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
						<svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
						</svg>
					</div>
					<span class="font-display font-bold text-xl">PrintForge</span>
				</div>
				<p class="text-base-content/60 text-sm leading-relaxed max-w-xs">
					Premium 3D-Druckmodelle in Ihren Wunschmaßen. Hochwertige Filamente, präzise Ausführung – für Unternehmen und Privatkunden.
				</p>
			</div>

			<!-- Shop -->
			<div>
				<h3 class="font-semibold text-sm uppercase tracking-wider text-base-content/40 mb-4">Shop</h3>
				<ul class="space-y-2 text-sm text-base-content/70">
					<li><a href="/shop" class="hover:text-primary transition-colors">Alle Modelle</a></li>
					<li><a href="/#features" class="hover:text-primary transition-colors">Materialien</a></li>
					<li><a href="/cart" class="hover:text-primary transition-colors">Warenkorb</a></li>
				</ul>
			</div>

			<!-- Info -->
			<div>
				<h3 class="font-semibold text-sm uppercase tracking-wider text-base-content/40 mb-4">Information</h3>
				<ul class="space-y-2 text-sm text-base-content/70">
					<li><a href="/shipping" class="hover:text-primary transition-colors">Versand & Lieferung</a></li>
					<li><a href="/returns" class="hover:text-primary transition-colors">Rückgabe</a></li>
					<li><a href="/privacy" class="hover:text-primary transition-colors">Datenschutz</a></li>
					<li><a href="/imprint" class="hover:text-primary transition-colors">Impressum</a></li>
				</ul>
			</div>
		</div>

		<div class="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
			<p class="text-base-content/40 text-xs">© {new Date().getFullYear()} PrintForge. Alle Rechte vorbehalten.</p>
			<div class="flex items-center gap-4">
				<img src="/payment-icons.svg" alt="Zahlungsmethoden" class="h-6 opacity-50" style="display:none" />
				<div class="flex gap-2 text-base-content/40">
					<svg class="w-8 h-5" viewBox="0 0 40 25" fill="currentColor" opacity="0.6">
						<rect x="0" y="0" width="40" height="25" rx="4" fill="#1a1f71"/>
						<text x="8" y="17" font-size="10" fill="white" font-weight="bold">VISA</text>
					</svg>
					<svg class="w-8 h-5" viewBox="0 0 40 25">
						<rect x="0" y="0" width="40" height="25" rx="4" fill="#252525"/>
						<circle cx="15" cy="12.5" r="8" fill="#eb001b" opacity="0.9"/>
						<circle cx="25" cy="12.5" r="8" fill="#f79e1b" opacity="0.9"/>
					</svg>
					<svg class="w-8 h-5" viewBox="0 0 40 25" fill="none">
						<rect x="0" y="0" width="40" height="25" rx="4" fill="#003087"/>
						<text x="4" y="17" font-size="9" fill="#009cde" font-weight="bold">Pay</text>
						<text x="17" y="17" font-size="9" fill="white" font-weight="bold">Pal</text>
					</svg>
				</div>
			</div>
		</div>
	</div>
</footer>
