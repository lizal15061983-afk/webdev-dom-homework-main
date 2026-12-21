import { getComments, postComment } from './api.js'
import { comments, updateComments } from './comments.js'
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

        if (name.length < 3 || text.length < 3) {
            alert('Имя и текст комментария должны содержать хотя бы 3 символа!')
            return
        }

        postComment({
            name: sanitizeHtml(name),
            text: sanitizeHtml(text),
        })
            .then(() => {
                return getComments()
            })
            .then((commentsData) => {
                updateComments(commentsData)
                renderComments()
                nameInput.value = ''
                textInput.value = ''
            })
            .catch((error) => {
                alert(error.message)
            })
    })
}
