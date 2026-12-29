const host = 'https://wedev-api.sky.pro/api/v1/elizaveta-l/comments'

const formatDate = (isoDate) => {
    const date = new Date(isoDate)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = String(date.getFullYear()).slice(-2)
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')

    return `${day}.${month}.${year} ${hours}:${minutes}`
}

export const getComments = () => {
    return fetch(host, {
        method: 'GET',
    })
        .then((response) => {
            if (response.status === 500) {
                throw new Error('Сервер сломался, попробуй позже')
            }
            return response.json()
        })
        .then((responseData) => {
            return responseData.comments.map((comment) => {
                return {
                    name: comment.author.name,
                    date: formatDate(comment.date),
                    text: comment.text,
                    likes: comment.likes,
                    isLiked: comment.isLiked,
                }
            })
        })
}

export const postComment = ({ name, text }) => {
    return fetch(host, {
        method: 'POST',
        body: JSON.stringify({
            name,
            text,
            // forceError: true, // Раскомментируй на время проверки 500-й ошибки!
        }),
    }).then((response) => {
        if (response.status === 400) {
            throw new Error(
                'Имя и комментарий должны быть не короче 3 символов',
            )
        }
        if (response.status === 500) {
            throw new Error('Сервер сломался, попробуй позже')
        }
        return response.json()
    })
}
