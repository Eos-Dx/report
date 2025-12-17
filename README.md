# Report Viewer
Mini-application for displaying medical reports inside iframes using IBox for cross-window communication.

## Quick Start
```html
<!-- Template with placeholders -->
<div>Patient: #fullName</div>
<div>Score: #TRALeft%</div>

<script>
// Connect to parent window
const messenger = await window.ibox.client('*')

// Receive report data
messenger.on('reportData', (data) => {
    updateReport(data); // Safely updates placeholders
    document.querySelector('.summary-text').contentEditable = true
})

// Send summary on request
messenger.on('getSummary', () => {
    return document.querySelector('.summary-text').textContent.trim()
})
</script>
```
## API
updateReport(data)
Replaces #placeholders with values from data object:

```javascript
// Example data
const reportData = {
    fullName: "John Doe",
    TRALeft: "0.52",
}
// In template: #fullName → "John Doe"
```
XSS Protection: Automatically escapes <, >, & characters.

## Security
- All user data is HTML-escaped

- Specify exact origin instead of '*' in production


