
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { BorrowStatus } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';

import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestStatusDto } from './dto/update-borrow-request-status.dto';

import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // Create a new borrow request
  async create(
    userId: string,
    createBorrowRequestDto: CreateBorrowRequestDto,
  ) {
    const { bookId } = createBorrowRequestDto;

    // Check whether the requested book exists
    const book = await this.prisma.book.findUnique({
      where: { id: bookId },
    });

    if (!book) {
      throw new NotFoundException(
        `Book with ID ${bookId} not found`,
      );
    }

    // Create the borrow request
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId,
      },
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // Update the status of a borrow request
  async updateStatus(
    id: string,
    updateBorrowRequestStatusDto: UpdateBorrowRequestStatusDto,
  ) {
    const { status } = updateBorrowRequestStatusDto;

    // Find the borrow request
    const borrowRequest =
      await this.prisma.borrowRequest.findUnique({
        where: { id },
      });

    if (!borrowRequest) {
      throw new NotFoundException(
        `Borrow request with ID ${id} not found`,
      );
    }

    // Prevent invalid status transitions
    if (
      borrowRequest.status === BorrowStatus.RETURNED ||
      borrowRequest.status === BorrowStatus.REJECTED
    ) {
      throw new BadRequestException(
        `Cannot update a request with status ${borrowRequest.status}`,
      );
    }

    // Prepare the update data
    const updateData: {
      status: BorrowStatus;
      dueDate?: Date;
      returnDate?: Date;
      fineAmount?: number;
    } = {
      status,
    };

    // Assign a due date when the request is approved
    if (status === BorrowStatus.APPROVED) {
      const dueDate = new Date();

      // Set the borrowing period to 14 days
      dueDate.setDate(dueDate.getDate() + 14);

      updateData.dueDate = dueDate;
    }

    // Record the return date and calculate the fine
    if (status === BorrowStatus.RETURNED) {
      const returnDate = new Date();

      updateData.returnDate = returnDate;

      // Calculate the fine if a due date exists
      if (borrowRequest.dueDate) {
        updateData.fineAmount = calculateFine(
          borrowRequest.dueDate,
          returnDate,
          500,
        );
      }
    }

    // Save the updated borrow request
    return this.prisma.borrowRequest.update({
      where: { id },
      data: updateData,
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // Retrieve all borrow requests for librarian administration
  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
