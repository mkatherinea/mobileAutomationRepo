import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import SecurePage from '../pageobjects/secure.page.js'

describe('Test de smoke basico', () => {
    it('should login with valid credentials', async () => {
        console.log('La app está abierta')
        await driver.pause(5000);
    })
})

