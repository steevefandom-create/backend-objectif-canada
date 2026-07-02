import { ApiProperty } from '@nestjs/swagger';

export class CreateCandidatDto {

  @ApiProperty({ example: 'Steeve' })
  nom!: string;

  @ApiProperty({ example: 'Senateur' })
  prenom!: string;

  @ApiProperty({ example: '670000000' })
  telephone!: string;

  @ApiProperty({ example: 'TCF' })
  test!: string;

  @ApiProperty({ example: 'Normal' })
  regime!: string;

  @ApiProperty({ example: 65000 })
  montantTotal!: number;

  @ApiProperty({ example: 30000 })
  montantPaye!: number;

  @ApiProperty({ example: 35000 })
  resteAPayer!: number;

  @ApiProperty({
    example: '2026-06-15T00:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  datePaiement!: Date;

  @ApiProperty({
    example: '2026-07-01T00:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  dateDebutTest!: Date;

  @ApiProperty({
    example: '2026-07-15T00:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  dateFinTest!: Date;

  @ApiProperty({ example: 'OBJECTIF CANADA' })
  facturePar!: string;

  @ApiProperty({ example: 'Cash' })
  modePaiement!: string;

  @ApiProperty({ example: 'Jean Dupont' })
  referenceClient!: string;
}