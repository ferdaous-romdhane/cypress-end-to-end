

class register{

weblocators = {
    
    firstName: '#input-firstname',
    lastName: '#input-lastname',
    email: '#input-email',
    telephone: '#input-telephone',
    password: '#input-password',
    confirmPassword: '#input-confirm',
    agreeCheckbox: 'input[name="agree"]',
    continueButton: 'input[type="submit"]'

}
    openUrl() {

         // url from cypress.env.json file
        cy.visit(Cypress.env('URL'));


    }


    typeFirstName(firstName) {
    cy.get(this.weblocators.firstName).type(firstName);
   }


    typeLastName(lastName) {
    cy.get(this.weblocators.lastName).type(lastName);
    }


    typeEmail(email) {
        cy.get(this.weblocators.email).type(email);
    }
    

    typeTelephone(telephone) {
        cy.get(this.weblocators.telephone).type(telephone);
    }


    typePassword(password) {
        cy.get(this.weblocators.password).type(password);
    }


    typeConfirmPassword(confirmPassword) {
        cy.get(this.weblocators.confirmPassword).type(confirmPassword);
    }


    clickAgreeCheckbox() {
        cy.get(this.weblocators.agreeCheckbox).check();
    }

    // Click the continue button to submit the registration form

    clickContinueButton() {
        cy.get(this.weblocators.continueButton).click();
    }


}
export default register