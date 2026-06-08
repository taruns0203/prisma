import prisma from "../DB/db.config.js";

const fetchPosts = async (req, res) => {
    const posts = await prisma.post.findMany({
        include: {
            comments: true
        }
    });

    return res.json({ status: 200, posts: posts });

}

const showPost = async (req, res) => {
    const postId = req.params.id;
    const post = await prisma.post.findFirst({
        where: {
            id: Number(postId)
        }
    })

    return res.json({ status: 200, post })

}

const createPost = async (req, res) => {
    console.log("Req Body : ", req.body);
    const { userId, user_id, title, description } = req.body;

    const newPost = await prisma.post.create({
        data: {
            userId: Number(userId || user_id),
            title: title,
            description: description,
        },
    });

    res.status(201).json({ message: "Post created successfully", post: newPost });
};

const updatePost = async (req, res) => {
    const postId = req.params.id;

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

const deletePost = async (req, res) => {
    const postId = req.params.id;
    await prisma.post.delete({
        where: {
            id: Number(postId)
        }
    })

    return res.json({ status: 200, message: "Deleted successfully" })
}


export {
    createPost,
    updatePost,
    fetchPosts,
    showPost,
    deletePost
}