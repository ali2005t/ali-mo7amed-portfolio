export function zoomToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  target.scrollIntoView({ behavior: "smooth", block: "start" });

  // Cinematic 3D camera zoom-in pulse on the target section
  target.animate(
    [
      {
        transform: "perspective(1200px) scale(0.92) translateY(28px)",
        filter: "brightness(0.75)",
      },
      {
        transform: "perspective(1200px) scale(1.025) translateY(0px)",
        filter: "brightness(1.12)",
      },
      {
        transform: "perspective(1200px) scale(1) translateY(0px)",
        filter: "brightness(1)",
      },
    ],
    {
      duration: 750,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    }
  );
}
