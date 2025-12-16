const ServicesComponent = {
  template: `
     <section id="services" class="py-16 bg-gray-50">
        <div class="container mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="text-4xl font-bold mb-4">Nasze usługi</h2>
            <p class="text-lg text-gray-600">Co oferujemy naszym klientom</p>
          </div>
          <div class="grid md:grid-cols-3 gap-8">
            <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div class="text-blue-600 text-4xl mb-4">💻</div>
              <h3 class="text-xl font-semibold mb-3">Tworzenie stron internetowych</h3>
              <p class="text-gray-600">Responsywne i nowoczesne strony internetowe dostosowane do Twoich potrzeb.</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div class="text-blue-600 text-4xl mb-4">📱</div>
              <h3 class="text-xl font-semibold mb-3">Aplikacje mobilne</h3>
              <p class="text-gray-600">Aplikacje na iOS i Android które zwiększą zasięg Twojego biznesu.</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div class="text-blue-600 text-4xl mb-4">☁️</div>
              <h3 class="text-xl font-semibold mb-3">Rozwiązania chmurowe</h3>
              <p class="text-gray-600">Bezpieczne i skalowalne rozwiązania w chmurze dla Twojej firmy.</p>
            </div>
          </div>
        </div>
      </section>
    `,
};
