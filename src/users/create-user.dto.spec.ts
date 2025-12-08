import { validate } from "class-validator";
import  CreateUserDto  from "./create-user.dto"

describe('CreateUserDto', () => {

    let dto = new CreateUserDto();
    beforeEach(() => {
        dto = new CreateUserDto();
        dto.name = 'John Doe';
        dto.email = 'giorg@gmail.com';
        dto.password = 'password123A#';
    })

    const testPassword = async (password: string, message: string) => {
        dto.password = password;
        const errors = await validate(dto);
        const passwordError = errors.find((error) => error.property === 'password');
        expect(passwordError).not.toBeUndefined();
        const messages = Object.values(passwordError?.constraints ?? {})
        expect(messages).toContain(message);
    }

    it('should validate complite validation data', async () => {

        const errors = await validate(dto);

        expect(errors.length).toBe(0);
    })

    it('should fail on invalid email', async () => {
        dto.email = 'giorgmai';

        const errors = await validate(dto);

        expect(errors.length).toBe(1);
        expect(errors[0].property).toBe('email');
        expect(errors[0].constraints).toHaveProperty('isEmail');
    })

    it('should fail on invalid name', async () => {
        dto.name = '';

        const errors = await validate(dto);
        expect(errors.length).toBe(1);
        expect(errors[0].property).toBe('name');
        expect(errors[0].constraints).toHaveProperty('isNotEmpty');
    })

    it('should fail withought one uppercase letter', async () => {
        await testPassword('password', 'password must contain at least one uppercase letter');
    })

    it('should fail withought at least 1 number', async () => {
        await testPassword('Password', 'password must contain at least one number');
    })

    it('should fail withought at least 1 special character', async () => {
        await testPassword('Password1', 'password must contain at least one special character');
    })
})