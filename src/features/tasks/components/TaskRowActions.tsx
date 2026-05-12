import * as Dropdown from '@radix-ui/react-dropdown-menu'
import { Copy, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Task } from '@/types'

interface Props {
  task: Task
  onEdit: (task: Task) => void
  onDuplicate: (task: Task) => void
  onDelete: (task: Task) => void
}

const itemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '8px 12px',
  fontSize: 13,
  borderRadius: 6,
  cursor: 'pointer',
  outline: 'none',
}

export function TaskRowActions({ task, onEdit, onDuplicate, onDelete }: Props) {
  const { t } = useTranslation()
  return (
    <Dropdown.Root>
      <Dropdown.Trigger asChild>
        <button
          aria-label={t('tasks.rowMenu')}
          style={{
            width: 28,
            height: 28,
            borderRadius: 6,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MoreHorizontal size={16} />
        </button>
      </Dropdown.Trigger>
      <Dropdown.Portal>
        <Dropdown.Content
          align="end"
          sideOffset={4}
          style={{
            background: 'var(--color-surface-raised)',
            border: '1px solid var(--color-border)',
            borderRadius: 8,
            boxShadow: '0 12px 28px rgba(15,18,32,0.12)',
            padding: 4,
            minWidth: 160,
            zIndex: 1000,
          }}
        >
          <Dropdown.Item style={itemStyle} onSelect={() => onEdit(task)}>
            <Pencil size={14} /> {t('common.edit')}
          </Dropdown.Item>
          <Dropdown.Item style={itemStyle} onSelect={() => onDuplicate(task)}>
            <Copy size={14} /> {t('common.duplicate')}
          </Dropdown.Item>
          <Dropdown.Separator
            style={{ height: 1, background: 'var(--color-border)', margin: '4px 0' }}
          />
          <Dropdown.Item
            style={{ ...itemStyle, color: 'var(--color-danger)' }}
            onSelect={() => onDelete(task)}
          >
            <Trash2 size={14} /> {t('common.delete')}
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown.Portal>
    </Dropdown.Root>
  )
}
