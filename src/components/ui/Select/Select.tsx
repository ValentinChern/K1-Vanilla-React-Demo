import ReactSelect, {
  type GroupBase,
  type Props as ReactSelectProps,
} from 'react-select'
import CreatableSelect from 'react-select/creatable'
import { cn } from '@/utils/cn'
import styles from './Select.module.scss'

export interface SelectOption<V = string> {
  value: V
  label: string
}

export type SelectProps<O = SelectOption, M extends boolean = false> = ReactSelectProps<
  O,
  M,
  GroupBase<O>
> & {
  creatable?: boolean
  className?: string
}

export function Select<O = SelectOption, M extends boolean = false>({
  creatable,
  className,
  classNamePrefix = 'rs',
  ...props
}: SelectProps<O, M>) {
  const Component = creatable ? (CreatableSelect as typeof ReactSelect) : ReactSelect
  return (
    <div className={cn(styles.wrapper, className)}>
      <Component<O, M, GroupBase<O>> classNamePrefix={classNamePrefix} {...props} />
    </div>
  )
}
