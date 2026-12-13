import { comments } from './comments.js'
import { renderComments } from './render.js'
import { sanitizeHtml } from './sanitize.js'

const nameInput = document.querySelector('.add-form-name')
const textInput = document.querySelector('.add-form-text')
const addFormButton = document.querySelector('.add-form-button')

export const initLikeButtons = () => {
    const likeButtons = document.querySelectorAll('.like-button')

    for (const likeButton of likeButtons) {
        likeButton.addEventListener('click', (event) => {
            event.stopPropagation()
            const index = likeButton.dataset.index
            const comment = comments[index]

            if (comment.isLiked) {
                comment.likes -= 1
                comment.isLiked = false
            } else {
                comment.likes += 1
                comment.isLiked = true
            }

            renderComments()
        })
    }
}

export const initCommentReplies = () => {
    const commentElements = document.querySelectorAll('.comment')

    for (const commentElement of commentElements) {
        commentElement.addEventListener('click', () => {
            const index = commentElement.dataset.index
            const comment = comments[index]

            textInput.value = `> ${comment.text}\n\n${comment.name}, `
        })
    }
}

export const initAddCommentHandler = () => {
    addFormButton.addEventListener('click', () => {
        const name = nameInput.value.trim()
        const text = textInput.value.trim()

        if (name === '' || text === '') {
            alert(
                'Нельзя добавить комментарий, не указав своего имени или текста комментария!',
            )
            return
        }

        const currentDate = new Date()
        const day = String(currentDate.getDate()).padStart(2, '0')
        const month = String(currentDate.getMonth() + 1).padStart(2, '0')
        const year = String(currentDate.getFullYear()).slice(-2)
        const hours = String(currentDate.getHours()).padStart(2, '0')
        const minutes = String(currentDate.getMinutes()).padStart(2, '0')
        const dateString = `${day}.${month}.${year} ${hours}:${minutes}`

        comments.push({
            name: sanitizeHtml(name),
            date: dateString,
            text: sanitizeHtml(text),
            likes: 0,
            isLiked: false,
        })

        renderComments()

        nameInput.value = ''
        textInput.value = ''
    })
}
