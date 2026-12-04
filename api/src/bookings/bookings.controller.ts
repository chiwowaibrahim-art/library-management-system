
import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';

import { Request as ExpressRequest } from 'express';
import { Role } from '@prisma/client';

import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

interface AuthenticatedRequest extends ExpressRequest {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}

@Controller('bookings')
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  // Create a booking - Authenticated users
  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Request() request: AuthenticatedRequest,
    @Body() createBookingDto: CreateBookingDto,
  ) {
    const userId = request.user.userId;

    return this.bookingsService.create(
      userId,
      createBookingDto,
    );
  }

  // Retrieve all bookings - Librarian only
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.LIBRARIAN)
  findAll() {
    return this.bookingsService.findAll();
  }
}
