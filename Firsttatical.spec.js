describe('First tatical',()=>{
    it('Create account',()=>{
        Cypress.on('uncaught:exception', (err, runnable) => {
       return false;
        });

cy.visit('https://www.firsttactical.com'); 
cy.wait(3000)     


//Create account
cy.get('.site-nav__link.site-nav__link--icon.small--hide').click()
  .wait(3000)
cy.get('#customer_register_link').click()
  .wait(3000)
cy.get('#FirstName').type('Arun')
cy.get('#LastName').type('jacob')
cy.get('#Email').type('arunjacob1718@gmail.com')
cy.get('#CreatePassword').type('Arunjacob@1718')
cy.get('input[type="submit"][value="Create"]').click()
    })


//Log-in 
it('Log-in',()=>{
        Cypress.on('uncaught:exception', (err, runnable) => {
       return false;
        });
cy.visit('https://dealers.firsttactical.com');
cy.wait(3000)  
cy.get('input[name="username"]')
    .should('be.visible')
    .type('Arun jacob'); //Username
  cy.get('input[name="password"]')
    .should('be.visible')
    .type('Arunjacob@1718');    //Password
cy.get('button[type="submit"]')
  .should('be.visible')
  .contains('Login')
  .click();
    })  

  
//Hero Banner and YouTube Link    
it('Hero banner and youtube link',()=>{
        Cypress.on('uncaught:exception', (err, runnable) => {
       return false;
        });
cy.visit('https://www.firsttactical.com');
cy.wait(3000)
cy.get('.hero__image-wrapper.hero__image-wrapper--no-overlay')
  .should('be.visible')
  .first()
  .click({force:true})           //Hero-banner
  .then(() => {
    cy.log('Hero banner Image is present and visible')
  });
cy.wait(3000);
cy.go('back');
cy.wait(3000)

//Backpacks Youtube Link
cy.get('a[href="https://www.firsttactical.com/collections/bags-packs/products/tactix-1-day-plus-backpack?variant=15489946502"]')
  .first()
  .click()
cy.get('iframe.video_frame')
  .invoke('attr', 'srcdoc')
  .then((srcdoc) => {
  expect(srcdoc).to.include('youtube-nocookie.com/embed/qONabaW_Se0');  //Youtube Video Link
cy.log('YouTube Video Link is present');
});  
  })
   
    
//Products
it('Products',()=>{
    Cypress.on('uncaught:exception', (err, runnable) => {
       return false;
        });
cy.visit('https://www.firsttactical.com');
cy.wait(3000)

//Backpacks
cy.contains('a', 'Shop now').click({force: true});//Open Backpack

cy.get('.variant-input')
  .contains('Black')
  .click()                 //Select Bag Color

cy.get('#shopify-section-template--25100989989048__product-recommendations')
  .should('be.visible')
  .within(() => {
    cy.get('.page-width.page-width--flush-small').should('exist');     //You May Also Like
  });

cy.get('.btn.btn--small.return-link')    //Back to BackPacks
  .contains('Back to Packs')
  .click()  
cy.wait(2000)  
//Filter BackPacks
cy.get('.tag.tag--swatch')
  .contains('Black')
  .click()              //Selecting Color Black
cy.get('.tag.tag--swatch')
  .contains('Coyote')
  .click()              //Selecting Color Coyote

cy.get('button[data-collapsible-id="filter-size"]').first().click() //Select Size
  .wait(1000)
cy.get('svg.icon-close').first().click({ force: true }); //Close Coyote filter

cy.get('input[type="checkbox"][value="1SZ"]')
  .check({ force: true }); //Checkbox

cy.get('button[data-collapsible-id="filter-price"]').first().click()
cy.wait(3000)

//EMS Bag and Pouches
cy.get('a.no-ajax[href="/collections/ems-bags"]').first().click();
cy.wait(2000)
cy.get('.tag.tag--swatch')
  .contains('Asphalt')
  .click()   //Select Color Asphalt
  .wait(1000)
cy.get('.tag.tag--swatch')
  .contains('Green')
  .click()   //Select Color Green
  .wait(1000)
  
cy.get('button[data-collapsible-id="filter-price"]').first().click()
cy.wait(3000)

//Gun Storage
cy.get('a.no-ajax[href="/collections/bags-gun-bags"]').first().click(); 
cy.wait(2000) 
cy.get('.tag.tag--swatch')
  .contains('Black')
  .click()              //Selecting Color Black
cy.get('.tag.tag--swatch')
  .contains('Coyote')
  .click()              //Selecting Color Coyote

cy.get('button[data-collapsible-id="filter-size"]').first().click() //Select Size
  .wait(1000)
cy.get('svg.icon-close').first().click({ force: true }); //Close Coyote filter

cy.get('input[type="checkbox"][value="1SZ"]')
  .check({ force: true }); //Checkbox

cy.get('button[data-collapsible-id="filter-price"]').first().click()
cy.wait(3000)


//Mens
cy.get('a.no-ajax[href="/collections/men"]').first().click(); 
cy.wait(2000)
cy.get('.collection-hero__image')
  .should('be.visible')            //Hero Banner
  .wait(2000)
cy.get('.tag.tag--swatch')
  .contains('Academy Blue')
  .click()  
  .wait(1000)            //Selecting Color  Academy Blue 
cy.get('.tag.tag--swatch')
  .contains('Black')
  .click()  
  .wait(2000)            //Selecting Color Black
cy.get('.tag.tag--swatch')
  .contains('Hi-Vis Yellow')
  .click()  
  .wait(2000)            //Selecting Color Hi-Vis Yellow 
cy.get('.tag.tag--swatch')
  .contains('MultiCam') 
  .click()  
  .wait(1000)           //Selecting Color MultiCam
cy.get('.tag.tag--remove')
  .contains('Academy Blue')
  .click({ force: true }) //Removing color Academy Blue
cy.wait(2000)
cy.get('.tag.tag--remove')
  .contains('Hi-Vis Yellow')
  .click({ force: true })  //Removing color Hi-Vis Yellow
cy.wait(2000)
cy.get('.tag.tag--remove')
  .contains('MultiCam')
  .click({ force: true }) //Removing color MultiCam
cy.wait(2000)

//Size
cy.get('button[data-collapsible-id="filter-size"]').first().click() //Select Size
  .wait(1000)
cy.get('input[type="checkbox"][value="XS"]')         //Checkbox
  .check({ force: true })
  .wait(2000) 
cy.get('input[type="checkbox"][value="S"]')
  .check({ force: true })
  .wait(2000)
cy.get('input[type="checkbox"][value="M"]')
  .check({ force: true })
  .wait(2000)
cy.get('input[type="checkbox"][value="L"]')
  .check({ force: true })
  .wait(2000)                                 //Checkbox
cy.get('.tag.tag--remove')                    //Remove Checkbox
  .contains('M')
  .click({ force: true })
  .wait(2000)
cy.get('.tag.tag--remove')
  .contains('XS')
  .click({ force: true })  
  .wait(2000)
cy.get('.tag.tag--remove')
  .contains('S')
  .click({ force: true })  
  .wait(2000)                                  //Remove Checkbox
//Length  
cy.get('button[data-collapsible-id="filter-length"]').first().click() //Select Length
  .wait(1000)
cy.get('input[type="checkbox"][value="28"]')
  .check({ force: true })
  .wait(1000) 
cy.get('input[type="checkbox"][value="30"]')
  .check({ force: true })
  .wait(1000)
cy.get('input[type="checkbox"][value="32"]')
  .check({ force: true })
  .wait(1000)                                   //Select Length
cy.get('.tag.tag--remove')                      //Remove Length
  .contains('30')
  .click({ force: true })  
  .wait(2000)
cy.get('.tag.tag--remove')
  .contains('32')
  .click({ force: true })  
  .wait(2000)                                   //Remove Length
cy.get('button[data-collapsible-id="filter-price"]').first().click()
cy.wait(3000)


//Women
cy.get('a.no-ajax[href="/collections/womens-all"]').first().click();
cy.wait(2000)
cy.get('.collection-hero__image')
  .should('be.visible')            //Hero Banner
  .wait(2000)
cy.get('.tag.tag--swatch')
  .contains('Academy Blue')
  .click()  
  .wait(2000)            //Selecting Color  Academy Blue 
cy.get('.tag.tag--swatch')
  .contains('Black')
  .click()  
  .wait(2000)            //Selecting Color Black
cy.get('.tag.tag--swatch')
  .contains('French Blue')
  .click()  
  .wait(2000)            //Selecting Color French Blue
cy.get('.tag.tag--swatch')
  .contains(' Medium Blue ') 
  .click()  
  .wait(2000)           //Selecting Color Medium Blue
cy.get('.tag.tag--remove')
  .contains('Black')
  .click({ force: true })  //Removing color Black
cy.wait(2000)  
cy.get('.tag.tag--remove')
  .contains('French Blue')
  .click({ force: true }) //Removing color French Blue
cy.wait(2000)
cy.get('.tag.tag--remove')
  .contains('Medium Blue')
  .click({ force: true }) //Removing color Medium Blue
cy.wait(2000)

//Size
cy.get('button[data-collapsible-id="filter-size"]').first().click() //Select Size
  .wait(1000)
cy.get('input[type="checkbox"][value="XS"]')         //Checkbox
  .check({ force: true })
  .wait(2000) 
cy.get('input[type="checkbox"][value="S"]')
  .check({ force: true })
  .wait(2000)
cy.get('input[type="checkbox"][value="M"]')
  .check({ force: true })
  .wait(2000)
cy.get('input[type="checkbox"][value="L"]')
  .check({ force: true })
  .wait(2000)                                 //Checkbox
cy.get('.tag.tag--remove')                    //Remove Checkbox
  .contains('M')
  .click({ force: true })
  .wait(2000)
cy.get('.tag.tag--remove')
  .contains('XS')
  .click({ force: true })  
  .wait(2000)
cy.get('.tag.tag--remove')
  .contains('S')
  .click({ force: true })  
  .wait(2000)                                  //Remove Checkbox

//Length  
cy.get('button[data-collapsible-id="filter-length"]').first().click() //Select Length
  .wait(1000)
cy.get('input[type="checkbox"][value="Regular"]')
  .check({ force: true })
  .wait(1000) 
cy.get('input[type="checkbox"][value=\'Regular - 31"\']')
  .check({ force: true })
  .wait(1000)
cy.get('input[type="checkbox"][value="Tall"]')
  .check({ force: true })
  .wait(1000)                                   //Select Length
cy.get('.tag.tag--remove')                      //Remove Length
  .contains('Regular')
  .click({ force: true })  
  .wait(2000)
cy.get('.tag.tag--remove')
  .contains('Regular - 31')
  .click({ force: true })  
  .wait(2000)                                   //Remove Length
cy.get('button[data-collapsible-id="filter-price"]').first().click()                        
cy.wait(3000)
})


//HP Shoping Section
it('HP Shopping Section',()=>{
        Cypress.on('uncaught:exception', (err, runnable) => {
       return false;
        });
cy.visit('https://www.firsttactical.com')
cy.wait(2000) 
cy.get('.shopify-section.index-section')
  .find('.grid.grid--uniform')
  .should('exist')
  .then(()=>{
    cy.log('Different Shoping Section is Present')
  })
cy.wait(2000)
//Men's Pant
cy.get('.grid__item.small--one-half.medium-up--one-quarter')  
  .contains("Men's Pants")
  .click()
  .then(()=>{
    cy.log("Men's Pant is Opened")
    }) 
cy.go('back'); 
cy.wait(2000)   
//Men's Shirts
cy.get('.grid__item.small--one-half.medium-up--one-quarter')  
  .contains("Men's Shirts")
  .click()
  .then(()=>{
    cy.log(" Men's Shirts is Opened")
    }) 
cy.go('back'); 
cy.wait(2000) 
//Backpacks
cy.get('.grid__item.small--one-half.medium-up--one-quarter')  
  .contains("Backpacks")
  .click()
  .then(()=>{
    cy.log("Backpacks is Opened")
    }) 
cy.go('back'); 
cy.wait(2000) 
//Men's Footwear
cy.get('.grid__item.small--one-half.medium-up--one-quarter')  
  .contains("Men's Footwear")
  .click()
  .then(()=>{
    cy.log("Men's Footwear  is Opened")
    }) 
cy.go('back'); 
cy.wait(2000) 

  
//Best Seller  
cy.get('.shopify-section.index-section')
  .find('.grid-overflow-wrapper') 
  .should('exist') 
  .then(()=>{
    cy.log('Best Seller section is Present')
  });
cy.wait(2000)  
cy.get('.btn.btn--secondary.btn--small.section-header__link')  
  .contains('View all')
  .click()
cy.go('back');
cy.wait(2000)
cy.get('.site-nav__item.site-nav--has-dropdown')  
  .contains('Shop')
  .trigger('mouseover');
cy.wait(1000)
cy.get('.site-nav__item.site-nav__expanded-item')
  .contains('Our Story')
  .click()
  .then(()=>{
    cy.log('Our Story is clicked and opened')
  })
  .go('back')
cy.wait(2000)  
cy.get('.site-nav__item.site-nav__expanded-item')
  .contains('Wear Test')
  .click()
  .then(()=>{
    cy.log('Wear Test is clicked and opened')
  })
  .go('back')
cy.wait(2000); 
})


//Footer
it('Footer',()=>{
        Cypress.on('uncaught:exception', (err, runnable) => {
       return false;
        });
cy.visit('https://www.firsttactical.com')
cy.wait(2000)
cy.get('.site-footer')
  .should('be.visible')
cy.get('a[href="/"]')                         //Logo
  .should('be.visible')
  .then(()=>{
    cy.log('Logo is Displayed in Footer section')
  })
cy.get('.grid__item.footer__item--1494301487049')
  .contains('About Us')
  .then(()=>{
    cy.log('About us section is present')
  })
cy.get('.grid__item.footer__item--ca786ba4-10b8-4245-963b-70310dd73ae1') 
  .contains('Shipping') 
  .then(()=>{
    cy.log('Shipping section is present')
  })
cy.get('.grid__item.footer__item--8d9301a6-a5f5-40f4-b77e-6b53ced10c1a') 
  .contains('Customer Assistance')
  .then(()=>{
    cy.log('Customer Assistance section is present')
  })
    })     

     
//SRP, PDP, PLP
it('SRP, PDP, PLP',()=>{
        Cypress.on('uncaught:exception', (err, runnable) => {
       return false;
        });
cy.visit('https://www.firsttactical.com')
cy.wait(2000)
cy.get('a[href="/search"]').click()
cy.get('input[type="search"]').type('Pants{enter}'); //SRP
cy.wait(2000)
cy.get('#CollectionAjaxContent .grid.grid--uniform')   //PLP
  .find('.grid__item')                                 
  .first()                                             
  .click() 
cy.wait(3000);                                              //PDP
})  
      

 //Add to cart 
it('Add to cart ',()=>{
        Cypress.on('uncaught:exception', (err, runnable) => {
       return false;
        });
cy.visit('https://www.firsttactical.com')
cy.wait(2000)
cy.get('a[href="/search"]').click()
cy.get('input[type="search"]').type('Pants{enter}');
cy.wait(2000)
cy.get('#CollectionAjaxContent .grid.grid--uniform')   //Selecting product 1
  .find('.grid__item')                                 
  .first()                                             
  .click()   
cy.get('button[type="submit"]')    //Click on add to Cart Button
  .should('be.visible')
  .contains('Add to cart')
  .click();
cy.get('.js-qty__adjust--minus')
  .should('be.visible')
  .and('not.be.disabled')
  .first()
  .click();                     //Removing product from cart
cy.wait(3000)  
  .go('back')
cy.wait(3000)
cy.get('#CollectionAjaxContent .grid.grid--uniform')   //Selecting product 2
  .find('.grid__item') 
  .eq(1)
  .click();
cy.wait(3000)   
cy.get('.product-block.product-block--price') 
  .find('[data-product-price]') 
  .should('be.visible')
  .invoke('text')
  .then((pricepdp) => {
    cy.log('Product price is: ' + pricepdp.trim());
  })
cy.get('button[type="submit"]')    //Click on add to Cart Button
  .should('be.visible')
  .contains('Add to cart')
  .click();
cy.wait(3000)
cy.get('.js-qty__adjust--plus')
  .should('be.visible')
  .and('not.be.disabled')
  .first()
  .click();                       //Increasing the quanity of the product in the cart
cy.wait(3000)
})


//Checkout
it('Checkout',()=>{
        Cypress.on('uncaught:exception', (err, runnable) => {
       return false;
        });
cy.visit('https://www.firsttactical.com')
cy.wait(2000)
cy.get('a[href="/search"]').click()
cy.get('input[type="search"]').type('Pants{enter}');
cy.wait(2000)
cy.get('#CollectionAjaxContent .grid.grid--uniform')   //Selecting product 1
  .find('.grid__item')                                 
  .first()                                             
  .click()   
cy.get('button[type="submit"]')    //Click on add to Cart Button
  .should('be.visible')
  .contains('Add to cart')
  .click();
cy.wait(3000)  
cy.get('button[type=submit]')       //Click on  Checkout button
  .should('be.visible')
  .contains('Check out') 
  .click() 
cy.wait(2000) 
cy.get('div._5uqybw1 strong')    //Check price from Checkout
  .invoke('text')
  .then((price) => {
    cy.log(`Product price: ${price.trim()}`);
  });
cy.wait(3000)
cy.get('input[id="email"]')
  .type('arunjacob1718@gmail.com')    //Email id
cy.wait(2000)  
cy.get('input[name="firstName"]')
  .should('be.visible')
  .and('not.be.disabled')
  .first()
  .type('Arun')                     //Enter first name
cy.wait(2000)    
cy.get('input[name="lastName"]')
  .should('be.visible')
  .and('not.be.disabled')
  .first()
  .type('jacob')                 //Enter last name
cy.wait(2000)    
cy.get('input[name="address1"]')
  .should('be.visible')
  .and('not.be.disabled')
  .first()
  .type('John Doe, 456 Elm Street, Suite 3, Los Angeles, CA 90001,USA')       //Enter Address
cy.wait(2000)    
cy.get('input[name="address2"]')
  .should('be.visible')
  .and('not.be.disabled')
  .first()
  .type('Apt 4B, Unit 200, #3',{force: true})               //Enter Appartment
cy.wait(2000)     
cy.get('input[name="city"]')
  .should('be.visible')
  .and('not.be.disabled')
  .first()
  .type('Newyork')                            //Enter City
cy.wait(2000)     
cy.get('input[name="postalCode"]')
  .should('be.visible')
  .and('not.be.disabled')
  .first()
  .type('42223')                         //Enter Postalcode
cy.wait(2000)      
cy.get('input[name="phone"]')
  .should('be.visible')
  .and('not.be.disabled')
  .first()
  .type('+1-212-456-7890')               //Enter Phone number
  })     
})

     