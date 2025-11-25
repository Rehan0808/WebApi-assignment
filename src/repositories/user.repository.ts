import { User } from "../types/user.type";

const users: User[] = [
    { id: "U-1", username: "Ram", email: "ram@example.com", name: "Ram", age: 30 },
    { id: "U-2", username: "Shyam", email: "shyam@example.com", name: "Shyam", age: 25 }
];

export interface IUserRepository {
    getAllUsers(): User[];
    getUserById(id: string): User | undefined;
    createUser(user: User): User;
}

export class UserRepository implements IUserRepository {
    getAllUsers(): User[] {
        return users;
    }

    getUserById(id: string): User | undefined {
        return users.find(usr => usr.id === id);
    }

    createUser(newUser: User): User {
        users.push(newUser);
        return newUser;
    }
}
