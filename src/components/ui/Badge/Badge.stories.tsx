import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './Badge'

const meta: Meta<typeof Badge> = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Badge' },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Success: Story = { args: { severity: 'success' } }
export const Info: Story = { args: { severity: 'info' } }
export const Warning: Story = { args: { severity: 'warning' } }
export const Danger: Story = { args: { severity: 'danger' } }
export const Neutral: Story = { args: { severity: 'neutral' } }

export const AllSeverities: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Badge severity="success" dot>Success</Badge>
      <Badge severity="info" dot>Info</Badge>
      <Badge severity="warning" dot>Warning</Badge>
      <Badge severity="danger" dot>Danger</Badge>
      <Badge severity="neutral" dot>Neutral</Badge>
    </div>
  ),
}
