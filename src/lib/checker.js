// Analyse des règles de validation et libellés lisibles.

export function parseCheck(check) {
  if (typeof check !== 'string') return check
  const [type, ...rest] = check.split('|')
  switch (type) {
    case 'sel':
      return { type, selector: rest[0] }
    case 'count':
      return { type, selector: rest[0], min: Number(rest[1] || 1) }
    case 'text':
      return { type, value: rest.join('|') }
    case 'code':
      return { type, value: rest.join('|') }
    case 'notcode':
      return { type, value: rest.join('|') }
    case 'attr':
      return { type, selector: rest[0], attr: rest[1] }
    case 'attrval':
      return { type, selector: rest[0], attr: rest[1], value: rest.slice(2).join('|') }
    case 'css':
      return { type, selector: rest[0], prop: rest[1], expected: rest.slice(2).join('|') }
    case 'csscontains':
      return { type, selector: rest[0], prop: rest[1], expected: rest.slice(2).join('|') }
    case 'class':
      return { type, value: rest.join('|') }
    case 'output':
      return { type, value: rest.join('|') }
    default:
      return { type: 'raw', value: check }
  }
}

export function checkLabel(check) {
  const c = parseCheck(check)
  switch (c.type) {
    case 'sel':
      return `Un élément ${c.selector} est présent`
    case 'count':
      return `Au moins ${c.min} élément${c.min > 1 ? 's' : ''} ${c.selector}`
    case 'text':
      return `Le texte « ${c.value} » est visible`
    case 'code':
      return `Le code contient « ${c.value} »`
    case 'notcode':
      return `Le code ne contient pas « ${c.value} »`
    case 'attr':
      return `L'attribut ${c.attr} est rempli sur ${c.selector}`
    case 'attrval':
      return `${c.selector} a ${c.attr}="${c.value}"`
    case 'css':
      return `${c.selector} utilise ${c.prop}: ${c.expected}`
    case 'csscontains':
      return `${c.selector} : ${c.prop} contient « ${c.expected} »`
    case 'class':
      return `La classe ${c.value} est utilisée`
    case 'output':
      return `La console affiche « ${c.value} »`
    case 'js':
      return c.label || `${c.expr} → ${JSON.stringify(c.expected)}`
    default:
      return c.label || 'Règle personnalisée'
  }
}
