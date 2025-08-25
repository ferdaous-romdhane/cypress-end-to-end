
 import registerData from "../../fixtures/registerData.json"
 import register from "../../Pages/register.js"



const registerObj= new register()
describe('Automation Practice Registration Test', ()=> {
   beforeEach(() => {

   // Open the registration page before each test
     registerObj.openUrl()  

   })
   
      // Test case to register a new user
   it('should register a new user successfully', () => {

        registerObj.typeFirstName(registerData.firstName)
        // Open the registration page
        registerObj.openUrl()
        // Fill in the registration form
        registerObj.typeFirstName(registerData.firstName)
        registerObj.typeLastName(registerData.lastName)
        registerObj.typeEmail(registerData.email)
        registerObj.typeTelephone(registerData.telephone)
        registerObj.typePassword(registerData.password)
        registerObj.typeConfirmPassword(registerData.confirm)
        // Agree to the terms and conditions
        registerObj.clickAgreeCheckbox()
        // Submit the registration form
        registerObj.clickContinueButton()
        // Verify successful registration
         cy.url().should('include', 'success');

   })
})