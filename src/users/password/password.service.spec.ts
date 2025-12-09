import { Test, TestingModule } from '@nestjs/testing';
import { PasswordService } from './password.service';
import * as bcrypt from 'bcrypt';


jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

describe('PasswordService', () => {
  let service: PasswordService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PasswordService],
    }).compile();

    service = module.get<PasswordService>(PasswordService);
  });


  it('should hash a password', async () => {
    const mockHash = 'hashedPassword';
    (bcrypt.hash as jest.Mock).mockResolvedValue(mockHash);
    const password = 'myPassword';
    const result = await service.hash(password);
    expect(bcrypt.hash).toHaveBeenCalledWith(password, 10);
    expect(result).toBe(mockHash);

  })

  it('should verify a password', async () => {
    const mockCompareResult = true;
    (bcrypt.compare as jest.Mock).mockResolvedValue(mockCompareResult);
    const plainPassword = 'myPassword';
    const hashedPassword = 'hashedPassword';
    const result = await service.verify(plainPassword, hashedPassword);
    expect(bcrypt.compare).toHaveBeenCalledWith(plainPassword, hashedPassword);
    expect(result).toBe(mockCompareResult)
  })

  it('should fail on inceorrect password verification', async () => {
    (bcrypt.compare as jest.Mock).mockResolvedValue(false);
    const plainPassword = 'wrongPassword';
    const hashedPassword = 'hashedPassword';
    const result = await service.verify(plainPassword, hashedPassword);
    expect(bcrypt.compare).toHaveBeenCalledWith(plainPassword, hashedPassword);
    expect(result).toBe(false)
  })
});
