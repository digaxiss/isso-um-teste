describe('template spec', ()=> {
    it('passes', ()=> {
        cy.visit('http://localhost:3000')

        cy.get('#email').type('4dt@gmail.com')
        cy.get('#password').type('4DT')

        cy.contains('button', 'Entrar').click()

        cy.contains('h4','Formulários').click()

        cy.get('#name').type('É a Mari papai')

        cy.get('#email').type('clara@gmail.com')

        cy.get('#phone').type('11999990000').should('have.value', '(11) 99999-0000')

        cy.get('#consultancyType').select('In Company')

        cy.contains('span','Pessoa Física').click()

        cy.contains('label','Pessoa Jurídica' , {timeout: 10000}).find('input').should('be.not.checked')

        cy.get('#document').type('12345678900').should('have.value', '123.456.789-00')


       const redes = [
            'Instagram',
            'LinkedIn',
            'Udemy',
            'YouTube',
            'Indicação de Amigo'
        ]

        redes.forEach((item) => {
            cy.contains('label', item).find('input').check().should('be.checked')
        })

        cy.get('input[type="file"]').selectFile('./cypress/fixtures/header.png', {force: true})

        cy.get('#details').type('Eu finalmente vou conseguir terminar esse teste!!!!! ')

        cy.get('#technologies').type('React, Node, JavaScript e a inteligêngia ilimitada da teacher')

        cy.get('#technologies').type('React{enter}Node.js{enter}Spring{enter}MongoDB{enter}Inteligência e paciência ilimitada da teacher fiama{enter}')

        cy.get(':nth-child(8) >').click()

        cy.get(':nth-child(9) >').click()


    })
})
