import { getComments } from './api.js'
import { updateComments } from './comments.js'
import { renderComments } from './render.js'
import { initAddCommentHandler } from './handlers.js'

const commentsList = document.querySelector('.comments')

export const fetchAndRenderComments = (isFirstLoad = false) => {
    if (isFirstLoad) {
        commentsList.innerHTML =
            '<li>Пожалуйста подождите, загружаю комментарии...</li>'
    }

    return getComments().then((commentsData) => {
        updateComments(commentsData)
        renderComments()
    })
}

fetchAndRenderComments(true)
initAddCommentHandler()
