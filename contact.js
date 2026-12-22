const contactSection = document.getElementById('contact-section');

contactSection.innerHTML = `
  <div class="row justify-content-center">
    <div class="col-12 col-lg-8">
      <section class="card" aria-labelledby="contact-title">
        <div class="card-body p-4">
          <h2 class="h5 mb-4" id="contact-title">Une question ? Me contacter</h2>
          <form id="contact-form" action="https://api.web3forms.com/submit" method="POST">
            <input type="hidden" name="access_key" value="153a461e-ccb4-4ffa-93d4-f7c730ba0bfe">
            <input type="hidden" name="subject" value="Nouveau message depuis le site - Muriel">
            <input type="hidden" name="page_origine">
            <input type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true" hidden>
            <div class="row g-3">
              <div class="col-12 col-md-6">
                <label class="form-label" for="contact-name">Nom / Prénom <span aria-hidden="true">*</span></label>
                <input class="form-control" id="contact-name" name="name" type="text" autocomplete="name" required>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="contact-email">Email <span aria-hidden="true">*</span></label>
                <input class="form-control" id="contact-email" name="email" type="email" autocomplete="email" required>
              </div>
              <div class="col-12">
                <label class="form-label" for="contact-phone">Téléphone (facultatif)</label>
                <input class="form-control" id="contact-phone" name="phone" type="tel" autocomplete="tel">
              </div>
              <div class="col-12">
                <label class="form-label" for="contact-message">Message <span aria-hidden="true">*</span></label>
                <textarea class="form-control" id="contact-message" name="message" rows="5" required></textarea>
              </div>
              <div class="col-12">
                <button class="btn btn-primary" type="submit">Envoyer le message</button>
              </div>
            </div>
            <p class="alert alert-info mt-3 mb-0" id="contact-status" role="status" hidden></p>
          </form>
        </div>
      </section>
    </div>
  </div>
`;

const contactForm = document.getElementById('contact-form');
const contactOrigin = document.querySelector('h1').textContent.trim();
contactForm.elements.page_origine.value = contactOrigin;
contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  const button = contactForm.querySelector('button[type="submit"]');
  if (button.disabled) return;
  const status = document.getElementById('contact-status');
  button.disabled = true;
  button.textContent = 'Envoi en cours...';
  status.hidden = true;

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm)
    });
    const data = await response.json();
    if (!response.ok || data.success !== true) {
      throw new Error('Réponse Web3Forms invalide (HTTP ' + response.status + ')');
    }

    contactForm.reset();
    contactForm.elements.page_origine.value = contactOrigin;
    status.classList.replace('alert-danger', 'alert-success');
    status.classList.replace('alert-info', 'alert-success');
    status.textContent = 'Merci ! Votre message a bien été envoyé.';
  } catch (error) {
    console.error('Envoi du message impossible :', error);
    status.classList.replace('alert-success', 'alert-danger');
    status.classList.replace('alert-info', 'alert-danger');
    status.textContent = 'Impossible d’envoyer votre message. Veuillez réessayer ou me contacter directement par téléphone.';
  } finally {
    status.hidden = false;
    button.disabled = false;
    button.textContent = 'Envoyer le message';
  }
});
