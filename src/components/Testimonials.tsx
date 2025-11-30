import { useEffect } from "react";

const Testimonials = () => {
  useEffect(() => {
    // Inject Elfsight script
    const script = document.createElement("script");
    script.src = "https://apps.elfsight.com/p/platform.js";
    script.defer = true;
    document.body.appendChild(script);

    // Hide date after widget loads
    const hideDates = () => {
      const style = document.createElement("style");
      style.innerHTML = `
        .es-widget-review-date,
        .es-review-date,
        .eapps-google-reviews__review-date,
        .eapps-review-meta__date,
        .eapps-google-reviews__published {
          display: none !important;
          visibility: hidden !important;
        }
      `;
      document.head.appendChild(style);
    };

    // Try multiple times until widget loads
    const intervals = [800, 1500, 3000, 5000];
    intervals.forEach((t) => setTimeout(hideDates, t));
  }, []);

  return (
    <section className="py-6 lg:py-8 bg-muted">
      <div className="container mx-auto px-4">

        <div className="w-full max-w-5xl mx-auto text-3xl lg:text-4xl">
          <div
            className="elfsight-app-652c02f0-9e3a-47e1-82ad-2f11b4b5c87f"
            data-elfsight-app-lazy
          ></div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
