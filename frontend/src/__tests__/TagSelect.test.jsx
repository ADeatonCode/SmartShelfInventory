import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import TagSelect from '../components/TagSelect'

const options = [{ id: '1', name: 'Kitchen' }, { id: '2', name: 'Pantry' }]

describe('TagSelect', () => {
  it('shows options and allows selecting', () => {
    const onChange = vi.fn()
    render(<TagSelect options={options} value={[]} onChange={onChange} allowCreate={false} />)
    const input = screen.getByPlaceholderText('Type to search')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Pan' }})
    const opt = screen.getByText('Pantry')
    fireEvent.mouseDown(opt)
    expect(onChange).toHaveBeenCalled()
  })
})
