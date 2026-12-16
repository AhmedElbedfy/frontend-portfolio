const tagsEl = document.getElementById('tags')
const textarea = document.getElementById('textarea')

if (window.self === window.top) textarea.focus() // skip when shown as a preview, so it can't pull the showcase page

textarea.addEventListener('keyup', (e) => {
    createTags(e.target.value)

    if (e.key === 'Enter') {
        setTimeout(() => {
            e.target.value = ""
        }, 10)

        randomSelect()
    }
})

function createTags(input) {
    const tags = input.split(',').filter(tag => tag.trim() !== '').map(tag => tag.trim())

    tagsEl.innerHTML = ''

    tags.forEach(tag => {
        const tagEl = document.createElement('span')
        tagEl.classList.add('tag')
        tagEl.innerText = tag

        tagsEl.appendChild(tagEl)
    })
}

function randomSelect() {
    const times = 30

    const interval = setInterval(() => {
        const randomTag = pickRandomTag()

        highlightTag(randomTag)
        setTimeout(() => {
            unHighlightTag(randomTag)
        }, 100)
    }, 100);

    setTimeout(() => {
        clearInterval(interval)

        setTimeout(() => {
            const randomTag = pickRandomTag()

            highlightTag(randomTag)

            // filterOtherTags(randomTag) 
        }, 100)

    }, times * 100)
}

function pickRandomTag() {
    const tags = document.getElementsByClassName('tag')
    return tags[Math.floor(tags.length * Math.random())]
}

function highlightTag(tag) {
    tag.classList.add('highlight')
}

function unHighlightTag(tag) {
    tag.classList.remove('highlight')
}

function filterOtherTags(chosenTag) {
    tagsEl.innerHTML = ""
    tagsEl.appendChild(chosenTag)
}