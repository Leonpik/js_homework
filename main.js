console.log('JavaScript homework example file')

function createDomElement(tagName, textContent, container) {
  const element = document.createElement(tagName)
  element.textContent = textContent
  container.appendChild(element)
  return element
}

function setUserInfoCookie(key, value) {
  const encodedValue = encodeURIComponent(value)
  document.cookie = `userInfo=${key}=${encodedValue}; max-age=10; path=/`
  console.log(`Cookie userInfo saved: ${key}=${encodedValue}`)
}

function saveUserInfo(key, value) {
  sessionStorage.setItem(key, value)
  console.log(`Saved ${key}: ${value}`)
}

function getUserInfo(key) {
  const value = sessionStorage.getItem(key)
  console.log(`Retrieved ${key}: ${value}`)
  return value
}

export { createDomElement, setUserInfoCookie, saveUserInfo, getUserInfo }
