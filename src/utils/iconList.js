export const popularIcons = [
  { icon: 'mdi-sword', name: 'Оружие' },
  { icon: 'mdi-shield', name: 'Защита' },
  { icon: 'mdi-flask', name: 'Зелье' },
  { icon: 'mdi-key', name: 'Ключ' },
  { icon: 'mdi-diamond-stone', name: 'Драгоценность' },
  { icon: 'mdi-cash', name: 'Деньги' },
  { icon: 'mdi-package-variant', name: 'Контейнер' },
  { icon: 'mdi-book', name: 'Книга' },
  { icon: 'mdi-crystal-ball', name: 'Магия' },
  { icon: 'mdi-food', name: 'Еда' },
  { icon: 'mdi-gift', name: 'Разное' },
]

export function getIconOptions() {
  return popularIcons.map((item) => ({
    title: item.name,
    value: item.icon,
    icon: item.icon,
  }))
}
