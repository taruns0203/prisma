import prisma from "../DB/db.config.js";

const fetchUsers = async (req, res) => {
  const users = await prisma.user.findMany({
    include: {
      posts: {
        select: {
          title: true,
          commentCount: true
        }
      }
    }
  });

  return res.json({ status: 200, users: users });

}

const showUser = async (req, res) => {
  const userId = req.params.id;
  const user = await prisma.user.findFirst({
    where: {
      id: Number(userId)
    }
  })

  return res.json({ status: 200, user })

}

const createUser = async (req, res) => {
  console.log("Req Body : ", req.body);
  const { name, email, password } = req.body;

  const findUser = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (findUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const newUser = await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: password,
    },
  });

  res.status(201).json({ message: "User created successfully", user: newUser });
};

const updateUser = async (req, res) => {
  const userId = req.params.id;

  const { name, email, password } = req.body;

  await prisma.user.update({
    where: {
      id: Number(userId)
    },
    data: {
      name: name,
      email, password
    }
  })

  return res.json({ status: 200, message: "Updated successfully" })
}

const deleteUser = async (req, res) => {
  const userId = req.params.id;
  await prisma.user.delete({
    where: {
      id: Number(userId)
    }
  })

  return res.json({ status: 200, message: "Deleted successfully" })
}


export {
  createUser,
  updateUser,
  fetchUsers,
  showUser,
  deleteUser
}