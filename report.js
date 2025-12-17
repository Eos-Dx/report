function updateReport(data) {
    function walkNode(node) {
        if (node.nodeType === Node.TEXT_NODE) {
            let text = node.textContent
            let changed = false
            for (const key in data) {
                if (text.includes(`#${key}`)) {
                    const safeValue = String(data[key])
                        .replace(/&/g, '&amp;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;')
                    text = text.replace(new RegExp(`#${key}`, 'g'), safeValue)
                    changed = true
                }
            }
            if (changed) {
                node.textContent = text
            }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            for (let child of node.childNodes) {
                walkNode(child);
            }
        }
    }
    walkNode(document.body)
}
let summaryElement
const messenger = await window.ibox.client('*')

messenger.on('reportData', (data) => {
    updateReport(data)
    summaryElement = document.querySelector('.summary-text')
    summaryElement.setAttribute('contenteditable', 'true')
})

messenger.on('getSummary', () => {
    return summaryElement.textContent.trim()
})

