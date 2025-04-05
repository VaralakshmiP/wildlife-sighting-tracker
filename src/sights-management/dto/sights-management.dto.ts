import { Transform } from "class-transformer";
import { IsISO8601, IsNotEmpty, IsOptional, Max, MaxDate, MaxLength } from "class-validator";

export class SightsManagementDto {
    @IsNotEmpty()
    species : string;

    @IsNotEmpty()
    location : string;

    @IsOptional()
    @IsISO8601({}, { message: 'Timestamp must be a valid ISO 8601 date string.' })
    @MaxDate(new Date(), { message: 'Date must not be in the future' })
    timestamp : Date;

    @IsOptional()
    imageUrl : string;

    @IsOptional()
    @Transform(({ value }) => value !== undefined ? value : false)
    isVerified: boolean;

    @IsOptional()
    @MaxLength(500, { message: 'Reporter notes must not exceed 500 characters.' })
    reporterNotes : string;
}
