import { format } from 'date-fns';

export interface commentType {
    'id': number,
    'author': string,
    'comment_text': string,
    'likes': number,
    'pub_date': string
}

function Comment(props: commentType) {
    return (
        <>
            <div className='commentHeader'>
                <span className='author'>{props['author']}</span>
                <span>{`, on ${format(props['pub_date'], 'P')}: `}</span>
            </div>
            <div className='commentText'>
            {`${props['comment_text']}`}
            </div>
        </>
    )
}

export default Comment
