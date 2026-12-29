// Vim-style keyboard navigation.
//   j / k            scroll one line down / up
//   Ctrl-D / Ctrl-U  scroll half a page down / up
//   gg / G           scroll to the top / bottom
//   Ctrl-O / Ctrl-I  go back / forward in history; a link to go forward is
//                    shown top right while forward history exists
//   :                open the command line (commands come from _data/intro.yml)
document.addEventListener('keydown', onKeyDown)
document.addEventListener('DOMContentLoaded', initCommandLine)
document.addEventListener('DOMContentLoaded', initForwardLink)
// pageshow also fires when the page is restored from the back/forward cache.
window.addEventListener('pageshow', updateForwardLink)

// Time of the last `g` press, for the `gg` sequence.
const SEQUENCE_TIMEOUT_MS = 1000
let lastGPress = 0

let cmdline
let cmdInput

function isTyping(target) {
    return (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
            ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
    )
}

function lineHeight() {
    const style = getComputedStyle(document.body)
    return parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.5
}

function openCommandLine() {
    cmdline.hidden = false
    cmdInput.value = ''
    cmdInput.focus()
}

function closeCommandLine() {
    cmdline.hidden = true
    cmdInput.blur()
}

function runCommand(name) {
    const commands = JSON.parse(document.body.dataset.commands || '{}')
    if (Object.prototype.hasOwnProperty.call(commands, name)) {
        window.location.href = commands[name]
        closeCommandLine()
    } else if (name === '') {
        closeCommandLine()
    } else {
        // Keep the line open, like Vim keeps its error message visible.
        cmdInput.value = 'E492: Not an editor command: ' + name
        cmdInput.select()
    }
}

function initCommandLine() {
    cmdline = document.querySelector('#cmdline')
    cmdInput = document.querySelector('#cmdline-input')
    cmdline.addEventListener('submit', (event) => {
        event.preventDefault()
        runCommand(cmdInput.value.trim())
    })
    cmdInput.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeCommandLine()
        }
    })
}

// Only browsers with the Navigation API can tell whether forward history
// exists. Elsewhere the link stays hidden and Ctrl-I still works.
function updateForwardLink() {
    const link = document.querySelector('#forward-link')
    link.hidden = !(window.navigation && window.navigation.canGoForward)
}

function initForwardLink() {
    document.querySelector('#forward-link').addEventListener('click', (event) => {
        event.preventDefault()
        history.forward()
    })
    updateForwardLink()
}

function onKeyDown(event) {
    if (event.defaultPrevented || event.metaKey || event.altKey) {
        return
    }
    if (isTyping(event.target)) {
        return
    }

    if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) {
        return
    }

    // `gg` is two `g` presses in a row; any other key breaks the sequence.
    const secondG =
        event.key === 'g' && Date.now() - lastGPress < SEQUENCE_TIMEOUT_MS
    lastGPress = 0

    const key = event.key.toLowerCase()
    if (event.ctrlKey) {
        if (key === 'd' || key === 'u') {
            const sign = key === 'd' ? 1 : -1
            window.scrollBy(0, (sign * window.innerHeight) / 2)
        } else if (key === 'o') {
            history.back()
        } else if (key === 'i') {
            history.forward()
        } else {
            return
        }
    } else if (event.key === ':') {
        openCommandLine()
    } else if (event.key === 'G') {
        window.scrollTo(0, document.documentElement.scrollHeight)
    } else if (event.key === 'g') {
        if (secondG) {
            window.scrollTo(0, 0)
        } else {
            lastGPress = Date.now()
        }
    } else if (!event.shiftKey && (key === 'j' || key === 'k')) {
        window.scrollBy(0, (key === 'j' ? 1 : -1) * lineHeight())
    } else {
        return
    }
    event.preventDefault()
}
