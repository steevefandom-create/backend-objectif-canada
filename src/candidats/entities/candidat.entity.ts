import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document } from 'mongoose';

export type CandidatDocument = Candidat & Document;

@Schema()
export class Candidat {

  @ApiProperty({ example: "Steeve" })
  @Prop()
  nom!: string;

  @ApiProperty({ example: "Senateur" })
  @Prop()
  prenom!: string;

  @ApiProperty({ example: "670000000" })
  @Prop()
  telephone!: string;

  @ApiProperty({ example: "TCF" })
  @Prop()
  test!: string;

  @ApiProperty({ example: "Normal" })
  @Prop()
  regime!: string;

  @ApiProperty({ example: 65000 })
  @Prop()
  montantTotal!: number;

  @ApiProperty({ example: 30000 })
  @Prop()
  montantPaye!: number;

  @ApiProperty({ example: 35000 })
  @Prop()
  resteAPayer!: number;

  @ApiProperty({
    example: "2026-06-15T00:00:00.000Z",
    type: String,
    format: "date-time",
  })
  @Prop()
  datePaiement!: Date;

  @ApiProperty({
    example: "2026-07-01T00:00:00.000Z",
    type: String,
    format: "date-time",
  })
  @Prop()
  dateDebutTest!: Date;

  @ApiProperty({
    example: "2026-07-15T00:00:00.000Z",
    type: String,
    format: "date-time",
  })
  @Prop()
  dateFinTest!: Date;

  @ApiProperty({ example: "OBJECTIF CANADA" })
  @Prop()
  facturePar!: string;

  @ApiProperty({ example: "Cash" })
  @Prop()
  modePaiement!: string;

  @ApiProperty({ example: "Jean Dupont" })
  @Prop()
  referenceClient!: string;
}

export const CandidatSchema = SchemaFactory.createForClass(Candidat);