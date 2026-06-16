window.addEventListener("load", () => {
  const stickers = document.querySelectorAll(".sticker");

  const mouseRadius = 250;

  stickers.forEach((sticker) => {
    sticker.dataset.x = 0;
    sticker.dataset.y = 0;

    gsap.set(sticker, {
      rotation: gsap.utils.random(-25, 25)
    });

    // Floating animation
    gsap.to(sticker, {
      y: gsap.utils.random(-20, 20),
      duration: gsap.utils.random(2, 4),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  });

  document.addEventListener("mousemove", (e) => {
    stickers.forEach((sticker) => {
      const rect = sticker.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = centerX - e.clientX;
      const dy = centerY - e.clientY;

      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < mouseRadius) {
        const force = (mouseRadius - distance) / mouseRadius;

        const moveX = dx * force * 0.8;
        const moveY = dy * force * 0.8;

        gsap.to(sticker, {
          x: moveX,
          y: moveY,
          rotation: force * 40,
          duration: 0.8,
          ease: "elastic.out(1, 0.4)"
        });
      } else {
        gsap.to(sticker, {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 1.2,
          ease: "power3.out"
        });
      }
    });
  });

  document.addEventListener("mouseleave", () => {
    stickers.forEach((sticker) => {
      gsap.to(sticker, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 1.5,
        ease: "elastic.out(1,0.5)"
      });
    });
  });
});