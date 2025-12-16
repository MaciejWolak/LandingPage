const NavComponent = {
  template: `
    <!-- Navigation -->
    <nav class="bg-white shadow-lg fixed w-full top-0 z-50">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-blue-600">TechSolutions</h1>
          </div>
          <div class="hidden md:flex space-x-8">
            <a href="#hero" class="text-gray-700 hover:text-blue-600 transition">Home</a>
            <a href="#about" class="text-gray-700 hover:text-blue-600 transition">O nas</a>
            <a href="#services" class="text-gray-700 hover:text-blue-600 transition">Usługi</a>
            <a href="#contact" class="text-gray-700 hover:text-blue-600 transition">Kontakt</a>
          </div>
          <button class="md:hidden">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </nav>
    `,
};
