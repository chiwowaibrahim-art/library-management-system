
import {
  Controller,
  Post,
  Patch,
  Get,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

import { Request } from 'express';
import { Role } from '@prisma/client';

import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestStatusDto } from './dto/update-borrow-request-status.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(
    private readonly borrowRequestsService: BorrowRequestsService,
  ) {}

  // Create a borrow request - Authenticated users
  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Req() request: AuthenticatedRequest,
    @Body() createBorrowRequestDto: CreateBorrowRequestDto,
  ) {
    const userId = request.user.userId;

    return this.borrowRequestsService.create(
      userId,
      createBorrowRequestDto,
    );
  }

  // View all borrow requests - Librarian only
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.LIBRARIAN)
  findAll() {
    return this.borrowRequestsService.findAll();
  }

  // Update borrow request status - Librarian only
  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.LIBRARIAN)
  updateStatus(
    @Param('id') id: string,
    @Body() updateBorrowRequestStatusDto: UpdateBorrowRequestStatusDto,
  ) {
    return this.borrowRequestsService.updateStatus(
      id,
      updateBorrowRequestStatusDto,
    );
  }
}
