describe("Tienda Artesanal - E2E", () => {
  it("Home y lista bebidas", () => {
    cy.visit("/");
    cy.contains("Tienda Artesanal").should("be.visible");
    cy.get("#load").click();
    cy.get("#list li").should("have.length.greaterThan", 0);
  });
  it("Login fallido muestra alerta", () => {
    cy.visit("/");
    cy.get('#loginForm [name="username"]').type("crhistian");
    cy.get('#loginForm [name="password"]').type("incorrecta");
    cy.get("#loginForm button").click();
    cy.on("window:alert", (txt) => {
      expect(txt).to.match(/Status:/);
    });
  });
});
