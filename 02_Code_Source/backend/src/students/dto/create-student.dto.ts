import {
  IsInt,
  IsNotEmpty,
  IsString,
  IsDateString,
  Min,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateStudentDto {
  @IsInt({ message: 'User ID doit être un nombre entier.' })
  @Min(1, { message: 'User ID doit être supérieur à zéro.' })
  userId: number;

  @IsString({ message: 'Le matricule doit être une chaîne de caractères.' })
  @IsNotEmpty({ message: 'Le matricule est obligatoire.' })
  @MinLength(3, { message: 'Le matricule doit contenir au moins 3 caractères.' })
  @MaxLength(30, { message: 'Le matricule ne peut pas dépasser 30 caractères.' })
  matricule: string;

  @IsDateString({}, { message: 'La date de naissance doit être une date valide.' })
  dateNaissance: string;
}
