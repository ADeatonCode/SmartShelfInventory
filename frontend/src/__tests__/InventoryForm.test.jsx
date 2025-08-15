import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import InventoryForm from '../components/InventoryForm'
import { StoreProvider } from '../context/StoreContext'

describe('InventoryForm', () => {
  it('calls onSaved with form data', () => {
    const onSaved = vi.fn()
    render(
      <StoreProvider>
        <InventoryForm onSaved={onSaved} onCancel={()=>{}} />
      </StoreProvider>
    )
    const name = screen.getByLabelText(/Name/i)
    fireEvent.change(name, { target: { value: 'Socks' }})
    const save = screen.getByText('Save')
    fireEvent.click(save)
    expect(onSaved).toHaveBeenCalled()
  })
})
