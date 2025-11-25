import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { CreateUserSchema } from "../dtos/user.dto";

const userService = new UserService();

export class UserController {

    createUser = (req: Request, res: Response) => {
        const validation = CreateUserSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({ errors: validation.error.issues });
        }

        try {
            const newUser = userService.createUser(validation.data);
            return res.status(201).json(newUser);
        } catch (err: any) {
            return res.status(409).json({ error: err.message });
        }
    };

    getUsers = (req: Request, res: Response) => {
        const users = userService.getUsers();
        res.status(200).json(users);
    };

    getUserById = (req: Request, res: Response) => {
        const userId = req.params.userid;
        const user = userService.getUsers().find(u => u.id === userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json(user);
    };
}
