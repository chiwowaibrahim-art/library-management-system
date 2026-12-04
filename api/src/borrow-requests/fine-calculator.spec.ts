import { describe, it, expect } from '@jest/globals';
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const ratePerDay = 500;

  it('should return zero when a book is returned on time', () => {
    const dueDate = new Date('2026-12-01T10:00:00');
    const returnDate = new Date('2026-12-01T10:00:00');

    const fine = calculateFine(
      dueDate,
      returnDate,
      ratePerDay,
    );

    expect(fine).toBe(0);
  });

  it('should calculate the fine when a book is returned late', () => {
    const dueDate = new Date('2026-12-01T10:00:00');
    const returnDate = new Date('2026-12-04T10:00:00');

    const fine = calculateFine(
      dueDate,
      returnDate,
      ratePerDay,
    );

    expect(fine).toBe(1500);
  });
});

