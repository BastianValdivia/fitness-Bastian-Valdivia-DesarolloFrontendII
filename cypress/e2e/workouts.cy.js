describe('DemonFit - seguimiento de entrenamientos', () => {
  beforeEach(() => {
    // Las respuestas se controlan con intercept para que cada prueba sea reproducible.
    cy.intercept('GET', '/api/workouts', { fixture: 'workouts.json' }).as('getWorkouts');

    cy.fixture('workout-details.json').then((details) => {
      cy.intercept('POST', '/graphql', (req) => {
        req.reply({ data: { workout: details[req.body.variables.id] } });
      }).as('getDetail');
    });
  });

  it('muestra la lista de entrenamientos con su categoría y duración', () => {
    cy.visit('/');
    cy.wait('@getWorkouts');

    cy.contains('h2', 'Entrenamientos disponibles').should('be.visible');
    cy.get('[data-testid^="workout-card-"]').should('have.length', 4);
    cy.get('[data-testid="workout-card-1"]')
      .should('contain', 'Cardio Fitness')
      .and('contain', 'Cardio')
      .and('contain', '20 min');
    cy.get('[data-testid="workout-card-2"]').should('contain', 'Fuerza Total');
  });

  it('abre el detalle y muestra los ejercicios y las calorías', () => {
    cy.visit('/');
    cy.get('[data-testid="workout-card-1"]').click();
    cy.wait('@getDetail');

    cy.get('[data-testid="workout-detail"]').should('be.visible');
    cy.contains('h2', 'Cardio Fitness').should('be.visible');
    cy.get('[data-testid="exercise-item"]').should('have.length', 3);
    cy.contains('Rodillas arriba').should('be.visible');
    cy.contains('3 series • 45 segundos').should('be.visible');
    cy.get('[data-testid="calories"]').should('have.text', '220 kcal');
  });

  it('permite ver el detalle de otro entrenamiento con repeticiones', () => {
    cy.visit('/');
    cy.get('[data-testid="workout-card-2"]').click();
    cy.wait('@getDetail');

    cy.contains('h2', 'Fuerza Total').should('be.visible');
    cy.contains('Sentadillas').should('be.visible');
    cy.contains('3 series • 15 repeticiones').should('be.visible');
    cy.get('[data-testid="calories"]').should('have.text', '300 kcal');
  });

  it('vuelve a la lista desde el detalle', () => {
    cy.visit('/');
    cy.get('[data-testid="workout-card-3"]').click();
    cy.get('[data-testid="workout-detail"]').should('be.visible');
    cy.get('[data-testid="hero"]').should('not.exist');

    cy.get('[data-testid="back-button"]').click();

    cy.get('[data-testid="workout-detail"]').should('not.exist');
    cy.get('[data-testid="hero"]').should('be.visible');
    cy.get('[data-testid^="workout-card-"]').should('have.length', 4);
  });

  it('muestra un mensaje de error cuando falla la API REST', () => {
    cy.intercept('GET', '/api/workouts', { statusCode: 500, body: {} }).as('getWorkoutsError');

    cy.visit('/');
    cy.wait('@getWorkoutsError');

    cy.get('[data-testid="list-error"]')
      .should('be.visible')
      .and('contain', 'No pudimos cargar los entrenamientos');
    cy.get('[data-testid^="workout-card-"]').should('not.exist');
  });

  it('muestra un mensaje de error cuando falla la API GraphQL', () => {
    cy.intercept('POST', '/graphql', { statusCode: 500, body: {} }).as('getDetailError');

    cy.visit('/');
    cy.get('[data-testid="workout-card-4"]').click();
    cy.wait('@getDetailError');

    cy.get('[data-testid="detail-error"]')
      .should('be.visible')
      .and('contain', 'No pudimos cargar el detalle');
    cy.get('[data-testid="back-button"]').should('be.visible');
  });

  it('avisa que una sección de la navegación estará disponible próximamente', () => {
    cy.visit('/');

    cy.get('[data-testid="nav-favoritos"]').click();

    cy.get('[data-testid="notice"]')
      .should('be.visible')
      .and('contain', 'Favoritos estará disponible próximamente');
  });

  it('muestra las notificaciones de ejemplo al tocar la campana', () => {
    cy.visit('/');
    cy.get('[data-testid="notifications-dot"]').should('exist');

    cy.get('[data-testid="notifications-button"]').click();

    cy.get('[data-testid="notifications-panel"]').should('be.visible');
    cy.get('[data-testid="notifications-panel"] li').should('have.length', 3);
    cy.get('[data-testid="notifications-dot"]').should('not.exist');
  });

  it('muestra los productos de la marca con su nombre y precio', () => {
    cy.visit('/');

    cy.get('[data-testid="products-section"]').scrollIntoView();

    cy.get('[data-testid^="product-card-"]').should('have.length', 4);
    cy.get('[data-testid="product-card-p2"]')
      .should('contain', 'Shaker DemonFit 750ml')
      .and('contain', '$14.990');
  });

  it('avisa que la tienda estará disponible próximamente al tocar "Ver todos los productos"', () => {
    cy.visit('/');

    cy.get('[data-testid="products-all"]').click();

    cy.get('[data-testid="notice"]')
      .should('be.visible')
      .and('contain', 'La tienda estará disponible próximamente');
  });

  it('muestra el banner de promoción y avisa que la tienda no está disponible al tocar su botón', () => {
    cy.visit('/');

    cy.get('[data-testid="promo"]').scrollIntoView().should('contain', '20% OFF');
    cy.get('[data-testid="promo-button"]').click();

    cy.get('[data-testid="notice"]').should('contain', 'La tienda estará disponible próximamente');
  });

  it('marca un entrenamiento como hecho y lo muestra en su tarjeta', () => {
    cy.visit('/');
    cy.get('[data-testid="workout-card-1"]').click();

    cy.get('[data-testid="done-button"]').should('contain', 'Marcar como hecho').click();
    cy.get('[data-testid="done-button"]').should('contain', 'Hecho');
    cy.get('[data-testid="back-button"]').click();

    cy.get('[data-testid="workout-status-1"]').should('contain', 'Hecho');
  });

  it('guarda un entrenamiento en el plan y lo muestra en Mis Rutinas con su avance', () => {
    cy.visit('/');
    cy.get('[data-testid="workout-card-2"]').click();
    cy.get('[data-testid="plan-button"]').click().should('contain', 'En mi plan');

    cy.get('[data-testid="nav-mis-rutinas"]').click();

    cy.get('[data-testid="my-plan"]').should('be.visible');
    cy.get('[data-testid="workout-card-2"]').should('contain', 'Fuerza Total');
    cy.get('[data-testid^="workout-card-"]').should('have.length', 1);
    cy.get('[data-testid="my-plan-progress"]').should('contain', '0 de 1 completados');
  });

  it('conserva el plan al recargar la página', () => {
    cy.visit('/');
    cy.get('[data-testid="workout-card-4"]').click();
    cy.get('[data-testid="plan-button"]').click();

    cy.reload();

    cy.get('[data-testid="workout-status-4"]').should('contain', 'En mi plan');
  });

  it('muestra un mensaje en Mis Rutinas si no hay nada guardado y permite volver a elegir', () => {
    cy.visit('/');

    cy.get('[data-testid="nav-mis-rutinas"]').click();
    cy.get('[data-testid="my-plan-empty"]').should('be.visible');
    cy.get('[data-testid="my-plan-browse"]').click();

    cy.get('[data-testid="hero"]').should('be.visible');
    cy.get('[data-testid^="workout-card-"]').should('have.length', 4);
  });

  it('muestra el footer con sus datos de contacto y avisa al tocar un enlace', () => {
    cy.visit('/');

    cy.get('[data-testid="footer"]').scrollIntoView().should('be.visible');
    cy.get('[data-testid="footer-address"]').should('not.be.empty');
    cy.get('[data-testid="footer-phone"]').should('not.be.empty');
    cy.get('[data-testid="footer-email"]').should('not.be.empty');

    cy.contains('[data-testid="footer"] button', 'Blog').click();

    cy.get('[data-testid="notice"]').should('contain', 'Blog estará disponible próximamente');
  });
});
