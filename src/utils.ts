export function isExistsMethod(value: string) {
  return value.startsWith('GET')
}

export function getFilePath(value: string) {
  return value.slice(3, value.lastIndexOf('\r') - 3).trim()
}

export function isHTMLFile(value: string) {
  return value.endsWith('.html') || value.endsWith('.htm')
}
