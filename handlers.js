import { postComment } from './api.js'
import { comments } from './comments.js'
import { renderComments } from './render.js'
import { sanitizeHtml } from './sanitize.js'
import { fetchAndRenderComments } from './index.js'

const nameInput = document.querySelector('.add-form-name')
const textInput = document.querySelector('.add-form-text')
const addFormButton = document.querySelector('.add-form-button')
const addForm = document.querySelector('.add-form')
const formLoading = document.querySelector('.form-loading')

const delay = (interval = 300) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve()
        }, interval)
    })
}

export const initLikeButtons = () => {
    const likeButtons = document.querySelectorAll('.like-button')

    for (const likeButton of likeButtons) {
        likeButton.addEventListener('click', (event) => {
            event.stopPropagation()
            const index = likeButton.dataset.index
            const comment = comments[index]

            if (comment.isLikeLoading) {
                return
            }

            comment.isLikeLoading = true
            renderComments()

            delay(2000).then(() => {
                comment.likes = comment.isLiked
                    ? comment.likes - 1
                    : comment.likes + 1
                comment.isLiked = !comment.isLiked
                comment.isLikeLoading = false
                renderComments()
            })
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
            if (name.length < 3 || text.length < 3) {
                alert('Имя и комментарий должны быть не короче 3 символов')
                return
            }
        }

        addForm.style.display = 'none'
        formLoading.style.display = 'block'

        postComment({
            name: sanitizeHtml(name),
            text: sanitizeHtml(text),
        })
            .then(() => {
                return fetchAndRenderComments()
            })
            .then(() => {
                nameInput.value = ''
                textInput.value = ''
            })
            .catch((error) => {
                if (error.message === 'Failed to fetch') {
                    alert('Кажется, у вас сломался интернет, попробуйте позже')
                } else {
                    alert(error.message)
                }
            })

            .finally(() => {
                addForm.style.display = 'flex'
                formLoading.style.display = 'none'
            })
    })
}
