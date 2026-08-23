// Quick setup hook for the interactive menu button
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  
  menuToggle.addEventListener('click', () => {
    // Add logic here to slide out/open your navigation drawer later
    console.log('Menu clicked!');
    
    // Quick toggle effect visual anchor
    menuToggle.classList.toggle('active');
  });
});

// Simple Testimonial Data System
const testimonialData = [
  {
    quote: '"Working with Noah completely transformed our digital presence. His attention to precise typographic details and clean execution helped our agency separate itself from a crowded market space layout."',
    author: "Alexander Vance",
    role: "Creative Director, Studio-V"
  },
  {
    quote: '"Exceptional standard of frontend modular architecture. The design look matches our internal layout specifications perfectly and responds smoothly on tablet screens."',
    author: "Elena Rostova",
    role: "Lead Engineering Manager, FinTech Go"
  }
];

// Hook up event listeners to `.slider-dots .dot` components here when ready to wire active states
