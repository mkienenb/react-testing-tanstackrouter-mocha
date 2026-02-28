const { describe, it } = require('mocha')
const { expect } = require('chai')
const { render, screen } = require('@testing-library/react')
const userEvent = require('@testing-library/user-event').default
const { renderWithRouter } = require('./renderWithRouter')

describe('Routing', () => {
    it('navigates when link is clicked', async () => {
        console.warn("userEvent.setup()")
        const user = userEvent.setup()

        console.warn("renderWithRouter('/')")
        await renderWithRouter('/')

        screen.debug()

        // Verify we start on Home
        console.warn("expect(screen.findByText('Home')).to.exist")
        expect(await screen.findByText('Home')).to.exist

        screen.debug()

        // Click link
        await user.click(screen.getByText('Go to About'))

        // Verify navigation occurred
        expect(await screen.findByText('About')).to.exist
    })
})