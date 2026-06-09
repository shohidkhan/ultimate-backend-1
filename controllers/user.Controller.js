import User from "../models/user.model.js";

export const home = (req, res) => {
  res.send("hello");
};

export const create = async (req, res) => {
  try {
    const { name, age, email, username } = req.body;
    const newUser = await User.create({
      name,
      age,
      email,
      username,
    });

    res
      .status(201)
      .json({ message: "User created successfully", user: newUser });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(400).json({ message: error.message });
  }
};

export const read = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(501).json({ message: error.message });
  }
};

export const readOne = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const userUpdate = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, age, email, username } = req.body;

    console.log(req.body);
    const updateUser = await User.findByIdAndUpdate(id, {
      name,
      age,
      email,
      username,
    });
    res
      .status(200)
      .json({ message: "User updated successfully", user: updateUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const userDelete = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedUser = await User.findByIdAndDelete(id);
    res
      .status(200)
      .json({ message: "User deleted successfully", user: deletedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
