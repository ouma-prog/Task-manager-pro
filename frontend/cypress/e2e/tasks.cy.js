describe("Task Manager Pro", () => {
    beforeEach(() => {
      // Le front tourne sur 5173 et le back sur 3001
      cy.visit("/");
    });
  
    it("affiche le titre de l'application", () => {
      cy.contains("Task Manager Pro").should("be.visible");
    });
  
    it("permet d'ajouter une tâche", () => {
      const title = "tâche test Cypress";
  
      cy.get("input[placeholder='Nouvelle tâche...']")
        .clear()
        .type(title);
  
      cy.contains("Ajouter").click();
  
      // On doit voir la tâche dans la liste
      cy.contains(title).should("exist");
    });
  
    it("permet de supprimer une tâche", () => {
      const title = "tâche à supprimer";
  
      // On ajoute une tâche
      cy.get("input[placeholder='Nouvelle tâche...']")
        .clear()
        .type(title);
  
      cy.contains("Ajouter").click();
  
      // On s'assure qu'elle est là
      cy.contains(title).should("exist");
  
      // On clique sur le bouton "Supprimer" de cette ligne
      cy.contains(title)
        .parent()           // le <li>
        .contains("Supprimer")
        .click();
  
      // Elle ne doit plus être affichée
      cy.contains(title).should("not.exist");
    });
  });
  