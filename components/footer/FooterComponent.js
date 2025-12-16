const FooterComponent = {
  template: `
 <footer class="bg-gray-800 text-white py-8">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-xl font-semibold mb-4">TechSolutions</h3>
            <p class="text-gray-400">Twój partner w cyfrowej transformacji</p>
          </div>
          <div>
            <h4 class="text-lg font-semibold mb-4">Kontakt</h4>
            <p class="text-gray-400">Email: info@techsolutions.pl</p>
            <p class="text-gray-400">Tel: +48 123 456 789</p>
          </div>
          <div>
            <h4 class="text-lg font-semibold mb-4">Śledź nas</h4>
            <div class="flex space-x-4">
              <a href="#" class="text-gray-400 hover:text-white transition">Facebook</a>
              <a href="#" class="text-gray-400 hover:text-white transition">LinkedIn</a>
              <a href="#" class="text-gray-400 hover:text-white transition">Twitter</a>
            </div>
          </div>
        </div>
        <div class="border-t border-gray-700 mt-8 pt-8 text-center">
          <p class="text-gray-400">&copy; 2025 TechSolutions. Wszystkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
    `,
};
