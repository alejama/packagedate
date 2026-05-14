function getTimeStamp() {
    return Date.now();
}

function getLongTime(locate = 'es-ES') {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        seconds: 'numeric',
        timeZoneName: 'short'
    }
    return new Date().toLocaleDateString(locate, options)
}

module.exports = {
    getTimeStamp,
    getLongTime
}