// Scroll reveal
      const revealEls = document.querySelectorAll(".reveal");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
              setTimeout(
                () => entry.target.classList.add("visible"),
                60 * (i % 4),
              );
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );

      revealEls.forEach((el) => observer.observe(el));

      // Smooth nav background
      const nav = document.querySelector("nav");
      window.addEventListener("scroll", () => {
        nav.style.background =
          window.scrollY > 60 ? "rgba(10,15,30,0.98)" : "rgba(10,15,30,0.85)";
      });

      // Mobile menu
      function toggleMobileMenu() {
        const links = document.querySelector(".nav-links");
        if (links.style.display === "flex") {
          links.style.display = "none";
        } else {
          links.style.cssText =
            "display:flex;flex-direction:column;position:fixed;top:70px;left:0;right:0;background:rgba(10,15,30,0.98);padding:1.5rem 5%;gap:1rem;border-bottom:1px solid rgba(6,182,212,0.15);z-index:999;";
        }
      }

      // Close mobile menu on link click
      document.querySelectorAll(".nav-links a").forEach((a) => {
        a.addEventListener("click", () => {
          const links = document.querySelector(".nav-links");
          if (window.innerWidth < 769) links.style.display = "none";
        });
      });

      // Form submit
      function handleSubmit(btn) {
        btn.textContent = "✅ Message Sent! We'll be in touch soon.";
        btn.style.background = "#16A34A";
        btn.style.color = "#fff";
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = "Send Message ✉️";
          btn.style.background = "";
          btn.style.color = "";
          btn.disabled = false;
        }, 4000);
      }

      function handleAttachmentSubmit(form) {
        const submitBtn = form.querySelector('.form-submit');
        submitBtn.textContent = '✅ Application Sent! We will contact you soon.';
        submitBtn.style.background = '#16A34A';
        submitBtn.style.color = '#fff';
        submitBtn.disabled = true;
        setTimeout(() => {
          submitBtn.textContent = 'Submit Your Application';
          submitBtn.style.background = '';
          submitBtn.style.color = '';
          submitBtn.disabled = false;
        }, 4000);
        return false;
      }

      // Animate stat numbers
      function animateCounter(el, target, suffix = "") {
        let start = 0;
        const duration = 1800;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start = Math.min(start + step, target);
          el.querySelector(".big-num").innerHTML =
            Math.floor(start) + '<span class="plus">' + suffix + "</span>";
          if (start >= target) clearInterval(timer);
        }, 16);
      }

      const statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const stats = entry.target.querySelectorAll(".big-stat");
              const data = [
                { val: 500, suffix: "+" },
                { val: 50, suffix: "+" },
                { val: 10, suffix: "+" },
                { val: 95, suffix: "%" },
              ];
              stats.forEach((stat, i) =>
                animateCounter(stat, data[i].val, data[i].suffix),
              );
              statsObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 },
      );

      const statsDisplay = document.querySelector(".stats-display");
      if (statsDisplay) statsObserver.observe(statsDisplay);

