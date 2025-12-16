const ContentComponent = {
  template: `
    <!-- Navigation -->
    <nav-component></nav-component>

    <!-- Main Content -->
    <main class="pt-16">
      <!-- Hero Section -->
      <hero-component></hero-component>
      
      <!-- About Section -->
      <about-component></about-component>
      
      <!-- Services Section -->
      <services-component></services-component>
      
      <!-- Contact Section -->
      <contact-component></contact-component>
    </main>
    
    <!-- Footer -->
    <footer-component></footer-component>
  `,
  components: {
    "nav-component": NavComponent,
    "hero-component": HeroComponent,
    "about-component": AboutComponent,
    "services-component": ServicesComponent,
    "contact-component": ContactComponent,
    "footer-component": FooterComponent,
  },
};
