import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// 📍 Registro de novo usuário
export const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // verifica se email já existe
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "E-mail já está em uso" });
        }

        // criptografa senha
        const hashedPassword = await bcrypt.hash(password, 10);

        // cria usuário
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
        });

        res.status(201).json({ message: "Usuário registrado com sucesso", user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 📍 Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // verifica usuário
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        // compara senha
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Senha incorreta" });
        }

        // gera token JWT
        const token = jwt.sign(
            { id: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ message: "Login bem-sucedido", token, user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
