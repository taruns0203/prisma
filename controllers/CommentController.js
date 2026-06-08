import prisma from "../DB/db.config.js";

const fetchComments = async (req, res) => {
    const comments = await prisma.post.findMany({});

    return res.json({ status: 200, comments: comments });

}

const showComment = async (req, res) => {
    const commentId = req.params.id;
    const comment = await prisma.comment.findFirst({
        where: {
            id: Number(commentId)
        }
    })

    return res.json({ status: 200, comment })

}

const creatComment = async (req, res) => {
    console.log("Req Body : ", req.body);
    const { user_id, post_id, comment } = req.body;

    //Increase the comment counter
    await prisma.post.update({
        where: {
            id: Number(post_id)
        },
        data: {
            commentCount: { increment: 1 }
        }
    })

    const newComment = await prisma.comment.create({
        data: {
            userId: Number(user_id),
            postId: Number(post_id),
            comment: comment,
        },
    });

    res.status(201).json({ message: "Comment created successfully", comment: newComment });
};

const updateComment = async (req, res) => {
    const commentId = req.params.id;

    const { title, description } = req.body;

    await prisma.post.update({
        where: {
            id: Number(postId)
        },
        data: {
            title: title,
            description: description
        }
    })

    return res.json({ status: 200, message: "Updated successfully" })
}

const deleteComment = async (req, res) => {
    const commentId = req.params.id;
    //Decrese the comment counter
    await prisma.post.update({
        where: {
            id: Number(post_id)
        },
        data: {
            commentCount: { decrement: 1 }
        }
    })
    await prisma.comment.delete({
        where: {
            id: Number(commentId)
        }
    })

    return res.json({ status: 200, message: "Deleted successfully" })
}


export {
    creatComment,
    updateComment,
    fetchComments,
    showComment,
    deleteComment
}