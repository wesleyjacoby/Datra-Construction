# Datra Construction website

Static marketing site for Datra Construction, a building contractor in the Table View area of Cape Town. Designed and developed by Wesley, and being improved so it can be shown in Wesley's portfolio.

## Rules

- Work on a branch, never directly on `main`.
- Never invent projects, testimonials, figures, contact details, services or credentials. If content is missing, ask for it.
- Propose changes and wait for a choice before changing the site.

## Structure

- `index.html`: the whole site (hero with floor plan, about and review, contact, footer)
- `css/style.css`, `js/main.js`: all styles and behaviour
- `assets/fonts/`: self-hosted fonts
- `images/`: icons and the social share image
- `PRODUCT.md`: confirmed facts about the business. `DESIGN.md`: the visual system.

Plain HTML, CSS and JavaScript. No build step, no framework, no tests. To preview: `python3 -m http.server 8765 --bind 127.0.0.1`.

## Things to know

- The live site is https://datra.co.za, hosted on Afrihost. The redesign replaced a Webflow export.
- The form POSTs `name`, `email`, `comment` and `recaptcha_token` to `php/process_form.php` and expects JSON with `status: "success"`. The PHP is on the server only, so sending cannot work locally. Keep this contract, and never commit server secrets.
- The phone number is visible without JavaScript and hidden behind "Show number" with it.
- The reCAPTCHA badge is hidden in CSS, so the reCAPTCHA notice under the form must stay.
- To deploy, upload only `index.html`, `css/`, `js/`, `assets/` and `images/`. Leave `php/` on the server.
- Check changes at 360, 390, 768, 1024, 1440 and 1920 wide.
