document.addEventListener('DOMContentLoaded', onContentLoaded)

const ALIGNMENT_OPTIONS = ['left', 'center']
const THEME_OPTIONS = ['light', 'dark', 'auto']

function getCookie(name) {
    const prefix = name + '='
    const row = document.cookie
        .split('; ')
        .find((entry) => entry.startsWith(prefix))
    return row ? row.slice(prefix.length) : undefined
}

function setCookie(name, value) {
    // path=/ so the value is shared by every section of the site, not just
    // the directory of the page that set it.
    let cookie = `${name}=${value}; path=/; max-age=31536000; SameSite=Lax`
    if (location.protocol === 'https:') {
        cookie += '; Secure'
    }
    document.cookie = cookie
}

// A toggle's stored value, falling back to the value rendered in its button
// (the site default) when the cookie is missing or not one of the options.
function initToggle(button, cookieName, options, apply) {
    const stored = getCookie(cookieName)
    let index = options.indexOf(stored)
    if (index === -1) {
        index = options.indexOf(button.textContent.trim())
    }
    if (index === -1) {
        index = 0
    }

    function select(newIndex) {
        index = newIndex
        apply(options[index])
        setCookie(cookieName, options[index])
    }

    apply(options[index])
    button.addEventListener('click', () => select((index + 1) % options.length))
}

// Vim shows how many lines a closed fold hides: "+--  3 lines: title".
function initFolds() {
    document.querySelectorAll('details.fold').forEach((fold) => {
        const lines = fold.querySelectorAll('li, :scope > p').length
        fold.querySelector('summary').dataset.lines = Math.max(lines, 1)
    })
}

function onContentLoaded() {
    initFolds()
    const alignmentButton = document.querySelector('#alignment-button')
    initToggle(alignmentButton, 'alignment', ALIGNMENT_OPTIONS, (alignment) => {
        alignmentButton.textContent = alignment
        document.querySelector('.site-body').style.margin =
            alignment === 'left' ? 0 : 'auto'
    })

    const themeButton = document.querySelector('#theme-button')
    initToggle(themeButton, 'background', THEME_OPTIONS, (theme) => {
        themeButton.textContent = theme
        document.documentElement.setAttribute('data-theme', theme)
    })
}
