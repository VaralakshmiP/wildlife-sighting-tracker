import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { MaxLength } from 'class-validator';
import { HydratedDocument } from 'mongoose';

@Schema({collection: 'sights'})
export class SightsManagement {
    @Prop({ required: true })
    species: string;

    @Prop({ required: true })
    location: string;

    @Prop({ required: false })
    timestamp: Date;

    @Prop()
    imageUrl: string;

    @Prop({ default: false })
    isVerified: boolean;

    @Prop({maxLength: 500})
    reporterNotes: string;
}

export const SightsManagementSchema = SchemaFactory.createForClass(SightsManagement);
export type SightsManagementDocument = HydratedDocument<SightsManagement>
