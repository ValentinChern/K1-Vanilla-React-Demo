import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  tags: ['autodocs'],
  args: { label: 'Email', placeholder: 'name@example.com' },
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: "We'll never share your email." } }
export const Error: Story = { args: { error: 'This field is required' } }
export const Disabled: Story = { args: { disabled: true, value: 'demo@example.com' } }
