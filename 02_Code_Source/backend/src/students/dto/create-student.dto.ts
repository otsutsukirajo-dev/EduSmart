import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsDateString,
  MaxLength,
} from 'class-validator';

export class CreateStudentDto {
  @ApiProperty({ example: 'Rakoto' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nom!: string;

  @ApiProperty({ example: 'Jean' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  prenom!: string;

  @ApiProperty({ example: 'jean@example.com' })
  @IsEmail()
  email!: string;

  @ApiPropertyOptional({ example: '0341234567' })
  @IsOptional()
  @IsString()
  telephone?: string;

  @ApiProperty({ example: 'ETU2027001' })
  @IsString()
  @IsNotEmpty()
  matricule!: string;

  @ApiPropertyOptional({ example: '2005-06-15' })
  @IsOptional()
  @IsDateString()
  date_naissance?: string;
}

