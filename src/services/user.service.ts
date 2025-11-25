import { UserRepository, IUserRepository } from "../repositories/user.repository";
import { User } from "../types/user.type";
import { CreateUserDTO } from "../dtos/user.dto";

const userRepository: IUserRepository = new UserRepository();

export class UserService {

    getUsers = (): User[] => {
        return userRepository.getAllUsers().map(user => ({
            ...user,
            name: user.name.toUpperCase()
        }));
    };

    createUser = (userData: CreateUserDTO): User => {
        const exists = userRepository.getUserById(userData.id);
        if (exists) {
            throw new Error("User ID already exists");
        }
        return userRepository.createUser(userData);
    };
}
