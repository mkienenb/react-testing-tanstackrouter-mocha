import { describe, it } from 'mocha'
import { expect } from 'chai'
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { renderWithRouter } from './renderWithRouter.js'

describe('Routing', () => {

    it('navigates when link is clicked', async () => {
        console.warn("userEvent.setup()")
        const user = userEvent.setup()

        console.warn("renderWithRouter('/')")
        await renderWithRouter('/')

        screen.debug()

        // Verify we start on Home
        console.warn("expect(screen.getByText('Home')).to.exist")
        expect(await screen.findByText('Home')).to.exist

        screen.debug()

        // Click link
        await user.click(screen.getByText('Go to About'))

        // Verify navigation occurred
        expect(await screen.findByText('About')).to.exist
    })

})