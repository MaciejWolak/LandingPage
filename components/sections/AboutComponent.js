const AboutComponent = {
  template: `
      <section id="about" class="py-16 bg-white">
        <div class="container mx-auto px-4">
          <div class="text-center mb-12">
            <h2 class="text-4xl font-bold mb-4">O nas</h2>
            <p class="text-lg text-gray-600">Kim jesteśmy i co robimy</p>
          </div>
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 class="text-2xl font-semibold mb-4">Nasza misja</h3>
              <p class="text-gray-600 mb-4">
                Dostarczamy innowacyjne rozwiązania IT, które pomagają firmom rozwijać się w cyfrowym świecie.
              </p>
              <p class="text-gray-600">
                Nasz doświadczony zespół specjalizuje się w tworzeniu nowoczesnych aplikacji i systemów.
              </p>
            </div>
            <div class="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
              <span class="text-gray-500">Zdjęcie zespołu</span>
            </div>
          </div>
        </div>
      </section>
  `,
};
