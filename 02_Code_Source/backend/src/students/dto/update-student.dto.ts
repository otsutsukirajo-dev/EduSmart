
import {
  IsInt,
  IsNotEmpty,
  IsString,
  IsDateString,
  IsOptional,
  Min,
  MinLength,
  MaxLength,
} from 'class-validator';

export class UpdateStudentDto {
  @IsOptional()
  @IsInt({ message: 'User ID doit être un nombre entier.' })
  @Min(1, { message: 'User ID doit être supérieur à zéro.' })
  userId?: number;

  @IsOptional()
  @IsString({ message: 'Le matricule doit être une chaîne de caractères.' })
  @IsNotEmpty({ message: 'Le matricule ne peut pas être vide.' })
  @MinLength(3, { message: 'Le matricule doit contenir au moins 3 caractères.' })
  @MaxLength(30, { message: 'Le matricule ne peut pas dépasser 30 caractères.' })
  matricule?: string;

  @IsOptional()
  @IsDateString({}, { message: 'La date de naissance doit être une date valide.' })
  dateNaissance?: string;
}
