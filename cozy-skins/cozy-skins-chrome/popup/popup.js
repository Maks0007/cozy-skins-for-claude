const snow = document.getElementById('snow')
const skins = [...document.querySelectorAll('input[name="skin"]')]

document.documentElement.lang = chrome.i18n.getUILanguage()
for (const el of document.querySelectorAll('[data-text]')) {
  el.textContent = chrome.i18n.getMessage(el.dataset.text)
}

chrome.storage.local.get({ skin: 'christmas', snow: true }).then(saved => {
  for (const input of skins) input.checked = input.value === saved.skin
  snow.checked = saved.snow
  snow.disabled = saved.skin === 'off'
})

for (const input of skins) {
  input.addEventListener('change', () => {
    snow.disabled = input.value === 'off'
    chrome.storage.local.set({ skin: input.value })
  })
}
snow.addEventListener('change', () => chrome.storage.local.set({ snow: snow.checked }))
