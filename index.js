import { getComments } from './api.js'
import { updateComments } from './comments.js'
import { renderComments } from './render.js'
import { initAddCommentHandler } from './handlers.js'

getComments().then((commentsData) => {
    updateComments(commentsData)
    renderComments()
})

initAddCommentHandler()
