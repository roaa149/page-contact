document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".typing");

  function typeEffect(el) {
    const text = el.getAttribute("data-text") || el.textContent.trim();
    el.setAttribute("data-text", text); 
    el.textContent = ""; 
    let i = 0;

    function type() {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(type, 105); 
      }
    }
    type();
  }

  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains("typed")) {
          entry.target.classList.add("typed"); 
          typeEffect(entry.target);
        }
      });
    },
    { threshold: 0.5 } 
  );

  elements.forEach(el => observer.observe(el));
});