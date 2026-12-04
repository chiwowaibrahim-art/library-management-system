
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from '@prisma/client';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a new booking
  async create(userId: string, createBookingDto: CreateBookingDto) {
    const { spaceId, startTime, endTime } = createBookingDto;

    // Convert the supplied dates into JavaScript Date objects
    const start = new Date(startTime);
    const end = new Date(endTime);

    // Ensure the end time is later than the start time
    if (end <= start) {
      throw new BadRequestException(
        'End time must be later than start time',
      );
    }

    // Check whether the requested space exists
    const space = await this.prisma.space.findUnique({
      where: { id: spaceId },
    });

    if (!space) {
      throw new NotFoundException(
        `Space with ID ${spaceId} not found`,
      );
    }

    // Check for overlapping bookings
    const overlappingBooking =
      await this.prisma.booking.findFirst({
        where: {
          spaceId,
          status: {
            in: [
              BookingStatus.PENDING,
              BookingStatus.APPROVED,
            ],
          },
          startTime: {
            lt: end,
          },
          endTime: {
            gt: start,
          },
        },
      });

    // Prevent double-booking
    if (overlappingBooking) {
      throw new ConflictException(
        'This space is already booked during the selected time',
      );
    }

    // Create the booking if no conflict exists
    return this.prisma.booking.create({
      data: {
        userId,
        spaceId,
        startTime: start,
        endTime: end,
      },
      include: {
        space: true,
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

  // Retrieve all bookings for librarian administration
  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        space: true,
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
